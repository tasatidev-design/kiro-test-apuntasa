# Gráficos de Control: requisitos

Origen: CU-CD-07, CU-BC03-04, RN-GRF-001..006, RN-DEC-003/004, RN-029, RN-044, RN-052; spec ui 9.2 y 9.3; demo HTML36 (vista `graficos`).
Los identificadores `CA-CD-07-xxx` son los criterios de aceptación del documento funcional.

| ID     | Requisito                                                                                                                                  | CA                       | Verificación                       |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ---------------------------------- |
| CG-001 | Filtros de selección única: Negocio, Sede, Categoría, Proceso, Equipo, Tipo de Formulario, Fecha Desde y Fecha Hasta.                      | CU-BC03-04 FP-01         | `chart-filters`, page spec         |
| CG-002 | Negocio determina Sedes y Categorías; Categoría determina Procesos; Proceso determina Equipos. La Sede no es padre de la Categoría.        | spec ui 9.1              | `filter-cascade.rules.spec.ts`     |
| CG-003 | Cambiar un filtro no consulta. Solo "Generar gráficos" consulta; "Limpiar filtros" restaura valores iniciales sin consultar.               | CA-CD-07-004             | `control-charts.facade.spec.ts`    |
| CG-004 | Una gráfica por Pregunta numérica; cada serie se calcula solo con sus valores.                                                             | CA-CD-07-020, RN-029     | `chart-model.rules.spec.ts`        |
| CG-005 | Promedio y desviación muestral (n-1, equivalente a AVERAGE/STDEVA).                                                                        | CA-CD-07-001             | `control-stats.rules.spec.ts`      |
| CG-006 | Segmentos superiores μ+s, μ+2s, μ+3s e inferiores μ−s, μ−2s, μ−3s.                                                                         | CA-CD-07-005/006         | `control-stats.rules.spec.ts`      |
| CG-007 | CV = s/μ×100 sin redondeos intermedios; con μ = 0 no se muestra cifra y se avisa MSG-038.                                                  | CA-CD-07-007/008         | `control-stats.rules.spec.ts`      |
| CG-008 | Sin observaciones: estado sin datos MSG-036, sin ceros ni límites.                                                                         | CA-CD-07-002             | page spec, `plot-geometry.spec.ts` |
| CG-009 | Una observación: valor y promedio sin desviación ni segmentos; MSG-037.                                                                    | CA-CD-07-003             | page spec                          |
| CG-010 | Valores e indicadores se presentan con un decimal; no se generan puntos para horas sin registro.                                           | CA-CD-07-009/010         | `plot-geometry.spec.ts`            |
| CG-011 | Sin diagnósticos automáticos: no hay estados "Normal/Alerta/Fuera de control" ni color por punto.                                          | CA-CD-07-011, RN-GRF-006 | page spec                          |
| CG-012 | Máximo 1 000 puntos visibles; si hay más se muestrea e indica cuántos se omitieron. Los indicadores usan la serie completa.                | CA-CD-07-011             | `control-stats.rules.spec.ts`      |
| CG-013 | Período invertido: no consulta, MSG-033 con `role="alert"`, filtros conservados.                                                           | CA-CD-07-014             | facade y page spec                 |
| CG-014 | Error de consulta: MSG-039, filtros conservados, sin datos simulados, con "Reintentar".                                                    | CA-CD-07-015             | facade y page spec                 |
| CG-015 | "Ver detalle" muestra solo los registros de origen de esa Pregunta (Fecha, Hora, Valor), paginados (5/10/25/50/Todos) y los 5 indicadores. | CA-CD-07-017             | page spec                          |
| CG-016 | Error al cargar el detalle: MSG-060 con reintento, sin perder las gráficas.                                                                | CA-CD-07-016             | facade y page spec                 |
| CG-017 | Responsive: en menos de 900 px los filtros pasan a un panel inferior abierto desde "Filtros".                                              | demo                     | page spec                          |
| CG-018 | Mensajes MSG-003/020/031 (permiso, alcance): pendientes hasta contar con Seguridad NOVA y alcance de usuario (BC04).                       | CA-CD-07-012/013/018     | Pendiente                          |
| CG-019 | Orígenes: una Sede retirada no se ofrece en los filtros (RN-044); el Formulario inactivo conserva sus registros históricos (RN-028).       | CA-CD-07-019/022         | Pendiente (backend)                |

## Diferencias deliberadas con el demo HTML36

| Demo                                                          | Esta implementación                            | Motivo                                           |
| ------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------ |
| Insignia "Normal / Alerta / Fuera de control" y punto en rojo | Eliminada; todos los puntos con el mismo color | RN-GRF-006, CA-CD-07-011                         |
| 2 a 4 decimales en indicadores                                | 1 decimal                                      | RN-DEC-003/004, CA-CD-07-010                     |
| Consulta automática al cambiar cada filtro                    | Solo con "Generar gráficos"                    | CU-BC03-04 FP-01 paso 2 y 3, FA-03               |
| Categoría dependiente de la Sede                              | Categoría dependiente del Negocio              | spec ui 9.1; `ms_categorias_proceso`             |
| `<canvas>`                                                    | SVG                                            | Accesibilidad (tooltip y `role="img"`) y pruebas |
| Banner "DEMO" y catálogo de mensajes flotante                 | No incluidos                                   | Elementos del prototipo                          |
