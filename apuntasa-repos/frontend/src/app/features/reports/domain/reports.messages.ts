/**
 * Literales del catálogo MSG-* (Documento Funcional 5.0.6). No modificar el texto.
 * Los marcados "propio" no existen en el catálogo y deben validarse con el equipo funcional.
 */
export const REPORTS_MESSAGES = {
  /** MSG-003 */
  noPermission: 'No tienes permiso para realizar esta acción.',
  /** MSG-020 */
  outOfScope: 'La selección no está dentro de tu alcance vigente.',
  /** MSG-031 */
  noScopeAssigned:
    'No tienes un alcance de datos vigente asignado. Solicita su configuración al Administrador de APUNTASA',
  /** MSG-032 */
  noResults: 'No hay resultados para los filtros seleccionados.',
  /** MSG-033 */
  invertedPeriod: 'Fecha Desde no puede ser posterior a Fecha Hasta.',
  /** MSG-034 */
  queryFailed: 'No se pudo completar la consulta.',
  /** MSG-035 */
  fileReady: 'Archivo de resultados disponible.',
  /** MSG-059 */
  exportFailed: 'No se pudo preparar el archivo de resultados. Intenta nuevamente.',

  // Textos propios (no están en el catálogo)
  /** Propio: período sin Fecha Desde. */
  missingFrom: 'Selecciona Fecha Desde.',
  /** Propio: período sin Fecha Hasta. */
  missingTo: 'Selecciona Fecha Hasta.',
  /** Propio: el rango de consulta no supera 12 meses (8.4.2). */
  periodTooLong:
    'El rango de fechas no puede superar 12 meses. Divide la consulta en periodos de hasta 12 meses.',
  /** Propio: estado inicial antes de buscar. */
  idle: 'Configure los filtros y presione Buscar para visualizar resultados.',
  /** Propio: los filtros cambiaron tras una búsqueda. */
  stale: 'Los filtros cambiaron. Presiona Buscar para actualizar los resultados.',
} as const;
