import type {
  PageRequest,
  ReportContext,
  ReportFile,
  ReportFilters,
  ReportPage,
} from '../models/report.model';

/**
 * Puerto de Reportes. Consultar y exportar nunca modifican Inspecciones ni Respuestas (RN-029).
 * El servidor debe revalidar permiso y alcance en cada llamada, incluida la descarga directa (RS-003).
 * Las fallas se señalan con `ReportError`; un conjunto vacío no es una falla.
 */
export abstract class ReportRepositoryPort {
  /** Combinaciones de contexto dentro del alcance del usuario. */
  abstract getContexts(): Promise<ReportContext[]>;

  /** Una página del resultado y el total del criterio. */
  abstract search(filters: ReportFilters, request: PageRequest): Promise<ReportPage>;

  /** Archivo XLSX con todas las coincidencias del criterio, no solo la página. */
  abstract exportAll(filters: ReportFilters): Promise<ReportFile>;
}
