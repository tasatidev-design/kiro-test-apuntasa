import type { Level } from './models/services.model';

/**
 * Literales del catálogo MSG-* (Documento Funcional 5.0.6). No modificar el texto.
 * Los marcados "propio" no existen en el catálogo y deben validarse con el equipo funcional.
 */
export const SERVICES_MESSAGES = {
  /** MSG-001 */
  saved: 'Configuración guardada correctamente.',
  /** MSG-002 */
  discardChanges: '¿Deseas descartar los cambios sin guardar?',
  /** MSG-003 */
  noPermission: 'No tienes permiso para realizar esta acción.',
  /** MSG-004 */
  nameRequired: 'Ingresa el nombre del elemento.',
  /** MSG-005 */
  duplicateName: 'Ya existe un elemento con ese nombre en el contexto seleccionado.',
  /** MSG-006 */
  saveUncertain: 'No se pudo confirmar el guardado. Verifica su situación antes de reintentar.',
  /** MSG-007 */
  catalogNoMatches: 'No hay elementos que coincidan con los filtros.',
  /** MSG-008 */
  catalogFailed: 'No se pudo completar la consulta del catálogo.',
  /** MSG-047 */
  auditNoMatches: 'No hay cambios de maestros para los filtros seleccionados.',
  /** MSG-048 */
  auditDetailTitle: 'Detalle del cambio.',
  /** MSG-062 */
  notAvailable: 'El elemento seleccionado ya no está disponible. Actualiza la selección.',
  /** MSG-063 */
  parentInactive: 'El contexto seleccionado está inactivo y no permite esta operación.',
  /** MSG-081 */
  activeDescendants: 'Inactiva primero los descendientes activos de la estructura.',
  /** MSG-082 */
  parentLocked:
    'No se puede cambiar la asignación de un elemento guardado. Inactívalo y crea otro en el contexto correcto.',
  /** CA-BC01-01-016: sin código MSG en el catálogo. */
  originTaken: 'Este Negocio ya se encuentra registrado en APUNTASA.',

  // Textos propios (no están en el catálogo)
  /** Propio: falla de la consulta de la estructura. */
  structureFailed: 'No se pudo cargar la estructura maestra.',
  /** Propio: falla al consultar la auditoría. */
  auditFailed: 'No se pudo completar la consulta de auditoría.',
  /** Propio: descarte realizado. */
  discarded: 'Cambios descartados. Se recuperó la configuración guardada.',
  /** Propio: guardar sin cambios pendientes. */
  nothingToSave: 'No hay cambios para guardar.',
  /** Propio: el guardado fue rechazado; cada elemento indica su motivo. */
  saveRejected: 'No se guardó la configuración. Corrige los elementos señalados.',
  /** Propio: la lista del nivel no tiene elementos. */
  emptyLevel: 'Sin elementos.',
  /** Propio: el nivel superior no tiene selección. */
  selectParent: 'Selecciona un elemento del nivel anterior para ver este nivel.',
  /** Propio: rango de fechas inválido. */
  dateRange: 'Fecha Desde no puede ser posterior a Fecha Hasta.',
} as const;

export const LEVEL_LABELS: Readonly<Record<Level, string>> = {
  BUSINESS: 'Negocio',
  CATEGORY: 'Categoría de Proceso',
  PROCESS: 'Proceso',
  EQUIPMENT: 'Equipo',
};

/** MSG-055 */
export const maxLengthMessage = (field: string, max: number): string =>
  `El campo ${field} admite como máximo ${max} caracteres.`;
/** MSG-061 */
export const selectLevelMessage = (level: Level): string =>
  `Selecciona ${LEVEL_LABELS[level]} para continuar.`;
