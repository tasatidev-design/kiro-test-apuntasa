---
titulo: "7.4 Matriz de trazabilidad"
tipo: reglas
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 265-272
---
# 7.4 Matriz de trazabilidad

## 7.4. Matriz de Trazabilidad

Cada fila relaciona una regla con los BC que la administran o aplican, las entidades que participan y los objetivos funcionales existentes. Las entidades consultadas no se consideran modificadas por el solo hecho de figurar en esta matriz. Las responsabilidades y operaciones concretas se conservan en los Capítulos 4 y 5. 

|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-001|BC01|ms_negocios, ms_sedes,<br>config_negocios_sedes,<br>ms_categorias_proceso, ms_procesos,<br>ms_equipos|CU-BC01-01 — Gestionar Negocios; CU-BC01-04 — Gestionar Categorías de<br>Proceso; CU-BC01-05 — Gestionar Procesos; CU-BC01-06 — Gestionar<br>Equipos|
|RN-002|BC01|ms_negocios, ms_sedes,<br>config_negocios_sedes,<br>ms_categorias_proceso|CU-BC01-08 — Consultar Catálogo Consolidado; CU-BC02-01 — Gestionar<br>Formularios|
|RN-003|BC01,<br>BC02|cat_tipos_formulario|CU-BC01-08 — Consultar Catálogo Consolidado; CU-BC02-01 — Gestionar<br>Formularios|
|RN-004|BC01,<br>BC02|cat_tipos_formulario|CU-BC01-08 — Consultar Catálogo Consolidado; CU-BC02-01 — Gestionar<br>Formularios|
|RN-005|BC02|ms_formularios, ms_equipos,<br>cat_tipos_formulario|CU-BC02-01 — Gestionar Formularios|
|RN-006|BC02|config_formularios_sedes,<br>config_negocios_sedes|CU-BC02-01 — Gestionar Formularios|
|RN-007|BC02|config_preguntas_numericas,<br>config_preguntas_sedes|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados|
|RN-008|BC02|config_preguntas_numericas,<br>config_preguntas_sedes,<br>cat_unidades_medida|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados|
|RN-009|BC02|config_preguntas_sedes, ms_preguntas|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados|

<!-- pdf p.266 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-010|BC03|h_inspecciones, h_respuestas,<br>config_formularios_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados; CU-CD-05 —<br>Sincronizar Resultados Offline; CU-BC06-02 — Gestionar guardado local y<br>acciones por sincronizar|
|RN-011|BC03|h_inspecciones|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-012|BC03|ms_formularios, ms_preguntas,<br>config_formularios_sedes|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-013|BC03|h_inspecciones, h_respuestas|CU-BC03-01 — Gestionar Registro de Resultados; CU-BC03-02 — Consultar<br>Resumen del Día|
|RN-014|BC03|h_inspecciones, h_respuestas|CU-BC03-01 — Gestionar Registro de Resultados; CU-BC03-02 — Consultar<br>Resumen del Día|
|RN-015|BC03|h_inspecciones, h_respuestas,<br>config_formularios_sedes|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-016|BC03|h_inspecciones, h_respuestas|CU-BC03-02 — Consultar Resumen del Día|
|RN-017|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-018|BC04|config_usuarios_alcances,<br>config_negocios_sedes, cat_tipos_formulario|CU-BC04-01 — Gestionar Alcance de Datos|
|RN-019|BC01,<br>BC04|cat_tipos_formulario,<br>config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos; CU-BC01-08 — Consultar<br>Catálogo Consolidado|
|RN-020|BC04|config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados; CU-CD-06 — Consultar Resultados y<br>Reportes; CU-BC03-03 — Consultar y exportar Resultados; CU-CD-07 —<br>Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos de Control y<br>su detalle; CU-CD-05 — Sincronizar Resultados Offline; CU-BC06-02 —<br>Gestionar guardado local y acciones por sincronizar|
|RN-021|BC04|config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos|
|RN-022|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|

<!-- pdf p.267 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-023|BC03|h_respuestas, ms_preguntas|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|
|RN-024|BC03|h_respuestas, ms_preguntas|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|
|RN-025|BC02,<br>BC03|ms_preguntas, cat_tipos_pregunta,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|
|RN-026|BC02,<br>BC03|config_preguntas_numericas,<br>config_preguntas_sedes, h_respuestas|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados|
|RN-027|BC02,<br>BC03|config_preguntas_numericas,<br>config_preguntas_sedes, h_respuestas|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados|
|RN-028|BC01,<br>BC02,<br>BC03|cat_estados, ms_formularios, ms_preguntas,<br>h_inspecciones, h_respuestas|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados; CU-CD-06 — Consultar Resultados y<br>Reportes; CU-BC03-03 — Consultar y exportar Resultados; CU-CD-07 —<br>Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos de Control y<br>su detalle|
|RN-029|BC03|h_inspecciones, h_respuestas|CU-CD-06 — Consultar Resultados y Reportes; CU-BC03-03 — Consultar y<br>exportar Resultados; CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04<br>— Explorar Gráficos de Control y su detalle|
|RN-030|BC03,<br>BC06|h_acciones_sincronizacion, h_inspecciones,<br>h_respuestas|CU-CD-05 — Sincronizar Resultados Offline; CU-BC06-02 — Gestionar<br>guardado local y acciones por sincronizar|
|RN-031|BC02|ms_formularios, ms_equipos|CU-BC02-01 — Gestionar Formularios|
|RN-032|BC01,<br>BC02|ms_formularios, ms_equipos, ms_procesos,<br>ms_categorias_proceso|CU-BC02-01 — Gestionar Formularios|
|RN-033|BC01|ms_equipos|CU-BC01-06 — Gestionar Equipos; CU-BC01-08 — Consultar Catálogo<br>Consolidado|
|RN-034|BC01|ms_equipos|CU-BC01-06 — Gestionar Equipos; CU-BC01-08 — Consultar Catálogo<br>Consolidado|

<!-- pdf p.268 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-035|BC02|ms_formularios|CU-BC02-01 — Gestionar Formularios; CU-BC03-01 — Gestionar Registro de<br>Resultados|
|RN-036|BC01,<br>BC02|cat_tipos_formulario, ms_formularios,<br>ms_equipos, ms_procesos|CU-BC02-01 — Gestionar Formularios; CU-BC01-08 — Consultar Catálogo<br>Consolidado|
|RN-037|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario|CU-BC03-01 — Gestionar Registro de Resultados|
|RN-038|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario, config_negocios_sedes|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados; CU-CD-05 — Sincronizar Resultados<br>Offline; CU-BC06-02 — Gestionar guardado local y acciones por sincronizar|
|RN-039|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados; CU-CD-05 — Sincronizar Resultados<br>Offline; CU-BC06-02 — Gestionar guardado local y acciones por sincronizar|
|RN-040|BC03|h_inspecciones, config_formularios_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados; CU-CD-05 —<br>Sincronizar Resultados Offline; CU-BC06-02 — Gestionar guardado local y<br>acciones por sincronizar|
|RN-DEC-<br>001|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|
|RN-DEC-<br>002|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|
|RN-DEC-<br>003|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos<br>de Control y su detalle|
|RN-DEC-<br>004|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|
|RN-GRF-<br>001|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos<br>de Control y su detalle|
|RN-GRF-<br>002|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos<br>de Control y su detalle|

<!-- pdf p.269 -->
|**Regla**|**BC**|**Entidades**|**Caso de Uso**|
|---|---|---|---|
|RN-GRF-<br>003|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos<br>de Control y su detalle|
|RN-GRF-<br>004|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos<br>de Control y su detalle|
|RN-GRF-<br>005|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos<br>de Control y su detalle|
|RN-GRF-<br>006|BC03|h_inspecciones, h_respuestas,<br>ms_preguntas, cat_tipos_pregunta|CU-CD-07 — Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos<br>de Control y su detalle|
|RN-VAL-<br>001|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|
|RN-VAL-<br>002|BC03|h_respuestas, config_preguntas_numericas,<br>config_preguntas_sedes|CU-CD-03 — Registrar una Inspección; CU-CD-04 — Modificar una Inspección<br>existente; CU-BC03-01 — Gestionar Registro de Resultados|
|RN-FOR-<br>001|BC02,<br>BC03|ms_formularios, config_formularios_sedes,<br>cat_tipos_formulario|CU-BC02-01 — Gestionar Formularios; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados|
|RN-DAT-<br>001|BC01|ms_negocios, ms_sedes,<br>config_negocios_sedes,<br>ms_categorias_proceso, ms_procesos,<br>ms_equipos, cat_tipos_formulario|CU-BC01-08 — Consultar Catálogo Consolidado; CU-BC02-01 — Gestionar<br>Formularios|
|RN-SEG-<br>001|BC04|config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados; CU-CD-06 — Consultar Resultados y<br>Reportes; CU-BC03-03 — Consultar y exportar Resultados; CU-CD-07 —<br>Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos de Control y<br>su detalle|
|RN-SEG-<br>002|BC04|config_usuarios_alcances|CU-BC04-01 — Gestionar Alcance de Datos; CU-CD-03 — Registrar una<br>Inspección; CU-CD-04 — Modificar una Inspección existente; CU-BC03-01 —<br>Gestionar Registro de Resultados; CU-CD-06 — Consultar Resultados y<br>Reportes; CU-BC03-03 — Consultar y exportar Resultados; CU-CD-07 —<br>Consultar Gráficos de Control; CU-BC03-04 — Explorar Gráficos de Control y<br>su detalle|

<!-- pdf p.270 -->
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

<!-- pdf p.271 -->
## 7.4.2. Condiciones complementarias y cobertura

|**Condición**|**Sección maestra**|**CU relacionados**|
|---|---|---|
|Fecha no futura y edición histórica|7.2.2; 7.3.3|CU-CD-03, CU-CD-04, CU-BC03-01|
|Código de variable y conservación de<br>definiciones|7.2.1; 7.2.2|CU-BC02-01|
|Confirmación de descarte|7.2.3|CU-BC03-01|
|Vigencias de alcance|7.2.1; 7.3.2|CU-BC04-01|
|Muestra insuficiente y coeficiente de variación|7.3.5|CU-CD-07; CU-BC03-04|
|Precisión de exportación y cobertura filtrada|7.3.5|CU-BC03-03; CU-BC02-01|
|Auditoría de cambios y autorización de consulta|7.2.2|CU-BC05-02; interacciones CU-CD-03 a CU-CD-05|
|Última modificación y estados locales<br>diferenciados|7.3.6|CU-CD-05; CU-BC06-02|

<!-- pdf p.272 -->
