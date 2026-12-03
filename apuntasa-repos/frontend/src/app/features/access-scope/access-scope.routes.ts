import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '../../core/layout/unsaved-changes.guard';
import { ACCESS_SCOPE_PROVIDERS } from './infrastructure/providers';

export const ACCESS_SCOPE_ROUTES: Routes = [
  {
    path: '',
    title: 'Configurar Accesos',
    providers: ACCESS_SCOPE_PROVIDERS,
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () =>
      import('./ui/pages/access-scope/access-scope.component').then((m) => m.AccessScopeComponent),
  },
];
