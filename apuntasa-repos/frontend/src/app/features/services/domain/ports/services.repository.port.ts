import type {
  AuditFilters,
  AuditPage,
  CatalogFilters,
  CatalogOptions,
  CatalogPage,
  CorporateBusiness,
  PageRequest,
  SaveStructureResult,
  StructureChangeSet,
  StructureNode,
} from '../models/services.model';

/**
 * Puerto de Gestión de Servicios. El servidor revalida permiso y reglas en cada llamada (RS-003),
 * conserva identidades, no elimina físicamente y audita cada cambio confirmado (BC05).
 * Las fallas se señalan con `ServicesError`; un conjunto vacío no es una falla.
 */
export abstract class ServicesRepositoryPort {
  /** Estructura confirmada: todos los elementos de los cuatro niveles. */
  abstract getStructure(): Promise<StructureNode[]>;
  /** Negocios del catálogo corporativo (incluye los ya incorporados). */
  abstract getCorporateBusinesses(): Promise<CorporateBusiness[]>;
  /** Confirma el conjunto de cambios completo o ninguno. Idempotente por `operationId`. */
  abstract saveStructure(changes: StructureChangeSet): Promise<SaveStructureResult>;
  /** Estructura resultante de una operación ya aplicada, o `null` si no se aplicó (FE-04). */
  abstract findStructureOperation(operationId: string): Promise<StructureNode[] | null>;
  abstract getCatalogOptions(): Promise<CatalogOptions>;
  abstract searchCatalog(filters: CatalogFilters, request: PageRequest): Promise<CatalogPage>;
  abstract searchAudit(filters: AuditFilters, request: PageRequest): Promise<AuditPage>;
}
