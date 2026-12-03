import {
  AccessScopeError,
  type Assignment,
  type SaveScopeResult,
  type ScopeCatalog,
  type ScopeChangeSet,
  type ScopeUser,
} from '../domain/models/access-scope.model';
import { AccessScopeRepositoryPort } from '../domain/ports/access-scope.repository.port';
import { applyScopeChanges } from '../domain/rules/scope-changes.rules';

export const USER_OPERATOR: ScopeUser = {
  id: 'u1',
  username: 'OPERADOR01',
  name: 'Operador Planta',
  role: 'EDITOR',
};
export const USER_ADMIN: ScopeUser = {
  id: 'u2',
  username: 'KDEXTRE',
  name: 'Karem Dextre',
  role: 'ADMINISTRADOR',
};
export const USER_VIEWER: ScopeUser = {
  id: 'u3',
  username: 'SUPCALIDAD',
  name: 'Supervisor Calidad',
  role: 'VISUALIZADOR',
};

export const CATALOG: ScopeCatalog = {
  businesses: [
    {
      id: 'b1',
      label: 'HyAP',
      sites: [
        { id: 's1', label: 'Callao' },
        { id: 's2', label: 'Chimbote' },
      ],
    },
    { id: 'b2', label: 'Omega', sites: [{ id: 's3', label: 'Pucusana' }] },
  ],
  formTypes: [
    { id: 'CTP', label: 'CTP' },
    { id: 'CTQ', label: 'CTQ' },
    { id: 'PRUEBAS', label: 'Pruebas' },
  ],
};

export function anAssignment(overrides: Partial<Assignment> = {}): Assignment {
  return {
    id: 'a1',
    userId: 'u1',
    business: { id: 'b1', label: 'HyAP' },
    site: { id: 's1', label: 'Callao' },
    formType: { id: 'CTP', label: 'CTP' },
    start: '2026-01-01',
    end: null,
    ...overrides,
  };
}

/** Hoy en las pruebas: 2026-09-08 (FixedClock). */
export const TODAY = '2026-09-08';

/** Puerto falso en memoria que revalida con las mismas reglas que el servidor. */
export class FakeAccessScopeRepository extends AccessScopeRepositoryPort {
  users: ScopeUser[] = [USER_OPERATOR, USER_ADMIN, USER_VIEWER];
  assignments: Assignment[] = [
    anAssignment(),
    anAssignment({
      id: 'a2',
      formType: { id: 'CTQ', label: 'CTQ' },
      start: '2025-06-01',
      end: '2026-03-31',
    }),
    anAssignment({ id: 'a3', site: { id: 's2', label: 'Chimbote' }, start: '2027-01-01' }),
    anAssignment({
      id: 'a4',
      userId: 'u3',
      business: { id: 'b2', label: 'Omega' },
      site: { id: 's3', label: 'Pucusana' },
    }),
  ];
  failUsers = false;
  failCatalog = false;
  failAssignments = false;
  saveError: Error | null = null;
  lookupError: Error | null = null;
  readonly userQueries: string[] = [];
  readonly saves: { userId: string; changes: ScopeChangeSet }[] = [];
  readonly lookups: string[] = [];
  /** Operaciones aplicadas aunque la respuesta se haya perdido (guardado incierto). */
  readonly applied = new Map<string, Assignment[]>();
  private seq = 100;

  override searchUsers(query: string): Promise<ScopeUser[]> {
    this.userQueries.push(query);
    if (this.failUsers) return Promise.reject(new AccessScopeError('FAILED'));
    const q = query.trim().toLowerCase();
    return Promise.resolve(
      this.users.filter((u) => !q || `${u.username} ${u.name}`.toLowerCase().includes(q)),
    );
  }
  override getCatalog(): Promise<ScopeCatalog> {
    return this.failCatalog
      ? Promise.reject(new AccessScopeError('FAILED'))
      : Promise.resolve(CATALOG);
  }
  override getAssignments(userId: string): Promise<Assignment[]> {
    if (this.failAssignments) return Promise.reject(new AccessScopeError('FAILED'));
    // Como el servidor: la más reciente primero.
    return Promise.resolve(
      this.assignments
        .filter((a) => a.userId === userId)
        .sort((a, b) => b.start.localeCompare(a.start)),
    );
  }
  override saveScope(userId: string, changes: ScopeChangeSet): Promise<SaveScopeResult> {
    this.saves.push({ userId, changes });
    if (this.saveError) return Promise.reject(this.saveError);
    const mine = this.assignments.filter((a) => a.userId === userId);
    const result = applyScopeChanges(userId, mine, changes, CATALOG, TODAY, () => `a${++this.seq}`);
    if (result.violations.length > 0)
      return Promise.resolve({ status: 'REJECTED', violations: result.violations });
    this.assignments = [
      ...this.assignments.filter((a) => a.userId !== userId),
      ...result.assignments,
    ];
    this.applied.set(changes.operationId, result.assignments);
    return Promise.resolve({ status: 'OK', assignments: result.assignments, idMap: result.idMap });
  }
  override findScopeOperation(operationId: string): Promise<Assignment[] | null> {
    this.lookups.push(operationId);
    if (this.lookupError) return Promise.reject(this.lookupError);
    return Promise.resolve(this.applied.get(operationId) ?? null);
  }
}
