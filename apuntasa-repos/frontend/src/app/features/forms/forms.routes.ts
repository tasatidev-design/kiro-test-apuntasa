import { Routes } from '@angular/router';

export const FORMS_ROUTES: Routes = [
  {
    path: '',
    title: 'Gestión de Formularios',
    loadComponent: () =>
      import('./ui/pages/forms/forms.component').then((m) => m.FormsPageComponent),
  },
];
