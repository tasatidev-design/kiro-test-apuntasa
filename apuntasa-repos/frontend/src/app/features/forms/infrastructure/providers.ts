import { Provider } from '@angular/core';
import { FormEditorFacade } from '../application/facades/form-editor.facade';
import { FormDetailFacade } from '../application/facades/form-detail.facade';
import { FormsFacade } from '../application/facades/forms.facade';
import { ChangeFormStatusUseCase } from '../application/use-cases/change-form-status.use-case';
import { ExportFormsUseCase } from '../application/use-cases/export-forms.use-case';
import { GetFormDetailUseCase } from '../application/use-cases/get-form-detail.use-case';
import { LoadFormFilterContextsUseCase } from '../application/use-cases/load-form-filter-contexts.use-case';
import { LoadFormEditorUseCase } from '../application/use-cases/load-form-editor.use-case';
import { SaveFormUseCase } from '../application/use-cases/save-form.use-case';
import { SearchFormsUseCase } from '../application/use-cases/search-forms.use-case';
import { FormRepositoryPort } from '../domain/ports/form.repository.port';
import { FormRepositoryMock } from './adapters/form.repository.mock';

/** Composition root de la feature. Cambiar el adaptador mock por el HTTP al existir el backend. */
export const FORMS_PROVIDERS: Provider[] = [
  { provide: FormRepositoryPort, useClass: FormRepositoryMock },
  LoadFormFilterContextsUseCase,
  SearchFormsUseCase,
  GetFormDetailUseCase,
  ChangeFormStatusUseCase,
  ExportFormsUseCase,
  FormsFacade,
  LoadFormEditorUseCase,
  SaveFormUseCase,
  FormDetailFacade,
  FormEditorFacade,
];
