/** Elemento seleccionable de un filtro (identidad + descripción). */
export interface ContextOption {
  readonly id: string;
  readonly label: string;
}

export interface ProcessNode extends ContextOption {
  readonly equipment: readonly ContextOption[];
}

export interface CategoryNode extends ContextOption {
  readonly processes: readonly ProcessNode[];
}

/**
 * Negocio con sus Sedes (config_negocios_sedes) y su estructura operativa.
 * La Categoría pertenece al Negocio, no a la Sede (spec ui 9.1).
 */
export interface BusinessNode extends ContextOption {
  readonly sites: readonly ContextOption[];
  readonly categories: readonly CategoryNode[];
}

export interface OperationalCatalog {
  readonly businesses: readonly BusinessNode[];
  readonly formTypes: readonly ContextOption[];
  /** Período sugerido al abrir la vista (fechas ISO). */
  readonly defaultPeriod: { readonly from: string; readonly to: string };
}

/** Selección única de contexto y período (fechas ISO `yyyy-mm-dd`). */
export interface ChartFilters {
  readonly businessId: string;
  readonly siteId: string;
  readonly categoryId: string;
  readonly processId: string;
  readonly equipmentId: string;
  readonly formTypeId: string;
  readonly dateFrom: string;
  readonly dateTo: string;
}

export type ChartQuery = ChartFilters;

/** Valor registrado de una Pregunta numérica en una Fecha/Hora real. */
export interface Observation {
  readonly date: string;
  readonly time: string;
  readonly value: number;
}

export interface NumericVariable {
  readonly id: string;
  readonly name: string;
  readonly unit: string;
  readonly observations: readonly Observation[];
}
