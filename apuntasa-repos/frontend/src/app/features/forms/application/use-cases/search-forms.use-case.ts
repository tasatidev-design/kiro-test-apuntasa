import { Injectable, inject } from '@angular/core';
import {
  FormError,
  type FormFilters,
  type FormPage,
  type FormPageRequest,
} from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';

export type SearchFormsResult =
  | { readonly status: 'OK'; readonly page: FormPage }
  | { readonly status: 'ERROR'; readonly message: string };

/** Mensaje funcional de una falla del puerto. */
export function messageForError(error: unknown, fallback: string): string {
  if (error instanceof FormError && error.kind === 'FORBIDDEN') return MSG.noPermission;
  return fallback;
}

/** Consulta del inventario. Una falla nunca se presenta como «sin coincidencias» (8.4.2). */
@Injectable()
export class SearchFormsUseCase {
  private readonly repository = inject(FormRepositoryPort);

  async execute(filters: FormFilters, request: FormPageRequest): Promise<SearchFormsResult> {
    try {
      return { status: 'OK', page: await this.repository.search(filters, request) };
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.queryFailed) };
    }
  }
}
