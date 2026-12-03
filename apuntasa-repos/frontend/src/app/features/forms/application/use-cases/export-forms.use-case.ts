import { Injectable, inject } from '@angular/core';
import type { FormFile, FormFilters } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { messageForError } from './search-forms.use-case';

export interface ExportFormsInput {
  /** Criterio de la última búsqueda, no los filtros que se estén editando. */
  readonly filters: FormFilters;
  readonly total: number;
  readonly canExport: boolean;
}

export type ExportFormsResult =
  | { readonly status: 'BLOCKED'; readonly message: string }
  | { readonly status: 'OK'; readonly file: FormFile }
  | { readonly status: 'ERROR'; readonly message: string };

/**
 * Exporta todo el resultado filtrado, no solo la página visible (FA-05.2). Sin permiso o sin
 * coincidencias no se genera archivo (CA-BC02-01-027).
 */
@Injectable()
export class ExportFormsUseCase {
  private readonly repository = inject(FormRepositoryPort);

  async execute(input: ExportFormsInput): Promise<ExportFormsResult> {
    if (!input.canExport) return { status: 'BLOCKED', message: MSG.noPermission };
    if (input.total <= 0) return { status: 'BLOCKED', message: MSG.noMatches };
    try {
      return { status: 'OK', file: await this.repository.exportAll(input.filters) };
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.exportFailed) };
    }
  }
}
