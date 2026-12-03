import { Injectable, inject } from '@angular/core';
import { Clock } from '../../../../core/time/clock';
import {
  type Assignment,
  type SaveScopeResult,
  type ScopeCatalog,
  type ScopeChangeSet,
  type ScopeUser,
} from '../../domain/models/access-scope.model';
import { AccessScopeRepositoryPort } from '../../domain/ports/access-scope.repository.port';
import { applyScopeChanges } from '../../domain/rules/scope-changes.rules';
import { CATALOG, SEED_ASSIGNMENTS, USERS } from '../mock/access-scope.mock-data';

const LATENCY_MS = 250;
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

/** Más reciente primero; a igual inicio, por Negocio, Sede y Tipo. */
const byRecency = (a: Assignment, b: Assignment): number =>
  b.start.localeCompare(a.start) ||
  a.business.label.localeCompare(b.business.label, 'es') ||
  a.site.label.localeCompare(b.site.label, 'es') ||
  a.formType.label.localeCompare(b.formType.label, 'es');

/**
 * Adaptador MOCK. Revalida todo como lo hará el servidor (`applyScopeChanges`), confirma el
 * conjunto completo o nada, y es idempotente por operación. No modifica Usuarios ni permisos.
 */
@Injectable()
export class AccessScopeRepositoryMock extends AccessScopeRepositoryPort {
  private readonly clock = inject(Clock);
  private assignments: Assignment[] = [...SEED_ASSIGNMENTS];
  private seq = SEED_ASSIGNMENTS.length;
  /** Guardados ya aplicados: reintentar la misma operación no la duplica (FE-05). */
  private readonly operations = new Map<string, Assignment[]>();

  override async searchUsers(query: string): Promise<ScopeUser[]> {
    await wait(LATENCY_MS);
    const q = normalize(query);
    return USERS.filter((u) => !q || normalize(`${u.username} ${u.name}`).includes(q));
  }

  override async getCatalog(): Promise<ScopeCatalog> {
    await wait(LATENCY_MS);
    return CATALOG;
  }

  override async getAssignments(userId: string): Promise<Assignment[]> {
    await wait(LATENCY_MS);
    return this.assignments.filter((a) => a.userId === userId).sort(byRecency);
  }

  override async saveScope(userId: string, changes: ScopeChangeSet): Promise<SaveScopeResult> {
    await wait(LATENCY_MS);
    const applied = this.operations.get(changes.operationId);
    if (applied) return { status: 'OK', assignments: [...applied], idMap: {} };
    if (!USERS.some((u) => u.id === userId)) {
      return { status: 'REJECTED', violations: [{ key: 'user', code: 'USER_MISSING' }] };
    }
    const mine = this.assignments.filter((a) => a.userId === userId);
    const result = applyScopeChanges(
      userId,
      mine,
      changes,
      CATALOG,
      this.clock.today(),
      () => `asg-${String(++this.seq).padStart(3, '0')}`,
    );
    if (result.violations.length > 0) return { status: 'REJECTED', violations: result.violations };
    this.assignments = [
      ...this.assignments.filter((a) => a.userId !== userId),
      ...result.assignments,
    ];
    const saved = [...result.assignments].sort(byRecency);
    this.operations.set(changes.operationId, saved);
    return { status: 'OK', assignments: saved, idMap: result.idMap };
  }

  override async findScopeOperation(operationId: string): Promise<Assignment[] | null> {
    await wait(LATENCY_MS);
    const applied = this.operations.get(operationId);
    return applied ? [...applied] : null;
  }
}
