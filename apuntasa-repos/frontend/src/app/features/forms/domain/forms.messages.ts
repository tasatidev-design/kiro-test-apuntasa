/**
 * Literales del catálogo MSG-* (Documento Funcional 5.0.6). No modificar el texto.
 * Los marcados "propio" no existen en el catálogo y deben validarse con el equipo funcional.
 */
export const FORMS_MESSAGES = {
  /** MSG-003 */
  noPermission: 'No tienes permiso para realizar esta acción.',
  /** MSG-005 */
  duplicateName: 'Ya existe un elemento con ese nombre en el contexto seleccionado.',
  /** MSG-002 */
  discardChanges: '¿Deseas descartar los cambios sin guardar?',
  /** MSG-009 */
  saved: 'Formulario guardado correctamente.',
  /** MSG-010 */
  lockedDefinition:
    'Esta definición tiene resultados. Crea una nueva definición para cambiar su significado.',
  /** MSG-011 */
  required: 'Completa el dato obligatorio señalado.',
  /** MSG-012 */
  rangeIncomplete: 'Completa el mínimo y el máximo de este rango.',
  /** MSG-013 */
  rangeInverted: 'El mínimo no puede superar el máximo.',
  /** MSG-014 */
  specOutsideValue: 'La Especificación debe quedar dentro del Rango de Valor.',
  /** MSG-015 */
  overlap: 'Ya existe un Formulario activo de este Tipo para el Equipo en la Sede seleccionada.',
  /** MSG-016 */
  noMatches: 'No hay Formularios que coincidan con la búsqueda.',
  /** MSG-064 */
  questionHasResponses:
    'No se puede eliminar esta Pregunta porque tiene respuestas registradas. Puedes inactivarla.',
  /** MSG-065 */
  optionHasResponses:
    'No se puede eliminar esta opción porque tiene respuestas registradas. Puedes inactivarla.',
  /** MSG-066 */
  saveUncertain:
    'No se pudo confirmar el guardado del Formulario. Se conservarán los cambios para verificar su resultado.',
  /** MSG-069 */
  duplicateOption: 'Ya existe una opción con ese valor en esta Pregunta.',
  /** MSG-082 */
  equipmentLocked:
    'No se puede cambiar la asignación de un elemento guardado. Inactívalo y crea otro en el contexto correcto.',
  /** MSG-080 */
  invalidStructure:
    'El Formulario activo debe tener al menos una Sede disponible y una Pregunta visible que admita respuesta en cada Sede aplicada.',

  // Textos propios (no están en el catálogo)
  /** Propio: falla de la consulta del inventario. */
  queryFailed: 'No se pudo completar la consulta de formularios.',
  /** Propio: falla al preparar la exportación. */
  exportFailed: 'No se pudo preparar el archivo de formularios. Intenta nuevamente.',
  /** Propio: falla al cambiar el estado. */
  statusFailed:
    'No se pudo cambiar el estado del Formulario. Verifica su situación antes de reintentar.',
  /** Propio: archivo de formularios listo. */
  fileReady: 'Archivo de formularios disponible.',
  /** Propio: la definición solicitada no existe o no está disponible. */
  notFound: 'No se encontró el Formulario solicitado.',
  /** Propio: falla al cargar la definición. */
  detailFailed: 'No se pudo cargar la definición del Formulario.',
  /** Propio: los filtros cambiaron tras una búsqueda. */
  stale: 'Los filtros cambiaron. Presiona Buscar para actualizar los resultados.',
  /** Propio: falla al cargar los filtros. */
  filtersFailed: 'No se pudieron cargar los filtros disponibles.',
  /** Propio: la consulta no se completó, sin resultados que mostrar. */
  notShown: 'No se muestran formularios porque la consulta no se completó.',
  /** Propio: Formulario con Resultados registrados (FA-01.3). */
  hasResultsNote:
    'Este Formulario tiene Resultados registrados: solo admite correcciones cosméticas, de orden y de disponibilidad.',
  /** Propio: falla al cargar el editor. */
  editorLoadFailed: 'No se pudo cargar el editor del Formulario.',
  /** Propio: el Formulario con Resultados no admite este cambio (aviso en la pantalla). */
  structureLockedNote:
    'Esta definición tiene resultados: solo puedes corregir nombre y enunciados, ordenar, ocultar por Sede, ajustar rangos y cambiar las Sedes de aplicación.',
} as const;

/** MSG-055 */
export const maxLengthMessage = (field: string, max: number): string =>
  `El campo ${field} admite como máximo ${max} caracteres.`;
/** MSG-077 */
export const removeSpecMessage = (site: string): string =>
  `¿Confirmas quitar esta configuración particular de la Sede ${site}? Al guardar el Formulario se utilizará la configuración general.`;

export const statusChangedMessage = (name: string, status: 'ACTIVE' | 'INACTIVE'): string =>
  `Formulario «${name}» ${status === 'ACTIVE' ? 'reactivado' : 'inactivado'}.`;
