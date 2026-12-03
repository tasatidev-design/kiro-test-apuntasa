import { Injectable, inject } from '@angular/core';
import {
  AccessScopeError,
  type Assignment,
  type ScopeCatalog,
  type ScopeChangeSet,
  type ScopeUser,
  type ScopeViolation,
} from '../../domain/models/access-scope.model';
import { AccessScopeRepositoryPort } from '../../domain/ports/access-scope.repository.port';
import { ACCESS_MESSAGES as MSG } from '../../domain/access-scope.messages';

/** Una falla de permiso se muestra como MSG-003; el resto, con el texto de la operación. */
export function messageForError(error: unknown, fallback: string): string {
  return error instanceof AccessScopeError && error.kind === 'FORBIDDEN'
    ? MSG.noPermission
    : fallback;
}

export type Result<T> =
  | { readonly status: 'OK'; readonly value: T }
  | { readonly status: 'ERROR'; readonly message: string };

async function guarded<T>(run: () => Promise<T>, fallback: string): Promise<Result<T>> {
  try {
    return { status: 'OK', value: await run() };
  } catch (error) {
    return { status: 'ERROR', message: messageForError(error, fallback) };
  }
}

/** Usuarios existentes de Seguridad NOVA. Una falla no es «sin Usuarios». */
@Injectable()
export class SearchUsersUseCase {
  private readonly repository = inject(AccessScopeRepositoryPort);
  execute(query: string): Promise<Result<ScopeUser[]>> {
    return guarded(() => this.repository.searchUsers(query), MSG.usersFailed);
  }
}

@Injectable()
export class LoadScopeCatalogUseCase {
  private readonly repository = inject(AccessScopeRepositoryPort);
  execute(): Promise<Result<ScopeCatalog>> {
    return guarded(() => this.repository.getCatalog(), MSG.catalogFailed);
  }
}

/** Asignaciones de un Usuario. No copia las de otro (CA-BC04-01-004). */
@Injectable()
export class LoadAssignmentsUseCase {
  private readonly repository = inject(AccessScopeRepositoryPort);
  execute(userId: string): Promise<Result<Assignment[]>> {
    return guarded(() => this.repository.getAssignments(userId), MSG.assignmentsFailed);
  }
}

export interface SaveScopeInput {
  readonly userId: string | null;
  readonly changes: ScopeChangeSet;
  readonly canAdminister: boolean;
  /** El guardado anterior quedó sin confirmar: se verifica su resultado antes de repetirlo. */
  readonly verifyFirst: boolean;
}

export type SaveScopeUseCaseResult =
  | {
      readonly status: 'OK';
      readonly assignments: readonly Assignment[];
      readonly idMap: Readonly<Record<string, string>>;
    }
  | { readonly status: 'NOTHING' }
  | { readonly status: 'BLOCKED'; readonly message: string }
  /** No hay Usuario seleccionado (MSG-043): no se crea una asignación sin destinatario. */
  | { readonly status: 'NO_USER'; readonly message: string }
  | { readonly status: 'REJECTED'; readonly violations: readonly ScopeViolation[] }
  /** Sin confirmación (MSG-074): no se comunica éxito ni se descartan los datos. */
  | { readonly status: 'UNCERTAIN'; readonly message: string };

/**
 * Confirma el alcance de un Usuario (CU-BC04-01 FP-01 pasos 9 y 10): todo o nada, idempotente
 * por operación y con verificación previa si el guardado anterior fue incierto (FE-05).
 */
@Injectable()
export class SaveScopeUseCase {
  private readonly repository = inject(AccessScopeRepositoryPort);

  async execute(input: SaveScopeInput): Promise<SaveScopeUseCaseResult> {
    if (!input.canAdminister) return { status: 'BLOCKED', message: MSG.noPermission };
    if (!input.userId) return { status: 'NO_USER', message: MSG.userRequired };
    if (input.changes.created.length + input.changes.modified.length === 0) {
      return { status: 'NOTHING' };
    }

    if (input.verifyFirst) {
      try {
        const applied = await this.repository.findScopeOperation(input.changes.operationId);
        if (applied) return { status: 'OK', assignments: applied, idMap: {} };
      } catch {
        // Sin poder comprobarlo no se repite el guardado: podría duplicarse.
        return { status: 'UNCERTAIN', message: MSG.saveUncertain };
      }
    }

    try {
      const result = await this.repository.saveScope(input.userId, input.changes);
      return result.status === 'OK'
        ? { status: 'OK', assignments: result.assignments, idMap: result.idMap }
        : { status: 'REJECTED', violations: result.violations };
    } catch (error) {
      if (error instanceof AccessScopeError && error.kind === 'FORBIDDEN') {
        return { status: 'BLOCKED', message: MSG.noPermission };
      }
      return { status: 'UNCERTAIN', message: MSG.saveUncertain };
    }
  }
}
