import { Routes } from '@angular/router';
import { permissionGuard } from '../../core/layout/permission.guard';
import { unsavedChangesGuard } from '../../core/layout/unsaved-changes.guard';
import { SERVICES_PROVIDERS } from './infrastructure/providers';

/** Un contexto de DI compartido por las tres pestañas; cada una es una ruta hija. */
export const SERVICES_ROUTES: Routes = [
  {
    path: '',
    providers: SERVICES_PROVIDERS,
    loadComponent: () =>
      import('./ui/pages/services/services.component').then((m) => m.ServicesComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'estructura' },
      {
        path: 'estructura',
        title: 'Estructura Maestra',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('./ui/pages/structure/structure.component').then((m) => m.StructureComponent),
      },
      {
        path: 'catalogo',
        title: 'Catálogo Consolidado',
        loadComponent: () =>
          import('./ui/pages/catalog/catalog.component').then((m) => m.CatalogComponent),
      },
      {
        path: 'auditoria',
        title: 'Auditoría de Cambios',
        canMatch: [permissionGuard('AUDITORIA_CONSULTAR')],
        loadComponent: () =>
          import('./ui/pages/audit/audit.component').then((m) => m.AuditComponent),
      },
    ],
  },
];
