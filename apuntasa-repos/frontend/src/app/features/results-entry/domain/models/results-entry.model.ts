/** Elemento seleccionable (identidad + descripción). */
export interface Option {
  readonly id: string;
  readonly label: string;
}

// ---------- Alcance de datos del usuario (BC04): Negocio + Sede + Tipo ----------

export interface SiteAccess extends Option {
  /** Tipos de Formulario autorizados para esa combinación Negocio/Sede. */
  readonly formTypeIds: readonly string[];
}

export interface BusinessAccess extends Option {
  readonly sites: readonly SiteAccess[];
}

export interface AccessScope {
  readonly businesses: readonly BusinessAccess[];
}

// ---------- Estructura operativa (BC01) ----------

export interface ProcessGroup {
  readonly category: Option;
  readonly processes: readonly Option[];
}

export interface ProcessSetup {
  readonly equipment: readonly Option[];
  /** Tipos de Formulario disponibles, ya limitados por alcance y configuración. */
  readonly formTypes: readonly Option[];
}

// ---------- Formulario aplicable (BC02) ----------

export type QuestionKind = 'NUMERIC' | 'TEXT' | 'CHOICE' | 'TITLE';

/** Rango de Valor (bloqueante) y Especificación (advertencia), ambos inclusivos. */
export interface NumericLimits {
  readonly valueMin: number | null;
  readonly valueMax: number | null;
  readonly specMin: number | null;
  readonly specMax: number | null;
}

export interface FormQuestion {
  readonly id: string;
  readonly name: string;
  readonly kind: QuestionKind;
  readonly required: boolean;
  readonly unit: string | null;
  /** Máximo de decimales (0 = Entero, 1 o 2 = Decimal). Solo numéricas. */
  readonly decimals: 0 | 1 | 2;
  readonly limits: NumericLimits;
  /** Texto adicional del mensaje de fuera de rango (6.2.2.4). */
  readonly outOfRangeMessage: string | null;
  readonly options: readonly Option[];
  readonly maxLength: number;
}

export type FormStatus = 'ACTIVE' | 'INACTIVE';

export interface ApplicableForm {
  /** Identidad de la aplicación Formulario/Sede (la Inspección se asocia a ella, RN-040). */
  readonly formSedeId: string;
  readonly name: string;
  readonly status: FormStatus;
  /** Solo Preguntas efectivas en la Sede (sin ocultas ni inactivas). */
  readonly questions: readonly FormQuestion[];
}

export type FormResolution =
  | { readonly kind: 'none' }
  | { readonly kind: 'ambiguous' }
  | { readonly kind: 'single'; readonly form: ApplicableForm };

export interface FormLookup {
  readonly businessId: string;
  readonly siteId: string;
  readonly processId: string;
  readonly equipmentId: string;
  readonly formTypeId: string;
}

// ---------- Resultados (BC03) y sincronización (BC06) ----------

export type SyncState = 'SYNCED' | 'PENDING' | 'SYNCING' | 'NEEDS_REVIEW';

/** Respuesta guardada. Conserva los límites del primer registro (RN-042). */
export interface StoredAnswer {
  readonly questionId: string;
  /** `null` = Respuesta retirada. El texto/número se conserva tal como se guardó (RN-DEC-004). */
  readonly value: string | null;
  readonly limits: NumericLimits | null;
}

export interface Inspection {
  readonly formSedeId: string;
  /** Fecha operativa ISO `yyyy-mm-dd`. */
  readonly date: string;
  /** Hora real `HH:mm`. */
  readonly time: string;
  readonly answers: Readonly<Record<string, StoredAnswer>>;
  readonly sync: SyncState;
}

export interface SaveCommand {
  readonly formSedeId: string;
  readonly date: string;
  readonly time: string;
  readonly mode: 'create' | 'update';
  readonly answers: readonly StoredAnswer[];
  /** Descripción legible para la lista de pendientes (Equipo · Tipo). */
  readonly label: string;
}

export type SaveOutcome =
  { readonly status: 'SAVED'; readonly inspection: Inspection } | { readonly status: 'DUPLICATE' };

export interface PendingCapture {
  readonly id: string;
  readonly date: string;
  readonly time: string;
  readonly label: string;
  readonly state: SyncState;
}

export interface SyncReport {
  readonly applied: number;
  readonly failed: number;
}
