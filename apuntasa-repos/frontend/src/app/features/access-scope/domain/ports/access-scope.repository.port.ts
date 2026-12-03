import type {
  Assignment,
  SaveScopeResult,
  ScopeCatalog,
  ScopeChangeSet,
  ScopeUser,
} from '../models/access-scope.model';

/**
 * Puerto de Configurar Accesos. Los Usuarios provienen de Seguridad NOVA (solo lectura). El
 * servidor revalida permiso y reglas en cada llamada (RS-003) y audita cada cambio (BC05).
 * Las fallas se señalan con `AccessScopeError`; una lista vacía no es una falla.
 */
export abstract class AccessScopeRepositoryPort {
  /** Busca Usuarios existentes por nombre o usuario. Una búsqueda vacía lista todos. */
  abstract searchUsers(query: string): Promise<ScopeUser[]>;
  /** Negocios con sus Sedes y catálogo transversal de Tipos. */
  abstract getCatalog(): Promise<ScopeCatalog>;
  /** Asignaciones del Usuario, vigentes e históricas. */
  abstract getAssignments(userId: string): Promise<Assignment[]>;
  /** Confirma el conjunto completo o nada. Idempotente por `operationId`. */
  abstract saveScope(userId: string, changes: ScopeChangeSet): Promise<SaveScopeResult>;
  /** Asignaciones resultantes de una operación ya aplicada, o `null` si no se aplicó (FE-05). */
  abstract findScopeOperation(operationId: string): Promise<Assignment[] | null>;
}
