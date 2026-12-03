import { Injectable, inject } from '@angular/core';
import {
  ServicesError,
  type StructureChangeSet,
  type StructureNode,
  type StructureViolation,
} from '../../domain/models/services.model';
import { ServicesRepositoryPort } from '../../domain/ports/services.repository.port';
import { changeCount } from '../../domain/rules/structure-draft.rules';
import { SERVICES_MESSAGES as MSG } from '../../domain/services.messages';

export interface SaveStructureInput {
  readonly changes: StructureChangeSet;
  readonly canAdminister: boolean;
  /** El guardado anterior quedó sin confirmar: se verifica su resultado antes de repetirlo. */
  readonly verifyFirst: boolean;
}

export type SaveStructureUseCaseResult =
  | {
      readonly status: 'OK';
      readonly nodes: readonly StructureNode[];
      readonly idMap: Readonly<Record<string, string>>;
    }
  | { readonly status: 'NOTHING' }
  | { readonly status: 'BLOCKED'; readonly message: string }
  | { readonly status: 'REJECTED'; readonly violations: readonly StructureViolation[] }
  /** Sin confirmación (MSG-006): no se comunica éxito ni se descarta la edición. */
  | { readonly status: 'UNCERTAIN'; readonly message: string };

/**
 * «Guardar configuración» (CU-BC01-01 FP-01 pasos 8 a 11): confirma el conjunto completo o nada.
 * Una falla sin respuesta se trata como incierta y se verifica antes de repetir (FE-04).
 */
@Injectable()
export class SaveStructureUseCase {
  private readonly repository = inject(ServicesRepositoryPort);

  async execute(input: SaveStructureInput): Promise<SaveStructureUseCaseResult> {
    if (!input.canAdminister) return { status: 'BLOCKED', message: MSG.noPermission };
    if (changeCount(input.changes) === 0) return { status: 'NOTHING' };

    if (input.verifyFirst) {
      try {
        const applied = await this.repository.findStructureOperation(input.changes.operationId);
        if (applied) return { status: 'OK', nodes: applied, idMap: {} };
      } catch {
        // Sin poder comprobarlo no se repite el guardado: podría duplicarse.
        return { status: 'UNCERTAIN', message: MSG.saveUncertain };
      }
    }

    try {
      const result = await this.repository.saveStructure(input.changes);
      return result.status === 'OK'
        ? { status: 'OK', nodes: result.nodes, idMap: result.idMap }
        : { status: 'REJECTED', violations: result.violations };
    } catch (error) {
      if (error instanceof ServicesError && error.kind === 'FORBIDDEN') {
        return { status: 'BLOCKED', message: MSG.noPermission };
      }
      return { status: 'UNCERTAIN', message: MSG.saveUncertain };
    }
  }
}
