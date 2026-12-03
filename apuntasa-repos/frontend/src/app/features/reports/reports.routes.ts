import { Routes } from '@angular/router';
import { REPORTS_PROVIDERS } from './infrastructure/providers';

export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    title: 'Descarga de Reportes',
    providers: REPORTS_PROVIDERS,
    loadComponent: () =>
      import('./ui/pages/reports/reports.component').then((m) => m.ReportsComponent),
  },
];
