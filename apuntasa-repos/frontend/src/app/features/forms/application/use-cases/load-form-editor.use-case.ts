import { Injectable, inject } from '@angular/core';
import { FormError, type FormDetail, type FormEditorCatalog } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { messageForError } from './search-forms.use-case';

export type LoadFormEditorResult =
  | {
      readonly status: 'OK';
      readonly catalog: FormEditorCatalog;
      /** `null` al crear un Formulario nuevo. */
      readonly form: FormDetail | null;
    }
  | { readonly status: 'NOT_FOUND'; readonly message: string }
  | { readonly status: 'ERROR'; readonly message: string };

/** Reúne los catálogos del editor y, al editar, la definición vigente. */
@Injectable()
export class LoadFormEditorUseCase {
  private readonly repository = inject(FormRepositoryPort);

  async execute(id: string | null): Promise<LoadFormEditorResult> {
    try {
      const [catalog, form] = await Promise.all([
        this.repository.getEditorCatalog(),
        id ? this.repository.getDetail(id) : Promise.resolve(null),
      ]);
      return { status: 'OK', catalog, form };
    } catch (error) {
      if (error instanceof FormError && error.kind === 'NOT_FOUND') {
        return { status: 'NOT_FOUND', message: MSG.notFound };
      }
      return { status: 'ERROR', message: messageForError(error, MSG.editorLoadFailed) };
    }
  }
}
