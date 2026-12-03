# Descarga de Reportes: requisitos

Origen: CU-BC03-03, CU-CD-06; RN-029, RN-044, RN-052, RN-DEC-004; RNF-010 y RNF-011; 5.0.1 y 8.4.2; spec ui 9.8; demo HTML36 (vista `reportes`).
Los `CA-CD-06-nnn` son criterios de aceptación del documento funcional.

| ID     | Requisito                                                                                                                                                                           | CA                    | Verificación                                             |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | -------------------------------------------------------- |
| RP-001 | Filtros: Fecha Desde, Fecha Hasta, Negocio, Sede, Categoría, Proceso, Equipo y Tipo de Formulario (selección única, «Todos» por defecto).                                           | CU-BC03-03 FP-01      | page spec                                                |
| RP-002 | Las listas de filtros solo ofrecen combinaciones válidas del alcance; ante un conflicto prevalece el último filtro cambiado.                                                        | CA-CD-06-007, 020     | `context-filter.rules.spec.ts`                           |
| RP-003 | Período inicial: hoy y los 7 días previos. No hay consulta hasta pulsar Buscar.                                                                                                     | CU-BC03-03 FP-01      | facade y page spec                                       |
| RP-004 | Resultado paginado en el servidor con 11 columnas: Fecha, Hora, Negocio, Sede, Categoría, Proceso, Equipo, Tipo de Formulario, Pregunta, Valor y Unidad, más el total del criterio. | CA-CD-06-001          | `report.repository.mock.spec.ts`, page spec              |
| RP-005 | Tamaño de página 10, 25, 50 o 100 (25 por defecto); cambiar de página o de tamaño no altera el criterio de la última búsqueda.                                                      | CA-CD-06-013, RNF-011 | facade y paginación spec                                 |
| RP-006 | Sin coincidencias: MSG-032 y descarga deshabilitada. Un fallo (MSG-034) se distingue de «sin resultados» y conserva los filtros con «Reintentar».                                   | CA-CD-06-002/008      | facade y page spec                                       |
| RP-007 | Fecha Desde ≤ Fecha Hasta (MSG-033 bajo el campo) y rango máximo de 12 meses; ambas fechas son obligatorias. Sin consulta si no se cumple.                                          | CA-CD-06-006, 8.4.2   | `report-period.rules.spec.ts`                            |
| RP-008 | Selección fuera del alcance o de una cadena inexistente: MSG-020, sin consultar el conjunto incompatible.                                                                           | CA-CD-06-007          | mock y use case spec                                     |
| RP-009 | Limpiar filtros restablece criterios y resultados sin consultar ni tocar registros.                                                                                                 | CA-CD-06-003          | page spec                                                |
| RP-010 | Cambiar un filtro después de buscar invalida la descarga hasta una nueva búsqueda.                                                                                                  | 8.4.2, CA-CD-06-018   | facade y page spec                                       |
| RP-011 | «Actualizar registros» solo para Administrador y Editor (REPORTES_ACTUALIZAR); repite la consulta del criterio vigente. El Visualizador no lo ve.                                   | CA-CD-06-014/015      | facade y page spec                                       |
| RP-012 | «Descargar Excel» (REPORTES_EXPORTAR) deshabilitado sin búsqueda vigente con resultados; sin permiso o sin resultados no se genera archivo.                                         | CA-CD-06-004/005      | `report-use-cases.spec.ts`                               |
| RP-013 | El archivo es XLSX y contiene todas las coincidencias del criterio, no solo la página visible; MSG-035 al estar disponible.                                                         | CA-CD-06-010          | `report.repository.mock.spec.ts`                         |
| RP-014 | El XLSX conserva el orden de columnas, la Fecha/Hora operativa y la precisión registrada (números reales con su formato de decimales), con la Unidad efectiva.                      | CA-CD-06-011          | `report-workbook.spec.ts`, verificado con openpyxl       |
| RP-015 | Más de 1.048.575 filas se reparten en hojas sucesivas sin truncar.                                                                                                                  | CA-CD-06-012          | `export-sheets.rules.spec.ts`, `report-workbook.spec.ts` |
| RP-016 | El archivo incluye el contexto: filtros aplicados, fecha de generación, total de registros y hojas de datos.                                                                        | 8.4.2                 | `report-workbook.spec.ts`                                |
| RP-017 | Falla de preparación: MSG-059, sin archivo incompleto y con el criterio conservado. Una descarga en curso no se duplica.                                                            | CA-CD-06-009, 8.4.2   | facade y use case spec                                   |
| RP-018 | Sin alcance vigente y sin ser Administrador: MSG-031, sin filtros ni descarga.                                                                                                      | CA-CD-06-017          | facade y page spec                                       |
| RP-019 | Responsive: en menos de 900 px los filtros pasan a un panel inferior y los resultados a una tarjeta por Inspección (Pregunta/Valor).                                                | demo, RNF-001         | page spec, verificación visual 390 px                    |
| RP-020 | Reportes se deriva de Resultados (RN-029): solo valores vigentes (RN-052), Sedes retiradas fuera de los selectores (RN-044), histórico de Formularios inactivos incluido (RN-028).  | CA-CD-06-016/019/020  | Pendiente (backend)                                      |
| RP-021 | Permiso y alcance revalidados en el servidor, incluida la descarga directa; auditoría de descargas.                                                                                 | CA-CD-06-005, RS-003  | Pendiente (backend)                                      |

## Diferencias deliberadas con el demo HTML36

| Demo                                                              | Esta implementación                                               | Motivo                   |
| ----------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------ |
| El «Excel» es HTML guardado como `.xls`                           | XLSX real (OOXML) con `fflate`, cargado solo al descargar         | 8.4.2, RNF-010           |
| Exporta las filas ya cargadas en el navegador                     | Exporta todo el criterio vía el puerto (todas las coincidencias)  | CA-CD-06-010             |
| Pagina cortando el arreglo completo en el cliente                 | Paginación en el servidor: cada página trae solo sus filas        | 8.4.2, RNF-011           |
| Columnas «Atributo» y «Valor» con unidad pegada («28.4 %»)        | Columnas Pregunta, Valor y Unidad por separado                    | CU-BC03-03 paso 6        |
| Filtros que se cruzan sin límite y fechas fijas (`2026-09-01/08`) | Fechas relativas a hoy (America/Lima) y rango máximo de 12 meses  | 5.0.2, 8.4.2             |
| «Actualizar registros» visible para todos                         | Solo con REPORTES_ACTUALIZAR (no el Visualizador)                 | 5.0.1, CA-CD-06-014      |
| La tabla sigue visible tras cambiar filtros y se puede descargar  | La descarga se invalida hasta nueva búsqueda                      | 8.4.2                    |
| Errores solo como toast                                           | Errores de fecha bajo el campo y fallos como alerta con reintento | Fig. 9.17, accesibilidad |
| Banner «Reportes de demostración» y catálogo de mensajes flotante | No incluidos                                                      | Elementos del prototipo  |

## Textos propios (no existen en el catálogo MSG-*)

Deben validarse con el equipo funcional: «Selecciona Fecha Desde.», «Selecciona Fecha Hasta.», el aviso de rango mayor a 12 meses, «Configure los filtros y presione Buscar para visualizar resultados.» y «Los filtros cambiaron. Presiona Buscar para actualizar los resultados.».
