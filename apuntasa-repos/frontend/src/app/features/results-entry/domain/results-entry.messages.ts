/**
 * Literales del catálogo MSG-* (Documento Funcional 5.0.6). No modificar el texto.
 * Los marcados "propio" no existen en el catálogo y deben validarse con el equipo funcional.
 */
export const RESULTS_ENTRY_MESSAGES = {
  /** MSG-002 */
  discardChanges: '¿Deseas descartar los cambios sin guardar?',
  /** MSG-003 */
  noPermission: 'No tienes permiso para realizar esta acción.',
  /** MSG-017 */
  saved: 'Resultados guardados correctamente.',
  /** MSG-018 */
  noRecordForHour: 'No hay resultados guardados para esta Fecha y Hora.',
  /** MSG-019 */
  savedLocally: 'Captura guardada en este dispositivo. Por sincronizar.',
  /** MSG-020 */
  outOfScope: 'La selección no está dentro de tu alcance vigente.',
  /** MSG-021 */
  noActiveForm: 'No existe un Formulario activo aplicable al contexto seleccionado.',
  /** MSG-022 */
  ambiguousForm: 'Existe más de un Formulario activo aplicable. La captura no está disponible.',
  /** MSG-023 */
  required: 'Completa esta Pregunta.',
  /** MSG-027 */
  duplicateInspection:
    'Ya existe una Inspección para esa Fecha y Hora. Consulta su registro para editarlo.',
  /** MSG-028 */
  futureDate: 'No se permite registrar ni editar una Fecha futura.',
  /** MSG-029 */
  saveNotConfirmed:
    'No se pudo confirmar el guardado. Se conservará la captura para verificar su resultado.',
  /** MSG-030 */
  inactiveForm: 'El Formulario está inactivo y sus resultados son de solo lectura.',
  /** MSG-031 */
  noScopeAssigned:
    'No tienes un alcance de datos vigente asignado. Solicita su configuración al Administrador de APUNTASA',
  /** MSG-054 */
  optionNotInQuestion: 'La opción seleccionada no pertenece a esta Pregunta. Revisa la respuesta.',
  /** MSG-057 */
  inspectionNotRecoverable:
    'No se pudo recuperar la Inspección seleccionada. Actualiza la consulta e intenta nuevamente.',
  /** MSG-058 */
  syncFailed:
    'No se pudo completar la sincronización. Las capturas se conservan en este dispositivo. Intenta nuevamente cuando haya conexión.',
  /** MSG-078 */
  dayClosed: 'El día operativo está cerrado. Solo puede consultar los resultados.',
  /** MSG-079 */
  atLeastOneAnswer: 'Ingresa al menos una Respuesta válida para guardar la Inspección.',

  // Textos propios (no están en el catálogo)
  /** Propio: número con formato inválido (literal del demo). */
  invalidNumber: 'Ingresa un número válido.',
  /** Propio: RN-048 impide editar sin conexión un registro ya sincronizado. */
  syncedEditOffline: 'Sin conexión no se pueden editar registros ya sincronizados.',
  /** Propio: Visualizador consulta sin registrar (5.0.1). */
  readOnlyRole: 'Tu rol solo permite consultar los resultados.',
  /** Propio: estado vacío del Resumen del Día. */
  summaryEmpty:
    'No existen Inspecciones guardadas para la Fecha, Equipo y Tipo de Formulario seleccionados.',
} as const;

/** MSG-024 */
export const decimalsMessage = (decimals: number): string =>
  `El valor admite como máximo ${decimals} decimales.`;

/** MSG-025 */
export const valueRangeMessage = (min: number | null, max: number | null): string =>
  `El valor debe estar entre ${min ?? '—'} y ${max ?? '—'} del Rango de Valor.`;

/** MSG-026 */
export const specRangeMessage = (min: number | null, max: number | null): string =>
  `El valor debe estar entre ${min ?? '—'} y ${max ?? '—'} de Especificación.`;

/** MSG-055 */
export const maxLengthMessage = (fieldName: string, max: number): string =>
  `El campo ${fieldName} admite como máximo ${max} caracteres.`;
