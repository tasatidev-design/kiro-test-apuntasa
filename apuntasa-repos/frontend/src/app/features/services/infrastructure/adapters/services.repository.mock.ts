import { Injectable, inject } from '@angular/core';
import { Clock } from '../../../../core/time/clock';
import type {
  AuditEntry,
  AuditFilters,
  AuditPage,
  CatalogFilters,
  CatalogOptions,
  CatalogPage,
  CorporateBusiness,
  Level,
  PageRequest,
  SaveStructureResult,
  StructureChangeSet,
  StructureNode,
} from '../../domain/models/services.model';
import { ServicesRepositoryPort } from '../../domain/ports/services.repository.port';
import { buildAuditEntry, matchesAudit } from '../../domain/rules/audit.rules';
import {
  buildCatalogOptions,
  buildCatalogRows,
  filterCatalogRows,
} from '../../domain/rules/catalog.rules';
import { applyChangeSet } from '../../domain/rules/structure-changes.rules';
import { changeCount } from '../../domain/rules/structure-draft.rules';
import {
  buildMockAudit,
  buildMockStructure,
  CORPORATE_BUSINESSES,
  FORM_TYPES,
  formatId,
} from '../mock/services.mock-data';

const LATENCY_MS = 250;
const CURRENT_USER = 'Usuario actual';
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const slice = <T>(items: readonly T[], request: PageRequest): T[] =>
  items.slice((request.page - 1) * request.pageSize, request.page * request.pageSize);

/**
 * Adaptador MOCK. Revalida todo como lo hará el servidor (`applyChangeSet`), confirma el conjunto
 * completo o nada, y registra una operación de auditoría por cada guardado confirmado.
 */
@Injectable()
export class ServicesRepositoryMock extends ServicesRepositoryPort {
  private readonly clock = inject(Clock);
  private readonly seed = buildMockStructure();
  private nodes: StructureNode[] = this.seed.nodes;
  private readonly counters = this.seed.counters;
  private readonly typesByEquipment = this.seed.typesByEquipment;
  private audit: AuditEntry[] = buildMockAudit(this.seed.nodes);
  private auditSeq = 0;
  /** Guardados ya aplicados: reintentar la misma operación no la duplica (FE-04). */
  private readonly operations = new Map<string, StructureNode[]>();

  override async getStructure(): Promise<StructureNode[]> {
    await wait(LATENCY_MS);
    return [...this.nodes];
  }

  override async getCorporateBusinesses(): Promise<CorporateBusiness[]> {
    await wait(LATENCY_MS);
    return [...CORPORATE_BUSINESSES];
  }

  override async saveStructure(changes: StructureChangeSet): Promise<SaveStructureResult> {
    await wait(LATENCY_MS);
    const applied = this.operations.get(changes.operationId);
    if (applied) return { status: 'OK', nodes: [...applied], idMap: {} };
    if (changeCount(changes) === 0) return { status: 'OK', nodes: [...this.nodes], idMap: {} };

    const result = applyChangeSet(this.nodes, changes, (level: Level) =>
      formatId(level, ++this.counters[level]),
    );
    if (result.violations.length > 0) return { status: 'REJECTED', violations: result.violations };

    this.audit = [
      buildAuditEntry({
        id: `aud-${++this.auditSeq}`,
        timestamp: `${this.clock.today()} ${this.clock.currentTime()}`,
        actor: CURRENT_USER,
        before: this.nodes,
        after: result.nodes,
        changes,
        idMap: result.idMap,
      }),
      ...this.audit,
    ];
    this.nodes = result.nodes;
    this.operations.set(changes.operationId, result.nodes);
    return { status: 'OK', nodes: [...this.nodes], idMap: result.idMap };
  }

  override async findStructureOperation(operationId: string): Promise<StructureNode[] | null> {
    await wait(LATENCY_MS);
    const applied = this.operations.get(operationId);
    return applied ? [...applied] : null;
  }

  override async getCatalogOptions(): Promise<CatalogOptions> {
    await wait(LATENCY_MS);
    return buildCatalogOptions(this.nodes, FORM_TYPES);
  }

  override async searchCatalog(
    filters: CatalogFilters,
    request: PageRequest,
  ): Promise<CatalogPage> {
    await wait(LATENCY_MS);
    const rows = filterCatalogRows(buildCatalogRows(this.nodes, this.typesByEquipment), filters);
    return { rows: slice(rows, request), total: rows.length };
  }

  override async searchAudit(filters: AuditFilters, request: PageRequest): Promise<AuditPage> {
    await wait(LATENCY_MS);
    const entries = this.audit.filter((e) => matchesAudit(e, filters));
    return { entries: slice(entries, request), total: entries.length };
  }
}
