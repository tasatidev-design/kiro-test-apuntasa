import { Injectable, inject } from '@angular/core';
import type { FormStatus, FormSummary } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { messageForError } from './search-forms.use-case';

export interface ChangeFormStatusInput {
  readonly id: string;
  readonly status: FormStatus;
  readonly canAdminister: boolean;
}

export type ChangeFormStatusResult =
  | { readonly status: 'OK'; readonly form: FormSummary }
  /** Reactivación rechazada por una regla; `message` es el literal y `detail` explica el conflicto. */
  | { readonly status: 'REJECTED'; readonly message: string; readonly detail: string | null }
  | { readonly status: 'BLOCKED'; readonly message: string }
  | { readonly status: 'ERROR'; readonly message: string };

/**
 * Inactivar o reactivar (FA-04). Inactivar conserva definición e histórico. Reactivar exige
 * estructura válida (RN-045), ausencia de superposición por Sede (RN-038) y nombre no duplicado.
 */
@Injectable()
export class ChangeFormStatusUseCase {
  private readonly repository = inject(FormRepositoryPort);

  async execute(input: ChangeFormStatusInput): Promise<ChangeFormStatusResult> {
    if (!input.canAdminister) return { status: 'BLOCKED', message: MSG.noPermission };
    try {
      const result = await this.repository.changeStatus(input.id, input.status);
      switch (result.status) {
        case 'OK':
          return { status: 'OK', form: result.form };
        case 'OVERLAP':
          return {
            status: 'REJECTED',
            message: MSG.overlap,
            detail: `«${result.other.name}» ya está activo en ${result.sites.map((s) => s.label).join(', ')}.`,
          };
        case 'DUPLICATE_NAME':
          return { status: 'REJECTED', message: MSG.duplicateName, detail: null };
        case 'INVALID_STRUCTURE':
          return { status: 'REJECTED', message: MSG.invalidStructure, detail: null };
      }
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.statusFailed) };
    }
  }
}
