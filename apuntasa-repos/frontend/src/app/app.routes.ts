import { Routes } from '@angular/router';
import { DEFAULT_ROUTE } from './core/layout/navigation';
import { NotFoundComponent } from './core/layout/not-found/not-found.component';
import { ShellComponent } from './core/layout/shell/shell.component';

// Solo rutas de primer nivel (lazy por feature) + 404.
export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: DEFAULT_ROUTE },
      {
        path: 'graficos',
        loadChildren: () =>
          import('./features/control-charts').then((m) => m.CONTROL_CHARTS_ROUTES),
      },
      {
        path: 'ingreso',
        loadChildren: () => import('./features/results-entry').then((m) => m.RESULTS_ENTRY_ROUTES),
      },
      {
        path: 'reportes',
        loadChildren: () => import('./features/reports').then((m) => m.REPORTS_ROUTES),
      },
      {
        path: 'formularios',
        loadChildren: () => import('./features/forms').then((m) => m.FORMS_ROUTES),
      },
      {
        path: 'servicios',
        loadChildren: () => import('./features/services').then((m) => m.SERVICES_ROUTES),
      },
      {
        path: 'accesos',
        loadChildren: () => import('./features/access-scope').then((m) => m.ACCESS_SCOPE_ROUTES),
      },
      { path: '**', title: 'Página no encontrada', component: NotFoundComponent },
    ],
  },
];
