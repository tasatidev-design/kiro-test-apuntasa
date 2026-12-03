import type {
  FormDetail,
  FormFile,
  FormFilterContext,
  FormFilters,
  FormPage,
  FormPageRequest,
  StatusChangeResult,
  FormStatus,
} from '../models/form.model';

/**
 * Puerto de Gestión de Formularios. El servidor debe revalidar permiso y alcance en cada llamada
 * (RS-003), aplicar RN-038/RN-039/RN-045 al activar y auditar cada cambio (BC05).
 * Las fallas se señalan con `FormError`; un inventario vacío no es una falla.
 */
export abstract class FormRepositoryPort {
  /** Combinaciones del alcance para los filtros dependientes. */
  abstract getFilterContexts(): Promise<FormFilterContext[]>;

  /** Una página del inventario filtrado y el total del criterio. */
  abstract search(filters: FormFilters, request: FormPageRequest): Promise<FormPage>;

  abstract getDetail(id: string): Promise<FormDetail>;

  /** Inactiva o reactiva. Reactivar valida superposición, nombre y estructura. */
  abstract changeStatus(id: string, status: FormStatus): Promise<StatusChangeResult>;

  /** Archivo con todos los Formularios del criterio, no solo la página. */
  abstract exportAll(filters: FormFilters): Promise<FormFile>;
}
