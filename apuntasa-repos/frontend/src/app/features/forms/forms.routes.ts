import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '../../core/layout/unsaved-changes.guard';
import { FORMS_PROVIDERS } from './infrastructure/providers';

/** Un solo contexto de DI para inventario, consulta y edición: comparten el repositorio. */
export const FORMS_ROUTES: Routes = [
  {
    path: '',
    providers: FORMS_PROVIDERS,
    children: [
      {
        path: '',
        title: 'Gestión de Formularios',
        loadComponent: () =>
          import('./ui/pages/forms/forms.component').then((m) => m.FormsComponent),
      },
      {
        path: 'nuevo',
        title: 'Nuevo Formulario',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('./ui/pages/form-editor/form-editor.component').then((m) => m.FormEditorComponent),
      },
      {
        path: ':id/editar',
        title: 'Editar Formulario',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('./ui/pages/form-editor/form-editor.component').then((m) => m.FormEditorComponent),
      },
      {
        // Ver: la misma pantalla del editor, sin permitir modificaciones (FA-01.2).
        path: ':id',
        title: 'Ver Formulario',
        data: { mode: 'view' },
        loadComponent: () =>
          import('./ui/pages/form-editor/form-editor.component').then((m) => m.FormEditorComponent),
      },
    ],
  },
];
