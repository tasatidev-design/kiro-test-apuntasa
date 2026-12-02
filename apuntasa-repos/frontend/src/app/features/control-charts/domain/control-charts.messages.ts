/** Literales de mensajes (catálogo MSG-* del Documento Funcional, 5.0.6). No modificar el texto. */
export const CONTROL_CHARTS_MESSAGES = {
  /** MSG-003 */
  noPermission: 'No tienes permiso para realizar esta acción.',
  /** MSG-020 */
  selectionOutOfScope: 'La selección no está dentro de tu alcance vigente.',
  /** MSG-031 */
  noScopeAssigned:
    'No tienes un alcance de datos vigente asignado. Solicita su configuración al Administrador de APUNTASA',
  /** MSG-033 */
  invertedPeriod: 'Fecha Desde no puede ser posterior a Fecha Hasta.',
  /** MSG-036 */
  noData: 'No hay datos para el contexto y período seleccionados.',
  /** MSG-037 */
  singleObservation: 'No calculable: se requieren al menos dos observaciones.',
  /** MSG-038 */
  zeroMeanCv: 'Coeficiente de variación no calculable: promedio igual a cero.',
  /** MSG-039 */
  queryFailed: 'No se pudo completar la consulta de gráficos.',
  /** MSG-060 */
  detailFailed: 'No se pudo cargar el detalle del gráfico. Intenta nuevamente.',
} as const;
