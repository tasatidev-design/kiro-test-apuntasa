/**
 * Literales del catálogo MSG-* (Documento Funcional 5.0.6). No modificar el texto.
 * Los marcados "propio" no existen en el catálogo y deben validarse con el equipo funcional.
 */
export const FORMS_MESSAGES = {
  /** MSG-003 */
  noPermission: 'No tienes permiso para realizar esta acción.',
  /** MSG-005 */
  duplicateName: 'Ya existe un elemento con ese nombre en el contexto seleccionado.',
  /** MSG-015 */
  overlap: 'Ya existe un Formulario activo de este Tipo para el Equipo en la Sede seleccionada.',
  /** MSG-016 */
  noMatches: 'No hay Formularios que coincidan con la búsqueda.',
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
  /** Propio: el editor se entrega en la siguiente etapa. */
  editorPending: 'El editor de definiciones se construye en la siguiente etapa.',
} as const;

export const statusChangedMessage = (name: string, status: 'ACTIVE' | 'INACTIVE'): string =>
  `Formulario «${name}» ${status === 'ACTIVE' ? 'reactivado' : 'inactivado'}.`;
