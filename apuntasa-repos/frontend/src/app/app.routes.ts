import { Routes } from '@angular/router';
import { DEFAULT_ROUTE } from './core/layout/navigation';
import { ForbiddenComponent } from './core/layout/forbidden/forbidden.component';
import { NotFoundComponent } from './core/layout/not-found/not-found.component';
import { FORBIDDEN_ROUTE, permissionGuard } from './core/layout/permission.guard';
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
        canMatch: [permissionGuard('GRAFICOS_CONSULTAR')],
        loadChildren: () =>
          import('./features/control-charts').then((m) => m.CONTROL_CHARTS_ROUTES),
      },
      {
        path: 'ingreso',
        canMatch: [permissionGuard('RESULTADOS_CONSULTAR')],
        loadChildren: () => import('./features/results-entry').then((m) => m.RESULTS_ENTRY_ROUTES),
      },
      {
        path: 'reportes',
        canMatch: [permissionGuard('REPORTES_CONSULTAR')],
        loadChildren: () => import('./features/reports').then((m) => m.REPORTS_ROUTES),
      },
      {
        path: 'formularios',
        canMatch: [permissionGuard('FORMULARIOS_CONSULTAR')],
        loadChildren: () => import('./features/forms').then((m) => m.FORMS_ROUTES),
      },
      {
        path: 'servicios',
        canMatch: [permissionGuard('SERVICIOS_CONSULTAR')],
        loadChildren: () => import('./features/services').then((m) => m.SERVICES_ROUTES),
      },
      {
        path: 'accesos',
        canMatch: [permissionGuard('ALCANCES_CONSULTAR')],
        loadChildren: () => import('./features/access-scope').then((m) => m.ACCESS_SCOPE_ROUTES),
      },
      { path: FORBIDDEN_ROUTE, title: 'Sin acceso', component: ForbiddenComponent },
      { path: '**', title: 'Página no encontrada', component: NotFoundComponent },
    ],
  },
];
