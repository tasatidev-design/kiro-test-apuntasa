import {
  ServicesError,
  type AuditEntry,
  type AuditFilters,
  type AuditPage,
  type CatalogFilters,
  type CatalogOptions,
  type CatalogPage,
  type CorporateBusiness,
  type Level,
  type PageRequest,
  type SaveStructureResult,
  type StructureChangeSet,
  type StructureNode,
} from '../domain/models/services.model';
import { ServicesRepositoryPort } from '../domain/ports/services.repository.port';
import { matchesAudit } from '../domain/rules/audit.rules';
import {
  buildCatalogOptions,
  buildCatalogRows,
  filterCatalogRows,
} from '../domain/rules/catalog.rules';
import { applyChangeSet } from '../domain/rules/structure-changes.rules';

export function aNode(
  overrides: Partial<StructureNode> & Pick<StructureNode, 'id' | 'name' | 'level'>,
): StructureNode {
  return { parentId: null, status: 'ACTIVE', originId: null, ...overrides };
}

/**
 * Estructura de prueba: HyAP (Harina → Secado → Secador 01), Omega (Omega → Proceso Omega →
 * Equipo Omega 01) y Congelado, sin descendientes.
 */
export function aStructure(): StructureNode[] {
  return [
    aNode({ id: 'neg-1', level: 'BUSINESS', name: 'HyAP', originId: 'corp-hyap' }),
    aNode({ id: 'cat-1', level: 'CATEGORY', name: 'Harina', parentId: 'neg-1' }),
    aNode({ id: 'pro-1', level: 'PROCESS', name: 'Secado', parentId: 'cat-1' }),
    aNode({ id: 'equ-1', level: 'EQUIPMENT', name: 'Secador 01', parentId: 'pro-1' }),
    aNode({ id: 'neg-2', level: 'BUSINESS', name: 'Omega', originId: 'corp-omega' }),
    aNode({ id: 'cat-2', level: 'CATEGORY', name: 'Omega', parentId: 'neg-2' }),
    aNode({ id: 'pro-2', level: 'PROCESS', name: 'Proceso Omega', parentId: 'cat-2' }),
    aNode({ id: 'equ-2', level: 'EQUIPMENT', name: 'Equipo Omega 01', parentId: 'pro-2' }),
    aNode({ id: 'neg-3', level: 'BUSINESS', name: 'Congelado', originId: 'corp-congelado' }),
  ];
}

export const CORPORATE: CorporateBusiness[] = [
  { originId: 'corp-hyap', name: 'HyAP' },
  { originId: 'corp-omega', name: 'Omega' },
  { originId: 'corp-congelado', name: 'Congelado' },
  { originId: 'corp-chd', name: 'CHD' },
];

const TYPES = [
  { id: 'CTP', label: 'CTP' },
  { id: 'CTQ', label: 'CTQ' },
];

export const anEntry = (overrides: Partial<AuditEntry> = {}): AuditEntry => ({
  id: 'a1',
  timestamp: '2026-09-01 10:30',
  actor: 'Karem Dextre',
  action: 'Cambio de nombre',
  events: [
    {
      entity: 'PROCESS',
      objectId: 'pro-1',
      objectName: 'Secado',
      field: 'Nombre',
      previous: 'Secado anterior',
      next: 'Secado',
    },
  ],
  ...overrides,
});

/** Puerto falso en memoria que revalida con las mismas reglas que el servidor. */
export class FakeServicesRepository extends ServicesRepositoryPort {
  nodes: StructureNode[] = aStructure();
  corporate: CorporateBusiness[] = CORPORATE;
  audit: AuditEntry[] = [anEntry()];
  typesByEquipment: Record<string, { id: string; label: string }[]> = { 'equ-1': [TYPES[0]!] };

  failStructure = false;
  failCatalog = false;
  failAudit = false;
  saveError: Error | null = null;
  lookupError: Error | null = null;
  readonly saves: StructureChangeSet[] = [];
  readonly lookups: string[] = [];
  readonly catalogSearches: { filters: CatalogFilters; request: PageRequest }[] = [];
  readonly auditSearches: { filters: AuditFilters; request: PageRequest }[] = [];
  /** Operaciones aplicadas aunque la respuesta se haya perdido (guardado incierto). */
  readonly applied = new Map<string, StructureNode[]>();
  private seq = 100;

  override getStructure(): Promise<StructureNode[]> {
    return this.failStructure
      ? Promise.reject(new Error('estructura'))
      : Promise.resolve([...this.nodes]);
  }
  override getCorporateBusinesses(): Promise<CorporateBusiness[]> {
    return Promise.resolve(this.corporate);
  }
  override saveStructure(changes: StructureChangeSet): Promise<SaveStructureResult> {
    this.saves.push(changes);
    if (this.saveError) return Promise.reject(this.saveError);
    const result = applyChangeSet(
      this.nodes,
      changes,
      (level: Level) => `${level.slice(0, 3).toLowerCase()}-${++this.seq}`,
    );
    if (result.violations.length > 0)
      return Promise.resolve({ status: 'REJECTED', violations: result.violations });
    this.nodes = result.nodes;
    this.applied.set(changes.operationId, result.nodes);
    return Promise.resolve({ status: 'OK', nodes: result.nodes, idMap: result.idMap });
  }
  override findStructureOperation(operationId: string): Promise<StructureNode[] | null> {
    this.lookups.push(operationId);
    if (this.lookupError) return Promise.reject(this.lookupError);
    return Promise.resolve(this.applied.get(operationId) ?? null);
  }
  override getCatalogOptions(): Promise<CatalogOptions> {
    return this.failCatalog
      ? Promise.reject(new ServicesError('FAILED'))
      : Promise.resolve(buildCatalogOptions(this.nodes, TYPES));
  }
  override searchCatalog(filters: CatalogFilters, request: PageRequest): Promise<CatalogPage> {
    this.catalogSearches.push({ filters, request });
    if (this.failCatalog) return Promise.reject(new ServicesError('FAILED'));
    const rows = filterCatalogRows(buildCatalogRows(this.nodes, this.typesByEquipment), filters);
    const start = (request.page - 1) * request.pageSize;
    return Promise.resolve({
      rows: rows.slice(start, start + request.pageSize),
      total: rows.length,
    });
  }
  override searchAudit(filters: AuditFilters, request: PageRequest): Promise<AuditPage> {
    this.auditSearches.push({ filters, request });
    if (this.failAudit) return Promise.reject(new ServicesError('FAILED'));
    const entries = this.audit.filter((e) => matchesAudit(e, filters));
    const start = (request.page - 1) * request.pageSize;
    return Promise.resolve({
      entries: entries.slice(start, start + request.pageSize),
      total: entries.length,
    });
  }
}
