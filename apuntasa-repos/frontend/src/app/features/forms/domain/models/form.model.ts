export interface Option {
  readonly id: string;
  readonly label: string;
}

export type FormStatus = 'ACTIVE' | 'INACTIVE';
export type QuestionKind = 'NUMERIC' | 'TEXT' | 'CHOICE' | 'TITLE';

/** Combinación del alcance usada para los filtros dependientes. */
export interface FormFilterContext {
  readonly business: Option;
  readonly site: Option;
  readonly category: Option;
  readonly process: Option;
  readonly equipment: Option;
  readonly formType: Option;
}

export type StatusFilter = 'ALL' | FormStatus;

export interface FormFilters {
  readonly name: string;
  readonly updatedBy: string;
  readonly status: StatusFilter;
  readonly businessId: string;
  readonly siteId: string;
  readonly categoryId: string;
  readonly processId: string;
  readonly equipmentId: string;
  readonly formTypeId: string;
}

/**
 * Fila del inventario. El Formulario se asocia a un Equipo y a un Tipo; se aplica en una o varias
 * Sedes del Negocio (aplicación Formulario/Sede, RN-006) sin duplicar su definición.
 */
export interface FormSummary {
  readonly id: string;
  readonly name: string;
  readonly business: Option;
  readonly category: Option;
  readonly process: Option;
  readonly equipment: Option;
  readonly formType: Option;
  readonly sites: readonly Option[];
  readonly updatedBy: string;
  /** Fecha de última actualización ISO `yyyy-mm-dd`. */
  readonly updatedAt: string;
  readonly status: FormStatus;
}

export interface FormPageRequest {
  readonly page: number;
  readonly pageSize: number;
}

export interface FormPage {
  readonly rows: readonly FormSummary[];
  /** Total de coincidencias del criterio, no de la página. */
  readonly total: number;
}

export interface FormFile {
  readonly fileName: string;
  readonly blob: Blob;
}

// ---------- Definición (vista «Ver») ----------

export interface NumericRange {
  readonly min: number | null;
  readonly max: number | null;
}

/** Particularidad de una Sede para una Pregunta: ocultamiento y Especificación propia (Unidad y Valor son generales). */
export interface SiteOverride {
  readonly siteId: string;
  readonly hidden: boolean;
  readonly spec: NumericRange | null;
}

export interface QuestionOption {
  readonly id: string;
  readonly label: string;
  readonly order: number;
  /** Con Respuestas registradas no puede eliminarse físicamente (MSG-065). */
  readonly hasResponses: boolean;
}

export interface QuestionDefinition {
  readonly id: string;
  readonly order: number;
  readonly text: string;
  readonly kind: QuestionKind;
  readonly required: boolean;
  /** Unidad general (común a todas las Sedes). Solo numéricas. */
  readonly unit: string | null;
  /** Máximo de decimales (0 = Entero, 1 o 2 = Decimal). Solo numéricas. */
  readonly decimals: 0 | 1 | 2;
  /** Rango de Valor (bloqueante) y Especificación general (advierte). */
  readonly value: NumericRange | null;
  readonly spec: NumericRange | null;
  readonly options: readonly QuestionOption[];
  readonly overrides: readonly SiteOverride[];
  /** Con Respuestas registradas no puede eliminarse físicamente ni cambiar su Unidad (MSG-064, MSG-010). */
  readonly hasResponses: boolean;
}

export interface FormDetail extends FormSummary {
  readonly questions: readonly QuestionDefinition[];
  /** Con Resultados solo se permiten correcciones cosméticas, de orden y disponibilidad (FA-01.3). */
  readonly hasResults: boolean;
}

// ---------- Cambio de estado ----------

export type StatusChangeResult =
  | { readonly status: 'OK'; readonly form: FormSummary }
  /** Otro Formulario ACTIVO del mismo Equipo y Tipo ya aplica en alguna de las Sedes (RN-038). */
  | { readonly status: 'OVERLAP'; readonly other: FormSummary; readonly sites: readonly Option[] }
  /** Otro Formulario ACTIVO del mismo Equipo y Tipo tiene el mismo Nombre (CA-BC02-01-043). */
  | { readonly status: 'DUPLICATE_NAME'; readonly other: FormSummary }
  /** Sin Sede disponible o sin Pregunta visible que admita Respuesta en alguna Sede (RN-045). */
  | { readonly status: 'INVALID_STRUCTURE' };

// ---------- Edición ----------
/** Unidad del catálogo. El símbolo identifica la Unidad. */
export interface UnitOption {
  readonly symbol: string;
  readonly name: string;
  readonly group: string;
}
/** Cadena Negocio → Categoría → Proceso → Equipo (RN-031: el Formulario nace asociado a un Equipo). */
export interface EquipmentRef {
  readonly business: Option;
  readonly category: Option;
  readonly process: Option;
  readonly equipment: Option;
}
export interface FormEditorCatalog {
  readonly equipment: readonly EquipmentRef[];
  /** Sedes del Negocio donde puede aplicarse un Formulario. */
  readonly sitesByBusiness: Readonly<Record<string, readonly Option[]>>;
  readonly formTypes: readonly Option[];
  readonly units: readonly UnitOption[];
}
export interface QuestionInput {
  /** `null` si la Pregunta es nueva; el servidor asigna su ID interno. */
  readonly id: string | null;
  readonly text: string;
  readonly kind: QuestionKind;
  readonly required: boolean;
  readonly unit: string | null;
  readonly decimals: 0 | 1 | 2;
  readonly value: NumericRange | null;
  readonly spec: NumericRange | null;
  readonly options: readonly { readonly id: string | null; readonly label: string }[];
  readonly overrides: readonly SiteOverride[];
}
/** Definición completa a guardar. El orden de las Preguntas y opciones es el de las listas. */
export interface FormDefinitionInput {
  readonly id: string | null;
  /** Identifica la operación: reintentar el mismo guardado no crea otra identidad (FE-06). */
  readonly operationId: string;
  readonly name: string;
  readonly equipmentId: string;
  readonly formTypeId: string;
  readonly siteIds: readonly string[];
  readonly questions: readonly QuestionInput[];
}
export type SaveFormResult =
  | { readonly status: 'OK'; readonly form: FormDetail }
  | { readonly status: 'OVERLAP'; readonly other: FormSummary; readonly sites: readonly Option[] }
  | { readonly status: 'DUPLICATE_NAME'; readonly other: FormSummary }
  | { readonly status: 'INVALID_STRUCTURE' }
  /** La definición tiene Resultados y el cambio altera su significado (MSG-010). */
  | { readonly status: 'LOCKED' }
  /** Un Formulario guardado no cambia de Equipo (MSG-082). */
  | { readonly status: 'EQUIPMENT_LOCKED' }
  /** Se intentó eliminar una Pregunta u opción con Respuestas (MSG-064, MSG-065). */
  | { readonly status: 'RESPONSES'; readonly element: 'QUESTION' | 'OPTION' };

export type FormErrorKind = 'FORBIDDEN' | 'NOT_FOUND' | 'FAILED';

/** Falla de consulta o escritura, distinta de «sin resultados». */
export class FormError extends Error {
  constructor(readonly kind: FormErrorKind) {
    super(kind);
    this.name = 'FormError';
  }
}
