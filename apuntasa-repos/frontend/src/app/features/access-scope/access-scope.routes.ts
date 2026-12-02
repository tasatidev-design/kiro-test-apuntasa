import { Routes } from '@angular/router';

export const ACCESS_SCOPE_ROUTES: Routes = [
  {
    path: '',
    title: 'Configurar Accesos',
    loadComponent: () =>
      import('./ui/pages/access-scope/access-scope.component').then(
        (m) => m.AccessScopePageComponent,
      ),
  },
];
