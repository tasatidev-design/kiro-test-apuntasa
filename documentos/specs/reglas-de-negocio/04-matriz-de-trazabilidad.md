---
titulo: "7.4 Matriz de trazabilidad"
tipo: reglas
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 294-307
---
# 7.4 Matriz de trazabilidad

## 7.4. Matriz de Trazabilidad

Cada fila relaciona una regla con los BC que la administran o aplican, las entidades que participan y los objetivos funcionales existentes. Las entidades consultadas no se consideran modificadas por el solo hecho de figurar en esta matriz. Las responsabilidades y operaciones concretas se conservan en los Capítulos 4 y 5.

<!-- pdf p.295 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-001|BC01|cat_negocios, Sedes (referencia externa),<br>config_negocios_sedes,<br>ms_categorias_proceso, ms_procesos,<br>ms_equipos|CU-BC01-01 — Gestionar Negocios; CU-BC01-04 — Gestionar<br>Categorías de Proceso; CU-BC01-05 — Gestionar Procesos; CU-<br>BC01-06 — Gestionar Equipos|
|RN-002|BC01|cat_negocios, Sedes (referencia externa),<br>config_negocios_sedes,<br>ms_categorias_proceso|CU-BC01-08 — Consultar Catálogo Consolidado; CU-BC02-01 —<br>Gestionar Formularios|
|RN-003|BC01,<br>BC02|cat_tipos_formulario|CU-BC01-08 — Consultar Catálogo Consolidado; CU-BC02-01 —<br>Gestionar Formularios|
|RN-004|BC01,<br>BC02|cat_tipos_formulario|CU-BC01-08 — Consultar Catálogo Consolidado; CU-BC02-01 —<br>Gestionar Formularios|
|RN-005|BC02|ms_formularios, ms_equipos,<br>cat_tipos_formulario|CU-BC02-01 — Gestionar Formularios|
|RN-006|BC02|config_formularios_sedes,<br>config_negocios_sedes|CU-BC02-01 — Gestionar Formularios|

<!-- pdf p.296 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-007|Valor es<br>obligatorio e<br>inclusivo<br>para<br>Preguntas<br>numéricas;<br>Especificaci<br>ón es<br>opcional<br>como par<br>completo<br>inclusivo<br>contenido<br>en Valor.<br>Mínimo ≤<br>máximo;<br>decimales<br>admite 0, 1<br>o 2.|config_preguntas_numericas,<br>config_preguntas_sedes|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados|

<!-- pdf p.297 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-008|La Unidad<br>es general<br>por<br>Pregunta y<br>común a<br>todas las<br>Sedes; no<br>admite<br>particularida<br>d. Solo se<br>modifica<br>antes de la<br>primera<br>Respuesta<br>en cualquier<br>Sede, con<br>auditoría y<br>sin<br>conversione<br>s<br>automáticas|config_preguntas_numericas,<br>config_preguntas_sedes,<br>cat_unidades_medida|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados|
|RN-009|.<br>BC02|config_preguntas_sedes, ms_preguntas|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados|
|RN-010|BC03|h_inspecciones, h_respuestas,<br>config_formularios_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados; CU-CD-05 — Sincronizar Resultados Offline; CU-<br>BC06-02 — Gestionar guardado local y acciones por sincronizar|
|RN-011|BC03|h_inspecciones|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-012|BC03|ms_formularios, ms_preguntas,<br>config_formularios_sedes|CU-BC03-01 — Gestionar Registro de Resultados|

<!-- pdf p.298 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-013|BC03|h_inspecciones, h_respuestas|CU-BC03-01 — Gestionar Registro de Resultados; CU-BC03-02 —<br>Consultar Resumen del Día|
|RN-014|BC03|h_inspecciones, h_respuestas|CU-BC03-01 — Gestionar Registro de Resultados; CU-BC03-02 —<br>Consultar Resumen del Día|
|RN-015|BC03|h_inspecciones, h_respuestas,<br>config_formularios_sedes|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-016|BC03|h_inspecciones, h_respuestas|CU-BC03-02 — Consultar Resumen del Día|
|RN-017|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-018|BC04|config_usuarios_alcances,<br>config_negocios_sedes, cat_tipos_formulario|CU-BC04-01 — Gestionar Alcance de Datos|
|RN-019|BC01,<br>BC04|cat_tipos_formulario,<br>config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos; CU-BC01-08 —<br>Consultar Catálogo Consolidado|
|RN-020|BC04|config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos; CU-CD-03 —<br>Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados; CU-<br>CD-06 — Consultar Resultados y Reportes; CU-BC03-03 —<br>Consultar y exportar Resultados; CU-CD-07 — Consultar Gráficos<br>de Control; CU-BC03-04 — Explorar Gráficos de Control y su<br>detalle; CU-CD-05 — Sincronizar Resultados Offline; CU-BC06-02<br>— Gestionar guardado local y acciones por sincronizar|
|RN-021|BC04|config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos|
|RN-022|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-023|BC03|h_respuestas, ms_preguntas|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|

<!-- pdf p.299 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-024|Aplicación<br>local de<br>RN-024:<br>ejecutar la<br>condición<br>de la Matriz<br>Consolidad<br>a de Reglas<br>y<br>comprobar<br>sus criterios<br>de<br>aceptación<br>en este CU.|h_respuestas, ms_preguntas|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-025|BC02,<br>BC03|ms_preguntas, cat_tipos_pregunta,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-026|BC02,<br>BC03|config_preguntas_numericas,<br>config_preguntas_sedes, h_respuestas|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados|

<!-- pdf p.300 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-027|Incumplir<br>Especificaci<br>ón efectiva<br>muestra<br>advertencia<br>y permite<br>guardar si<br>Valor y las<br>demás<br>validacione<br>s se<br>cumplen.<br>Incumplir<br>Valor<br>bloquea; si<br>se<br>incumplen<br>ambos se<br>muestran<br>ambos<br>mensajes.|config_preguntas_numericas,<br>config_preguntas_sedes, h_respuestas|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados|

<!-- pdf p.301 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-028|Aplicación<br>local de<br>RN-028:<br>ejecutar la<br>condición<br>de la Matriz<br>Consolidad<br>a de Reglas<br>y<br>comprobar<br>sus criterios<br>de<br>aceptación<br>en este CU.|cat_estados, ms_formularios, ms_preguntas,<br>h_inspecciones, h_respuestas|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados; CU-CD-06 —<br>Consultar Resultados y Reportes; CU-BC03-03 — Consultar y<br>exportar Resultados; CU-CD-07 — Consultar Gráficos de Control;<br>CU-BC03-04 — Explorar Gráficos de Control y su detalle|
|RN-029|BC03|h_inspecciones, h_respuestas|CU-CD-06 — Consultar Resultados y Reportes; CU-BC03-03 —<br>Consultar y exportar Resultados; CU-CD-07 — Consultar Gráficos<br>de Control; CU-BC03-04 — Explorar Gráficos de Control y su<br>detalle|
|RN-030|BC03,<br>BC06|h_acciones_sincronizacion, h_inspecciones,<br>h_respuestas|CU-CD-05 — Sincronizar Resultados Offline; CU-BC06-02 —<br>Gestionar guardado local y acciones por sincronizar|
|RN-031|BC02|ms_formularios, ms_equipos|CU-BC02-01 — Gestionar Formularios|
|RN-032|BC01,<br>BC02|ms_formularios, ms_equipos, ms_procesos,<br>ms_categorias_proceso|CU-BC02-01 — Gestionar Formularios|
|RN-033|BC01|ms_equipos|CU-BC01-06 — Gestionar Equipos; CU-BC01-08 — Consultar<br>Catálogo Consolidado|
|RN-034|BC01|ms_equipos|CU-BC01-06 — Gestionar Equipos; CU-BC01-08 — Consultar<br>Catálogo Consolidado|
|RN-035|BC02|ms_formularios|CU-BC02-01 — Gestionar Formularios; CU-BC03-01 — Gestionar<br>Registro de Resultados|
|RN-036|BC01,<br>BC02|cat_tipos_formulario, ms_formularios,<br>ms_equipos, ms_procesos|CU-BC02-01 — Gestionar Formularios; CU-BC01-08 — Consultar<br>Catálogo Consolidado|

<!-- pdf p.302 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-037|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-038|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario, config_negocios_sedes|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados; CU-CD-05 —<br>Sincronizar Resultados Offline; CU-BC06-02 — Gestionar<br>guardado local y acciones por sincronizar|
|RN-039|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados; CU-CD-05 —<br>Sincronizar Resultados Offline; CU-BC06-02 — Gestionar<br>guardado local y acciones por sincronizar|
|RN-040|BC03|h_inspecciones, config_formularios_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados; CU-CD-05 — Sincronizar Resultados Offline; CU-<br>BC06-02 — Gestionar guardado local y acciones por sincronizar|
|RN-DEC-001|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-DEC-002|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-DEC-003|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 —<br>Explorar Gráficos de Control y su detalle|
|RN-DEC-004|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-GRF-001|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 —<br>Explorar Gráficos de Control y su detalle|
|RN-GRF-002|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 —<br>Explorar Gráficos de Control y su detalle|

<!-- pdf p.303 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-GRF-003|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 —<br>Explorar Gráficos de Control y su detalle|
|RN-GRF-004|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 —<br>Explorar Gráficos de Control y su detalle|
|RN-GRF-005|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 —<br>Explorar Gráficos de Control y su detalle|
|RN-GRF-006|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 —<br>Explorar Gráficos de Control y su detalle|
|RN-VAL-001|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-VAL-002|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una<br>Inspección existente; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-FOR-001|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-<br>BC03-01 — Gestionar Registro de Resultados|
|RN-DAT-001|BC01|cat_negocios, Sedes (referencia externa),<br>config_negocios_sedes,<br>ms_categorias_proceso, ms_procesos,<br>ms_equipos, cat_tipos_formulario|CU-BC01-08 — Consultar Catálogo Consolidado; CU-BC02-01 —<br>Gestionar Formularios|
|RN-SEG-001|BC04|config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos; CU-CD-03 —<br>Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados; CU-<br>CD-06 — Consultar Resultados y Reportes; CU-BC03-03 —<br>Consultar y exportar Resultados; CU-CD-07 — Consultar Gráficos<br>de Control; CU-BC03-04 — Explorar Gráficos de Control y su<br>detalle|

<!-- pdf p.304 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-SEG-002|BC04|config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos; CU-CD-03 —<br>Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados; CU-<br>CD-06 — Consultar Resultados y Reportes; CU-BC03-03 —<br>Consultar y exportar Resultados; CU-CD-07 — Consultar Gráficos<br>de Control; CU-BC03-04 — Explorar Gráficos de Control y su<br>detalle|
|RN-041|BC03|h_inspecciones, h_respuestas|CU-CD-03, CU-CD-04, CU-BC03-01|
|RN-042|BC02,<br>BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-BC02-01, CU-CD-03, CU-CD-04|
|RN-043|BC01|cat_negocios|CU-BC01-01|
|RN-044|BC01,<br>BC03|config_negocios_sedes|CU-BC01-08, CU-CD-06, CU-CD-07|
|RN-045|BC02|ms_formularios, config_formularios_sedes,<br>ms_preguntas|CU-BC02-01|
|RN-046|BC03,<br>BC05|h_operaciones_auditoria,<br>h_eventos_auditoria|CU-BC05-02, CU-BC03-01|
|RN-047|BC01,<br>BC02|cat_negocios, ms_categorias_proceso,<br>ms_procesos, ms_equipos, ms_formularios|CU-BC01-04; CU-BC01-05; CU-BC01-06; CU-BC02-01|
|RN-048|BC06|h_acciones_sincronizacion, h_inspecciones|CU-CD-05, CU-BC06-02|
|RN-049|BC02|ms_preguntas, ms_formularios|CU-BC02-01|
|RN-050|BC01,<br>BC02|cat_negocios, ms_categorias_proceso,<br>ms_procesos, ms_equipos, ms_formularios|CU-BC01-01, CU-BC01-04, CU-BC01-05, CU-BC01-06, CU-BC02-<br>01|
|RN-051|BC02|ms_formularios, config_formularios_sedes,<br>config_negocios_sedes|CU-BC02-01|
|RN-052|BC03|h_inspecciones, h_respuestas,<br>h_eventos_auditoria|CU-CD-06, CU-BC03-03, CU-CD-07, CU-BC03-04|

RN-003 remite al dominio y los datos del catálogo inicial de Tipos de Formulario; RN-004 define su independencia estructural. No son dos operaciones de mantenimiento. RN-005 y RN-031 comparten la obligación de asociar el Formulario al Equipo; RN-005 conserva además la

<!-- pdf p.305 -->
relación con el Tipo. RN-SEG-002 y RS-003 comparten la exigencia de revalidación en servidor; RN-020 también conserva la separación entre capacidades y alcance. RN-VAL-002 exige el mensaje de validación general y RN-DEC-002 lo particulariza al exceso de decimales. RS-013 concreta la resolución de aplicabilidad que desarrollan RN-037, RN-038 y RN-039. Los identificadores se mantienen como referencias: la misma condición no origina dos operaciones ni dos pruebas idénticas; las condiciones adicionales conservan su propia cobertura. 

## 7.4.1. Correspondencia de reglas de sistema

|**Regla de**<br>**sistema**|**CU relacionados**|**Reglas del dominio vinculadas**|
|---|---|---|
|RS-001|CU-CD-03, CU-CD-04, CU-BC03-01|RN-010; RN-011|
|RS-002|CU-BC03-01|RN-011 a RN-015|
|RS-003|CU-CD-03, CU-CD-04, CU-BC03-01, CU-CD-06, CU-BC03-03, CU-CD-<br>07, CU-BC03-04, CU-CD-05, CU-BC06-02, CU-BC04-01|RN-020; RN-021|
|RS-004|CU-CD-03, CU-CD-04, CU-BC03-01, CU-CD-05, CU-BC06-02|RN-040|
|RS-005|CU-CD-03, CU-CD-04, CU-BC03-01, CU-CD-05, CU-BC06-02|RN-024; RN-025|
|RS-006|CU-CD-03, CU-CD-04, CU-BC03-01, CU-CD-05, CU-BC06-02|RN-025|
|RS-007|CU-BC02-01, CU-CD-03, CU-CD-04, CU-BC03-01|RN-006; RN-032|
|RS-008|CU-CD-03, CU-CD-04, CU-BC03-01, CU-CD-05, CU-BC06-02|RN-010; RN-016|
|RS-009|CU-BC03-01|RN-010; RN-016|
|RS-010|CU-BC04-01|RN-018|
|RS-011|CU-BC05-02|RN-028|
|RS-012|CU-CD-05, CU-BC06-02|RN-030|
|RS-013|CU-BC02-01, CU-CD-03, CU-CD-04, CU-BC03-01|RN-037 a RN-039|
|RS-014|CU-BC02-01|RN-032|
|RS-015|CU-CD-03, CU-CD-04, CU-BC03-01, CU-CD-05, CU-BC06-02|RN-040|
|RS-016|CU-BC02-01, CU-BC04-01|RN-004; RN-036|
|RS-017|CU-BC02-01, CU-CD-03, CU-CD-04, CU-BC03-01|RN-038; RN-039|

<!-- pdf p.306 -->
## 7.4.2. Condiciones complementarias y cobertura

|**Condición**|**Sección maestra**|**CU relacionados**|
|---|---|---|
|Día operativo de captura y consulta histórica|7.2.2; 7.3.3|CU-CD-03, CU-CD-04, CU-BC03-01|
|Código de variable y conservación de<br>definiciones|7.2.1; 7.2.2|CU-BC02-01|
|Confirmación de descarte|7.2.3|CU-BC03-01|
|Vigencias de alcance|7.2.1; 7.3.2|CU-BC04-01|
|Muestra insuficiente y coeficiente de variación|7.3.5|CU-CD-07; CU-BC03-04|
|Precisión de exportación y cobertura filtrada|7.3.5|CU-BC03-03; CU-BC02-01|
|Auditoría de cambios y autorización de consulta|7.2.2|CU-BC05-02; interacciones CU-CD-03 a CU-CD-05|
|Última modificación y estados locales<br>diferenciados|7.3.6|CU-CD-05; CU-BC06-02|

<!-- pdf p.307 -->
