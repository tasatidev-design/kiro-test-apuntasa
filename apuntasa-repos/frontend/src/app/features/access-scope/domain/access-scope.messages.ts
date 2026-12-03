/**
 * Literales del catálogo MSG-* (Documento Funcional 5.0.6). No modificar el texto.
 * Los marcados "propio" no existen en el catálogo y deben validarse con el equipo funcional.
 */
export const ACCESS_MESSAGES = {
  /** MSG-002 */
  discardChanges: '¿Deseas descartar los cambios sin guardar?',
  /** MSG-003 */
  noPermission: 'No tienes permiso para realizar esta acción.',
  /** MSG-020 */
  outOfScope: 'La selección no está dentro de tu alcance vigente.',
  /** MSG-040 */
  saved: 'Alcance de datos guardado correctamente.',
  /** MSG-041 */
  confirmSave: '¿Confirmas guardar el alcance de este Usuario?',
  /** MSG-042 */
  startUsed:
    'El inicio de una vigencia utilizada se conserva. Registra el cierre o la corrección trazable.',
  /** MSG-043 */
  userRequired: 'Selecciona un Usuario existente.',
  /** MSG-044 */
  combinationIncomplete: 'Selecciona Negocio, Sede y Tipo de Formulario.',
  /** MSG-045 */
  endBeforeStart: 'Fecha Fin no puede ser anterior a Fecha Inicio.',
  /** MSG-046 */
  overlap: 'Ya existe una vigencia que se superpone para esta combinación.',
  /** MSG-072 */
  combinationMismatch:
    'Los elementos seleccionados no pertenecen a la misma estructura. Revisa la selección.',
  /** MSG-073 */
  startRequired: 'Ingresa la Fecha Inicio del alcance.',
  /** MSG-074 */
  saveUncertain:
    'No se pudo confirmar el guardado del alcance. Se conservarán los datos para verificar su resultado.',

  // Textos propios (no están en el catálogo)
  /** Propio: falla al buscar Usuarios. */
  usersFailed: 'No se pudo consultar los Usuarios de Seguridad NOVA.',
  /** Propio: falla al cargar el catálogo de Negocios, Sedes y Tipos. */
  catalogFailed: 'No se pudo cargar el catálogo de Negocios y Sedes.',
  /** Propio: falla al cargar las asignaciones del Usuario. */
  assignmentsFailed: 'No se pudieron cargar las asignaciones del Usuario.',
  /** Propio: la búsqueda no encontró Usuarios. */
  noUsers: 'No hay Usuarios que coincidan con la búsqueda.',
  /** Propio: el Usuario no tiene asignaciones. */
  noAssignments: 'Este Usuario no tiene asignaciones de alcance.',
  /** Propio: aún no se eligió Usuario. */
  selectUser: 'Selecciona un Usuario para configurar su alcance.',
  /** Propio: motivo del cierre o corrección. */
  reasonRequired: 'Ingresa el motivo del cambio de vigencia.',
  /** Propio: la asignación ya no existe. */
  assignmentMissing: 'La asignación seleccionada ya no está disponible. Actualiza la consulta.',
  /** Propio: guardar sin cambios pendientes. */
  nothingToSave: 'No hay cambios para guardar.',
  /** Propio: el guardado fue rechazado; cada asignación indica su motivo. */
  saveRejected: 'No se guardó el alcance. Corrige las asignaciones señaladas.',
  /** Propio: descarte realizado. */
  discarded: 'Cambios descartados. Se recuperó el alcance guardado.',
  /** Propio: el Administrador tiene acceso integral. */
  adminNote:
    'Este Usuario es Administrador de APUNTASA: tiene acceso integral y no requiere asignaciones. Se aplican solo si pierde ese rol.',
  /** Propio: ya hay una fila igual en la edición. */
  duplicateRow: 'Esta combinación ya está en la lista con la misma vigencia.',
} as const;
