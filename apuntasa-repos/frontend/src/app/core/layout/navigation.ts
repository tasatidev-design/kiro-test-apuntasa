import type { Capability } from '../auth/current-user.store';
import type { IconName } from '../../shared/ui/icon/icon.component';

export interface NavigationItem {
  /** Segmento de URL (en español, según el blueprint). */
  readonly path: string;
  readonly label: string;
  readonly icon: IconName;
  /** Capacidad mínima para ver la opción y abrir la ruta. */
  readonly capability: Capability;
}

export interface NavigationGroup {
  readonly label: string;
  readonly items: readonly NavigationItem[];
}

/** Menú de las seis vistas principales (spec ui 9.1). Las opciones sin capacidad se omiten del menú. */
export const NAVIGATION: readonly NavigationGroup[] = [
  {
    label: 'OPERACIÓN',
    items: [
      {
        path: 'graficos',
        label: 'Gráficos de Control',
        icon: 'chart',
        capability: 'GRAFICOS_CONSULTAR',
      },
      {
        path: 'ingreso',
        label: 'Ingreso de Resultados',
        icon: 'entry',
        capability: 'RESULTADOS_CONSULTAR',
      },
      {
        path: 'reportes',
        label: 'Descarga de Reportes',
        icon: 'download',
        capability: 'REPORTES_CONSULTAR',
      },
      {
        path: 'formularios',
        label: 'Gestión de Formularios',
        icon: 'forms',
        capability: 'FORMULARIOS_CONSULTAR',
      },
      {
        path: 'servicios',
        label: 'Gestión de Servicios',
        icon: 'settings',
        capability: 'SERVICIOS_CONSULTAR',
      },
      {
        path: 'accesos',
        label: 'Configurar Accesos',
        icon: 'user-add',
        capability: 'ALCANCES_CONSULTAR',
      },
    ],
  },
];

export const DEFAULT_ROUTE = 'graficos';
