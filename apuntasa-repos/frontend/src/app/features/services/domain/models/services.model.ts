/** Niveles de la jerarquía operativa: Negocio → Categoría de Proceso → Proceso → Equipo (RN-001). */
export type Level = 'BUSINESS' | 'CATEGORY' | 'PROCESS' | 'EQUIPMENT';
export const LEVELS: readonly Level[] = ['BUSINESS', 'CATEGORY', 'PROCESS', 'EQUIPMENT'];
export type NodeStatus = 'ACTIVE' | 'INACTIVE';

export interface Option {
  readonly id: string;
  readonly label: string;
}

/** Un elemento de la estructura maestra. El padre se asigna al crear y no cambia (RN-047). */
export interface StructureNode {
  readonly id: string;
  readonly level: Level;
  /** `null` solo en Negocio, que no tiene padre operativo. */
  readonly parentId: string | null;
  readonly name: string;
  readonly status: NodeStatus;
  /** Identificador corporativo estable e inmutable del Negocio (RN-043); `null` en el resto. */
  readonly originId: string | null;
}

/** Negocio del catálogo corporativo que puede incorporarse (CU-BC01-01 paso 4). */
export interface CorporateBusiness {
  readonly originId: string;
  readonly name: string;
}

// ---------- Guardado de la configuración ----------

export interface CreatedNode {
  /** Identidad provisional en pantalla; el servidor asigna la definitiva. */
  readonly tempId: string;
  readonly level: Level;
  readonly parentId: string | null;
  readonly name: string;
  readonly originId: string | null;
}

/** Conjunto de cambios en edición que se confirma con «Guardar configuración». */
export interface StructureChangeSet {
  /** Identifica la operación: reintentar el mismo guardado no crea otra identidad (FE-04). */
  readonly operationId: string;
  readonly created: readonly CreatedNode[];
  readonly renamed: readonly { readonly id: string; readonly name: string }[];
  readonly statusChanges: readonly { readonly id: string; readonly status: NodeStatus }[];
}

export type ViolationCode =
  | 'NAME_REQUIRED'
  | 'NAME_TOO_LONG'
  | 'DUPLICATE_NAME'
  | 'PARENT_REQUIRED'
  | 'PARENT_MISSING'
  | 'PARENT_INACTIVE'
  | 'ORIGIN_TAKEN'
  | 'ACTIVE_DESCENDANTS'
  | 'ANCESTOR_INACTIVE'
  | 'NODE_MISSING';

/** Un motivo de rechazo asociado al elemento (o a su identidad provisional) que lo causa. */
export interface StructureViolation {
  readonly nodeId: string;
  readonly code: ViolationCode;
}

export type SaveStructureResult =
  | {
      readonly status: 'OK';
      /** Estructura confirmada después de guardar. */
      readonly nodes: readonly StructureNode[];
      /** Identidad definitiva de cada elemento creado, por su identidad provisional. */
      readonly idMap: Readonly<Record<string, string>>;
    }
  | { readonly status: 'REJECTED'; readonly violations: readonly StructureViolation[] };

// ---------- Catálogo Consolidado ----------

export interface CatalogFilters {
  /** Varios valores por filtro: cualquiera de ellos. Sin selección no restringe (CU-BC01-08). */
  readonly businessIds: readonly string[];
  readonly categoryIds: readonly string[];
  readonly processIds: readonly string[];
  readonly equipmentIds: readonly string[];
  readonly formTypeIds: readonly string[];
}

export type EffectiveStatus = 'ACTIVE' | 'INACTIVE' | 'NOT_EFFECTIVE';

/** Una relación existente. Los niveles inferiores a los que llega la cadena quedan en `null`. */
export interface CatalogRow {
  readonly key: string;
  readonly business: Option;
  readonly category: Option | null;
  readonly process: Option | null;
  readonly equipment: Option | null;
  /** Tipo presentado: procede de Formularios existentes, no de una relación estructural. */
  readonly formType: Option | null;
  readonly status: EffectiveStatus;
}

export interface CatalogOptions {
  readonly businesses: readonly Option[];
  readonly categories: readonly Option[];
  readonly processes: readonly Option[];
  readonly equipment: readonly Option[];
  /** Catálogo transversal completo, sin exigir Proceso (CA-BC01-08-005). */
  readonly formTypes: readonly Option[];
}

export interface PageRequest {
  readonly page: number;
  readonly pageSize: number;
}
export interface CatalogPage {
  readonly rows: readonly CatalogRow[];
  readonly total: number;
}

// ---------- Auditoría de cambios ----------

export interface AuditFilters {
  /** `yyyy-mm-dd`; vacío = sin límite. */
  readonly dateFrom: string;
  readonly dateTo: string;
  readonly entity: Level | 'ALL';
  readonly objectId: string;
  readonly actor: string;
}

export interface AuditEvent {
  readonly entity: Level;
  readonly objectId: string;
  readonly objectName: string;
  readonly field: string;
  readonly previous: string | null;
  readonly next: string | null;
}

/** Una operación auditada con sus eventos (valores anteriores y nuevos). */
export interface AuditEntry {
  readonly id: string;
  /** `yyyy-mm-dd HH:mm` en America/Lima. */
  readonly timestamp: string;
  readonly actor: string;
  readonly action: string;
  readonly events: readonly AuditEvent[];
}

export interface AuditPage {
  readonly entries: readonly AuditEntry[];
  readonly total: number;
}

export type ServicesErrorKind = 'FORBIDDEN' | 'FAILED';
/** Falla de consulta o escritura, distinta de «sin resultados». */
export class ServicesError extends Error {
  constructor(readonly kind: ServicesErrorKind) {
    super(kind);
    this.name = 'ServicesError';
  }
}
