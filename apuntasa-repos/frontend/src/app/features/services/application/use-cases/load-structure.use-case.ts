import { Injectable, inject } from '@angular/core';
import {
  ServicesError,
  type CorporateBusiness,
  type StructureNode,
} from '../../domain/models/services.model';
import { ServicesRepositoryPort } from '../../domain/ports/services.repository.port';
import { SERVICES_MESSAGES as MSG } from '../../domain/services.messages';

export type LoadStructureResult =
  | {
      readonly status: 'OK';
      readonly nodes: StructureNode[];
      readonly corporate: CorporateBusiness[];
    }
  | { readonly status: 'ERROR'; readonly message: string };

/** Recupera la estructura confirmada y los Negocios corporativos incorporables. Solo lectura. */
@Injectable()
export class LoadStructureUseCase {
  private readonly repository = inject(ServicesRepositoryPort);

  async execute(): Promise<LoadStructureResult> {
    try {
      const [nodes, corporate] = await Promise.all([
        this.repository.getStructure(),
        this.repository.getCorporateBusinesses(),
      ]);
      return { status: 'OK', nodes, corporate };
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.structureFailed) };
    }
  }
}

/** Una falla de permiso se muestra como MSG-003; el resto, con el texto de la operación. */
export function messageForError(error: unknown, fallback: string): string {
  return error instanceof ServicesError && error.kind === 'FORBIDDEN' ? MSG.noPermission : fallback;
}
