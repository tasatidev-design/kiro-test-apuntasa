import { Injectable, inject } from '@angular/core';
import { FormError, type FormDetail } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { messageForError } from './search-forms.use-case';

export type GetFormDetailResult =
  | { readonly status: 'OK'; readonly form: FormDetail }
  | { readonly status: 'NOT_FOUND'; readonly message: string }
  | { readonly status: 'ERROR'; readonly message: string };

/** Recupera la definición para «Ver». Consultar nunca modifica datos (CA-BC02-01-003). */
@Injectable()
export class GetFormDetailUseCase {
  private readonly repository = inject(FormRepositoryPort);

  async execute(id: string): Promise<GetFormDetailResult> {
    try {
      return { status: 'OK', form: await this.repository.getDetail(id) };
    } catch (error) {
      if (error instanceof FormError && error.kind === 'NOT_FOUND') {
        return { status: 'NOT_FOUND', message: MSG.notFound };
      }
      return { status: 'ERROR', message: messageForError(error, MSG.detailFailed) };
    }
  }
}
