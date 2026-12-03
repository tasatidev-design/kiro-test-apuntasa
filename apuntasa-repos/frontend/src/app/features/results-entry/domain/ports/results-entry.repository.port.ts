import type {
  AccessScope,
  FormLookup,
  FormResolution,
  Inspection,
  PendingCapture,
  ProcessGroup,
  ProcessSetup,
  SaveCommand,
  SaveOutcome,
  SyncReport,
} from '../models/results-entry.model';

/**
 * Puerto de Ingreso de Resultados. La UI solo oculta acciones: el backend debe revalidar
 * permiso, alcance, día operativo, Formulario activo y unicidad en cada escritura (RS-003).
 */
export abstract class ResultsEntryRepositoryPort {
  /** Negocios, Sedes y Tipos autorizados para el usuario. */
  abstract getAccessScope(): Promise<AccessScope>;

  /** Categorías y Procesos disponibles para el Negocio y la Sede. */
  abstract getProcesses(businessId: string, siteId: string): Promise<ProcessGroup[]>;

  abstract getProcessSetup(
    businessId: string,
    siteId: string,
    processId: string,
  ): Promise<ProcessSetup>;

  /** Formularios ACTIVOS aplicables a Equipo + Negocio/Sede + Tipo (RN-038). */
  abstract resolveForm(lookup: FormLookup): Promise<FormResolution>;

  /** Inspecciones del día de una aplicación Formulario/Sede, con sus Respuestas. */
  abstract getDayInspections(formSedeId: string, date: string): Promise<Inspection[]>;

  /** Guardado confirmado por el servidor. Lanza si no se obtiene confirmación (MSG-029). */
  abstract saveInspection(command: SaveCommand): Promise<SaveOutcome>;

  /** Guardado local sin conexión (CU-BC06-02): queda por sincronizar. */
  abstract saveLocal(command: SaveCommand): Promise<Inspection>;

  abstract listPending(): Promise<PendingCapture[]>;

  /** Sincroniza las capturas locales en orden. Se invoca al recuperar la conexión. */
  abstract syncPending(): Promise<SyncReport>;
}
