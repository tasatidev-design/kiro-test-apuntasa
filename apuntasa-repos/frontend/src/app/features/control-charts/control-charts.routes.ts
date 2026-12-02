import { Routes } from '@angular/router';
import { CONTROL_CHARTS_PROVIDERS } from './infrastructure/providers';

export const CONTROL_CHARTS_ROUTES: Routes = [
  {
    path: '',
    title: 'Gráficos de Control',
    providers: CONTROL_CHARTS_PROVIDERS,
    loadComponent: () =>
      import('./ui/pages/control-charts/control-charts.component').then(
        (m) => m.ControlChartsComponent,
      ),
  },
];
