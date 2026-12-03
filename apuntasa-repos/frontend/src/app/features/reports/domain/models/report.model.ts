/** Valor del filtro que significa «sin restricción» (Todos / Todas). */
export const ALL = 'ALL';

export interface Option {
  readonly id: string;
  readonly label: string;
}

/**
 * Combinación Negocio › Sede › Categoría › Proceso › Equipo › Tipo de Formulario dentro del
 * alcance del usuario. El catálogo de filtros se arma solo con combinaciones válidas.
 */
export interface ReportContext {
  readonly business: Option;
  readonly site: Option;
  readonly category: Option;
  readonly process: Option;
  readonly equipment: Option;
  readonly formType: Option;
}

export interface ReportFilters {
  /** Fechas ISO `yyyy-mm-dd`. */
  readonly dateFrom: string;
  readonly dateTo: string;
  readonly businessId: string;
  readonly siteId: string;
  readonly categoryId: string;
  readonly processId: string;
  readonly equipmentId: string;
  readonly formTypeId: string;
}

export type ContextKey =
  'businessId' | 'siteId' | 'categoryId' | 'processId' | 'equipmentId' | 'formTypeId';

/** Una Respuesta registrada con su contexto (Reportes se deriva de Resultados, RN-029). */
export interface ReportRow {
  /** Fecha operativa ISO. */
  readonly date: string;
  readonly time: string;
  readonly business: string;
  readonly site: string;
  readonly category: string;
  readonly process: string;
  readonly equipment: string;
  readonly formType: string;
  readonly question: string;
  /** Valor tal como se registró, sin redondeo. */
  readonly value: string;
  /** Unidad efectiva; vacía para texto y selección. */
  readonly unit: string;
  readonly numeric: boolean;
  /** Decimales con que se registró (solo numéricas). */
  readonly decimals: number;
}

export interface PageRequest {
  readonly page: number;
  readonly pageSize: number;
}

export interface ReportPage {
  readonly rows: readonly ReportRow[];
  /** Total de coincidencias del criterio, no de la página. */
  readonly total: number;
}

export interface ReportFile {
  readonly fileName: string;
  readonly blob: Blob;
}

export type ReportErrorKind = 'FORBIDDEN' | 'OUT_OF_SCOPE' | 'FAILED';

/** Falla de consulta o exportación, distinta de «sin resultados» (8.4.2). */
export class ReportError extends Error {
  constructor(readonly kind: ReportErrorKind) {
    super(kind);
    this.name = 'ReportError';
  }
}
