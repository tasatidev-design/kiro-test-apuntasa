export interface Option {
  readonly id: string;
  readonly label: string;
}

/** Rol del Usuario en Seguridad NOVA. APUNTASA solo lo muestra: no administra roles ni permisos. */
export type NovaRole = 'ADMINISTRADOR' | 'EDITOR' | 'VISUALIZADOR';

/** Usuario existente en Seguridad NOVA. APUNTASA no crea cuentas locales (CU-BC04-01). */
export interface ScopeUser {
  readonly id: string;
  readonly username: string;
  readonly name: string;
  readonly role: NovaRole;
}

/** Negocio con las Sedes que le corresponden (config_negocios_sedes) y el catálogo transversal de Tipos. */
export interface ScopeCatalog {
  readonly businesses: readonly {
    readonly id: string;
    readonly label: string;
    readonly sites: readonly Option[];
  }[];
  readonly formTypes: readonly Option[];
}

/** Combinación completa Negocio + Sede + Tipo con su vigencia. Sin estado propio (BC04). */
export interface Assignment {
  readonly id: string;
  readonly userId: string;
  readonly business: Option;
  readonly site: Option;
  readonly formType: Option;
  /** `yyyy-mm-dd`, inclusivo por día completo en America/Lima. */
  readonly start: string;
  /** `yyyy-mm-dd` inclusivo; `null` = sin fecha de término. */
  readonly end: string | null;
}

export type AssignmentStatus = 'FUTURE' | 'CURRENT' | 'EXPIRED';

/** Una asignación nueva en edición. Es una combinación completa y explícita. */
export interface NewAssignment {
  /** Identidad provisional en pantalla. */
  readonly tempId: string;
  readonly businessId: string;
  readonly siteId: string;
  readonly formTypeId: string;
  readonly start: string;
  readonly end: string | null;
}

/** Cambio de vigencia de una asignación existente, con su motivo trazable (CA-BC04-01-020). */
export interface PeriodChange {
  readonly id: string;
  readonly start: string;
  readonly end: string | null;
  readonly reason: string;
}

/** Conjunto de cambios que se confirma con «Guardar configuración». */
export interface ScopeChangeSet {
  /** Identifica la operación: reintentar el mismo guardado no crea otra identidad (FE-05). */
  readonly operationId: string;
  readonly created: readonly NewAssignment[];
  readonly modified: readonly PeriodChange[];
}

export type ViolationCode =
  | 'USER_REQUIRED'
  | 'USER_MISSING'
  | 'COMBINATION_INCOMPLETE'
  | 'COMBINATION_MISMATCH'
  | 'START_REQUIRED'
  | 'END_BEFORE_START'
  | 'OVERLAP'
  | 'START_USED'
  | 'REASON_REQUIRED'
  | 'ASSIGNMENT_MISSING';

/** Motivo de rechazo asociado a una asignación (existente, o nueva por su identidad provisional). */
export interface ScopeViolation {
  readonly key: string;
  readonly code: ViolationCode;
}

export type SaveScopeResult =
  | {
      readonly status: 'OK';
      readonly assignments: readonly Assignment[];
      readonly idMap: Readonly<Record<string, string>>;
    }
  | { readonly status: 'REJECTED'; readonly violations: readonly ScopeViolation[] };

export type AccessError = 'FORBIDDEN' | 'FAILED';
/** Falla de consulta o escritura, distinta de «sin resultados». */
export class AccessScopeError extends Error {
  constructor(readonly kind: AccessError) {
    super(kind);
    this.name = 'AccessScopeError';
  }
}
