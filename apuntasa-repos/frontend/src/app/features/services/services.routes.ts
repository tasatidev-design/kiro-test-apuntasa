import { Routes } from '@angular/router';

export const SERVICES_ROUTES: Routes = [
  {
    path: '',
    title: 'Gestión de Servicios',
    loadComponent: () =>
      import('./ui/pages/services/services.component').then((m) => m.ServicesPageComponent),
  },
];
