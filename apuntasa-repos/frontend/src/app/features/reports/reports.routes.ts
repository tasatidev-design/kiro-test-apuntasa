import { Routes } from '@angular/router';

export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    title: 'Descarga de Reportes',
    loadComponent: () =>
      import('./ui/pages/reports/reports.component').then((m) => m.ReportsPageComponent),
  },
];
