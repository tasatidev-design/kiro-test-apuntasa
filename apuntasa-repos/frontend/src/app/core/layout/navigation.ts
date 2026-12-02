import type { IconName } from '../../shared/ui/icon/icon.component';

export interface NavigationItem {
  /** Segmento de URL (en español, según el blueprint). */
  readonly path: string;
  readonly label: string;
  readonly icon: IconName;
}

export interface NavigationGroup {
  readonly label: string;
  readonly items: readonly NavigationItem[];
}

/** Menú de las seis vistas principales (spec ui 9.1). Las opciones no autorizadas se omitirán cuando exista alcance de usuario. */
export const NAVIGATION: readonly NavigationGroup[] = [
  {
    label: 'OPERACIÓN',
    items: [
      { path: 'graficos', label: 'Gráficos de Control', icon: 'chart' },
      { path: 'ingreso', label: 'Ingreso de Resultados', icon: 'entry' },
      { path: 'reportes', label: 'Descarga de Reportes', icon: 'download' },
      { path: 'formularios', label: 'Gestión de Formularios', icon: 'forms' },
      { path: 'servicios', label: 'Gestión de Servicios', icon: 'settings' },
      { path: 'accesos', label: 'Configurar Accesos', icon: 'user-add' },
    ],
  },
];

export const DEFAULT_ROUTE = 'graficos';
