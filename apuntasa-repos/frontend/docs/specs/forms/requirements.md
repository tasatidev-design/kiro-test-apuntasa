# Gestión de Formularios: requisitos (parte 1: inventario, consulta y estado)

Origen: CU-BC02-01 (FP-01, FA-01, FA-04, FA-05); RN-038, RN-045, RN-047, RN-050, RN-051; matriz 5.0.1; spec ui 9.9 y 9.10; demo HTML36 (vista `formularios`).
La parte 2 (editor de alta y edición: constructor de Preguntas, rangos, unidades, opciones y configuración por Sede) está pendiente. Hasta entonces `/formularios/nuevo` y `/formularios/:id/editar` muestran un marcador.

| ID     | Requisito                                                                                                                                                                                        | CA                        | Verificación                                    |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- | ----------------------------------------------- |
| FM-001 | Solo el Administrador accede (FORMULARIOS_CONSULTAR). Otros roles no ven la opción de menú y la ruta redirige a `/sin-acceso` (MSG-003).                                                         | 5.0.1                     | `shell.component.spec.ts`, `permission.guard`   |
| FM-002 | Al abrir se muestra el inventario completo, sin pulsar Buscar.                                                                                                                                   | FP-01 paso 1              | facade y page spec                              |
| FM-003 | Filtros: Nombre, Negocio, Sede, Categoría de Proceso, Proceso, Equipo, Tipo de Formulario, Estado y Actualizado por. Las listas solo ofrecen combinaciones válidas.                              | FP-01                     | `form-filter.rules.spec.ts`, page spec          |
| FM-004 | Ante un conflicto entre filtros prevalece el último cambiado. Dos Equipos con el mismo nombre se distinguen con su Proceso.                                                                      | FP-01                     | `form-filter.rules.spec.ts`                     |
| FM-005 | Editar un filtro no consulta: marca los resultados como desactualizados. Buscar vuelve a la página 1 y fija el criterio vigente. Enter en un campo de texto busca.                               | FP-01                     | facade y page spec                              |
| FM-006 | Tabla: #, Nombre, Negocio, Sedes, Categoría, Proceso, Equipo, Tipo, Actualizado por, Fecha actualización, Estado y Acciones. Un Formulario muestra todas sus Sedes.                              | 9.9, RN-006               | page spec                                       |
| FM-007 | Paginación en el servidor: 10, 25, 50 o 100 por página (25 por defecto). Paginar usa el criterio vigente, no los filtros en edición.                                                             | RNF-011                   | facade y adaptador spec                         |
| FM-008 | Sin coincidencias: MSG-016. Una falla de consulta es un error con «Reintentar» y nunca se presenta como «sin coincidencias».                                                                     | CA-BC02-01-027, 8.4.2     | facade y page spec                              |
| FM-009 | «Ver» abre la definición en solo lectura (datos, Sedes, Preguntas con tipo, obligatoriedad, unidad, formato, rango de Valor, Especificación, opciones y por Sede).                               | CA-BC02-01-003            | page spec de detalle                            |
| FM-010 | Un Formulario con Resultados registrados avisa que solo admite correcciones cosméticas, de orden y de disponibilidad.                                                                            | FA-01.3                   | page spec de detalle                            |
| FM-011 | Inactivar pide confirmación, conserva definición e histórico y avisa al terminar.                                                                                                                | FA-04                     | facade y page spec                              |
| FM-012 | Reactivar valida en orden: estructura (RN-045, MSG-080), superposición por Sede con otro ACTIVO del mismo Equipo y Tipo (RN-038, MSG-015) y nombre duplicado (MSG-005).                          | FA-04, CA-BC02-01-043     | `form-activation.rules.spec.ts`, adaptador spec |
| FM-013 | Un rechazo de reactivación muestra el literal del catálogo y, en superposición, qué Formulario ya está activo y en qué Sedes. No refresca ni cambia datos.                                       | MSG-015                   | facade y page spec                              |
| FM-014 | Una sola acción de estado a la vez; el botón queda deshabilitado mientras hay una en curso.                                                                                                      | 8.4.2                     | facade spec                                     |
| FM-015 | «Exportar Formularios» (FORMULARIOS_EXPORTAR): XLSX con todos los Formularios del criterio vigente, no la página, y hoja «Contexto». Deshabilitado sin resultados o con filtros desactualizados. | FA-05, CA-BC02-01-026/027 | adaptador, workbook y facade spec               |
| FM-016 | Responsive: bajo 900 px los filtros pasan a un panel inferior y el inventario a una tarjeta por Formulario con Ver, Editar y Inactivar/Reactivar.                                                | demo, RNF-001             | page spec, verificación visual 390 px           |
| FM-017 | Permiso y alcance revalidados en el servidor en cada llamada; cada cambio de estado se audita (BC05).                                                                                            | RS-003, BC05              | Pendiente (backend)                             |

## Diferencias deliberadas con el demo HTML36

| Demo                                                              | Esta implementación                                                           | Motivo                  |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------- |
| El inventario aparece vacío hasta pulsar Buscar                   | Se carga al abrir                                                             | FP-01 paso 1            |
| Bloque «Buscar formulario por nombre» duplicado sobre los filtros | Se omite: el filtro Nombre ya cubre la búsqueda                               | Duplicidad              |
| Sin filtro de Estado                                              | Filtro Estado (Todos, Activo, Inactivo)                                       | FP-01                   |
| «Planta» filtra por una sola Sede y bloquea la cadena             | «Sede»; filtros dependientes en cualquier orden con el último cambio ganando  | 8.4.2, RN-006           |
| Columna «Planta» con una sola Sede                                | «Sedes» con todas las Sedes donde aplica el Formulario                        | RN-006                  |
| Inactivar y Reactivar sin reglas                                  | Confirmación al inactivar; reactivar valida RN-045, RN-038 y nombre duplicado | FA-04, RN-038, RN-045   |
| Paginación recortando el arreglo en el cliente                    | Paginación en el servidor                                                     | RNF-011                 |
| Exportar descarga HTML guardado como Excel                        | XLSX real con hoja Contexto                                                   | FA-05                   |
| Cambios guardados en `localStorage`                               | Estado en memoria del adaptador mock                                          | Sin backend             |
| Botón «Probar mensajes» y banner de demostración                  | No incluidos                                                                  | Elementos del prototipo |

## Textos propios (no existen en el catálogo MSG-*)

Deben validarse con el equipo funcional: el mensaje de confirmación al inactivar, «Formulario «X» inactivado/reactivado.», «Archivo de formularios disponible.», las fallas de consulta, exportación, cambio de estado y carga de definición, «No se encontró el Formulario solicitado.», el aviso de Resultados registrados, «Los filtros cambiaron. Presiona Buscar para actualizar los resultados.» y el texto del marcador del editor.
