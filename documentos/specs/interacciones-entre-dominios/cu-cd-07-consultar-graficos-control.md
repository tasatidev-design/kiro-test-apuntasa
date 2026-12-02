---
titulo: "CU-CD-07 — Consultar graficos control"
tipo: interaccion
cu: CU-CD-07
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 88-96
---
# CU-CD-07 — Consultar graficos control

## 4.2.5. CU-CD-07 — Consultar Gráficos de Control

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-07 — Consultar Gráficos de Control|
|2. Objetivo|Consultar una representación gráfica del control y relacionarla con sus<br>Resultados de origen, dentro del contexto autorizado.|

<!-- pdf p.89 -->
|**Elemento**|**Definición**|
|---|---|
|3. BC participantes|Coordinador: APU-BC03 — Registro Resultados. Participantes: APU-BC01<br>— Estructura Operativa; APU-BC02 — Gestión Formularios; APU-BC04 —<br>Alcance Datos. Seguridad NOVA es dependencia externa.|

## 4. Responsabilidad de cada BC

|**Participante**|**Dato propio y consumo**|
|---|---|
|APU-BC03 — Registro<br>Resultados|Conserva Inspecciones y Respuestas; recupera valores por<br>Fecha/Hora y produce consultas, reportes e indicadores derivados.|
|APU-BC01 — Estructura<br>Operativa|Conserva la estructura operativa y sus relaciones; entrega<br>identidad, descripción y efectividad del contexto. No registra<br>Respuestas.|
|APU-BC02 — Gestión<br>Formularios|Conserva Formularios, Preguntas, opciones y aplicación por Sede;<br>entrega definición y parámetros para captura o consulta.|
|APU-BC04 — Alcance Datos|Conserva las asignaciones y vigencias de alcance por Usuario,<br>Negocio/Sede y Tipo. Delimita datos sin conceder capacidades.|
|Seguridad NOVA|Proporciona identidad y capacidad funcional. No administra<br>Formulario/Sede ni las vigencias de alcance APUNTASA.|

|**Elemento**|**Definición**|
|---|---|
|5. Iniciador|Administrador, Editor o Visualizador con GRAFICOS_CONSULTAR;<br>el Administrador accede integralmente y los demás consultan su<br>alcance vigente.|
|6. Disparador|El Usuario solicita consultar gráficos de control en Gráficos de Control.|
|7. Precondiciones|Usuario autenticado con GRAFICOS_CONSULTAR y acceso integral del<br>Administrador o alcance vigente de Negocio/Sede/Tipo. El conjunto<br>consultado se limita a la Sede habilitada y a los filtros de la vista; esta<br>consulta no modifica Resultados ni exporta archivos.|
|8. Entradas|Contexto, Tipo y Fecha Desde/Hasta de la vista. Variable o gráfico del cual<br>el Usuario solicita detalle.|

## 9. Secuencia de interacción — FP-01

1. El Usuario accede a Gráficos de Control. Seguridad NOVA determina autorización de consulta y BC04 delimita los datos disponibles. 

2. BC01 proporciona el contexto operativo y BC02 identifica Formulario y Preguntas numéricas disponibles. El Usuario selecciona un único contexto y período. 

3. BC03 obtiene las observaciones de cada Pregunta numérica para esa Sede, Equipo y Formulario; no incorpora horas sin registro. 

4. BC03 calcula promedio, desviación muestral, segmentos y coeficiente de variación cuando corresponden al conjunto, conforme a CU-BC03-04. 

5. El sistema presenta una gráfica por Pregunta con un decimal y conserva la distinción entre valores registrados y referencias calculadas. 

6. El Usuario solicita detalle. BC03 recupera los registros de origen y consume de BC01 y BC02 las descripciones del contexto y de la Pregunta. 

7. El sistema presenta el detalle autorizado y permite volver a las gráficas. La interpretación no produce actualizaciones ni diagnósticos automáticos.

<!-- pdf p.90 -->
## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-029|Los Reportes y Gráficos derivan de Resultados y no son fuentes<br>independientes.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|
|RN-044|Aplicar la definición íntegra de RN-044 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-052|Aplicación local de RN-052 definida en 7.1 y concretada en los criterios de<br>este CU.|

Los Gráficos no son fuente independiente de Resultados. 

No mezclar varios Equipos o Sedes en el mismo conjunto. 

## 11. Respuesta del sistema

La respuesta entrega el conjunto autorizado, un estado sin coincidencias o un error de consulta. Los filtros permanecen disponibles para corregir o reintentar. Una consulta no produce un Guardado local ni modifica Resultados. 

## 12. Escenarios alternos y excepciones

## FA-01 Sin registros

Origen: paso 3 del flujo principal. Condición: El conjunto no tiene observaciones. 

FA-01.1. El sistema muestra estado vacío sin inventar puntos o límites. 

Resultado y retorno: Finaliza esa representación. 

## FA-02 Un registro

Origen: paso 4 del flujo principal. Condición: Solo hay una observación. 

FA-02.1. El sistema presenta valor y promedio. 

FA-02.2. No calcula desviación ni segmentos estadísticos. 

Resultado y retorno: Continúa en el paso 5. 

## FA-03 Otro período

Origen: paso 2 del flujo principal. Condición: El Usuario modifica el intervalo. 

FA-03.1. BC03 recupera el nuevo conjunto y recalcula sus indicadores. 

Resultado y retorno: Retorna al paso 3. 

## FE-01 Autorización o alcance no vigente

Origen: paso 3 del flujo principal. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado.

<!-- pdf p.91 -->
## FE-02 Operación no confirmada

Origen: paso 3 del flujo principal. Condición: No se obtiene confirmación de consultar la información gráfica. 

FE-02.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consulta con los filtros conservados y no ejecuta una escritura operativa. 

FE-02.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## FE-03 Operación no confirmada

Origen: paso 6 del flujo principal. Condición: No se obtiene confirmación de recuperar el detalle. 

FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consultacon los filtros conservados y no ejecuta una escritura operativa. 

FE-03.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## 13. Postcondiciones

Exitosa: Se presentan Gráficos y detalle del conjunto autorizado con los cálculos y estados sin datos definidos en 7.3.5; los Resultados permanecen sin cambios. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos. 

## 14. Entidades involucradas

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_inspecciones · BC03|Consultar|Recuperar contexto y Fecha/Hora real del<br>registro.|
|h_respuestas · BC03|Consultar|Recuperar valores guardados sin<br>modificarlos.|
|ms_formularios · BC02|Consultar|Identificar definición y clasificación del<br>control.|
|config_formularios_sede<br>s · BC02|Consultar|Relacionar el control con su Negocio/Sede.|
|ms_preguntas · BC02|Consultar|Identificar la variable y su enunciado.|
|ms_equipos · BC01|Consultar|Identificar el Equipo y su cadena operativa.|
|ms_procesos · BC01|Consultar|Interpretar Proceso.|
|ms_categorias_proceso ·<br>BC01|Consultar|Interpretar Categoría.|
|cat_negocios · BC01|Consultar|Interpretar Negocio.|
|config_negocios_sedes ·<br>BC01|Consultar|Resolver el par territorial.|
|Sedes (referencia<br>externa) · BC01|Consultar|Interpretar Planta/Sede.|

<!-- pdf p.92 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|cat_tipos_formulario ·<br>BC01|Consultar|Identificar Tipo transversal.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Restringir contexto y datos representados.|
|cat_unidades_medida ·<br>BC01|Consultar|Interpretar los valores de la variable<br>numérica.|

## 15. Referencias cruzadas internas

CU relacionados: CU-BC03-04, CU-CD-06. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7. 

## 16. Criterios de aceptación

CA-CD-07-001 [CU-BC03-04/FP-01, RN-029, RN-GRF-001, RN-GRF-002]: Dado un Usuario con GRAFICOS_CONSULTAR y al menos dos observaciones numéricas de una Pregunta del mismo contexto y período, cuando genera el gráfico, entonces se calculan media y desviación muestral con el comportamiento AVERAGE y STDEVA sobre ese mismo conjunto. 

CA-CD-07-002 [CU-BC03-04/SF-01, CU-BC03-04/FA-01, RN-GRF-005, CU-CD-07/FA-01]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y cero observaciones en el contexto y período, cuando genera el gráfico, entonces se presenta el estado sin datos sin dibujar ceros ni límites. Mensaje MSG-036 en la vista de la operación: «No hay datos para el contexto y período seleccionados.». 

CA-CD-07-003 [CU-BC03-04/SF-02, CU-BC03-04/FA-02, CU-CD-07/FA-02]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y una sola observación, cuando genera el gráfico, entonces se presenta valor y promedio sin desviación ni segmentos. Mensaje MSG-037 en la vista de la operación: «No calculable: se requieren al menos dos observaciones.». 

CA-CD-07-004 [CU-BC03-04/SF-03, CU-BC03-04/FA-03, RN-GRF-001, CU-CD-07/FA-03]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y un gráfico calculado para un período, cuando selecciona otro período y Generar gráficos, entonces se recalculan sus indicadores exclusivamente con las observaciones del nuevo período. 

CA-CD-07-005 [RN-GRF-003]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y media μ y desviación muestral s calculadas con al menos dos observaciones, cuando se presentan los segmentos superiores, entonces A, B y C muestran respectivamente μ+s, μ+2s y μ+3s. 

CA-CD-07-006 [RN-GRF-004]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y media μ y desviación muestral s calculadas con al menos dos observaciones, cuando se presentan los segmentos inferiores, entonces A, B y C muestran respectivamente μ−s, μ−2s y μ−3s. 

CA-CD-07-007 [CU-BC03-04/FP-01]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y al menos dos observaciones con promedio μ distinto de cero, cuando se calcula el coeficiente de variación, entonces se presenta CV=s/μ×100 calculado sin redondeos intermedios.

<!-- pdf p.93 -->
CA-CD-07-008 [CU-BC03-04/FP-01]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y al menos dos observaciones con promedio cero, cuando se genera el gráfico, entonces no se presenta un CV numérico ficticio. Mensaje MSG-038 en la vista de la operación: «Coeficiente de variación no calculable: promedio igual a cero.». 

CA-CD-07-009 [RN-GRF-005]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y una Hora sin valor registrado, cuando se representa el período, entonces no se genera un punto sintético para esa Hora. 

CA-CD-07-010 [RN-DEC-003, RN-DEC-004]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y valores registrados e indicadores calculados, cuando se presentan en gráfico, entonces se muestran con un decimal sin cambiar el valor persistido ni redondear cálculos intermedios. 

CA-CD-07-011 [RN-GRF-006]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y un valor que cruza un segmento estadístico, cuando se consulta el gráfico, entonces se muestra el valor sin asignarle automáticamente un diagnóstico operativo. Un gráfico muestra como máximo 1 000 puntos visibles; si el período contiene más, se aplica muestreo e indica cuántos puntos se omitieron. 

CA-CD-07-012 [CU-BC03-04/FE-01, RN-020, RS-003, RN-SEG-001, RN-SEG-002, CU-CD07/FE-01]: Dado un Usuario sin GRAFICOS_CONSULTAR, cuando solicita gráficos incluso directamente al servidor, entonces se rechaza la consulta. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-CD-07-013 [CU-BC03-04/FE-02]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y una selección fuera de las relaciones operativas o del alcance, cuando solicita generar, entonces se impide consultar el conjunto incompatible. Mensaje MSG-020 en la vista de la operación: «La selección no está dentro de tu alcance vigente.». 

CA-CD-07-014 [CU-BC03-04/FE-02]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y Fecha Desde posterior a Fecha Hasta, cuando solicita generar, entonces no se ejecuta el período invertido. Mensaje MSG-033 en la vista de la operación: «Fecha Desde no puede ser posterior a Fecha Hasta.». 

CA-CD-07-015 [CU-BC03-04/FE-03, CU-CD-07/FE-02]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y una consulta gráfica que falla, cuando se recibe el error, entonces se conservan filtros sin presentar datos simulados. Mensaje MSG039 en la vista de la operación: «No se pudo completar la consulta de gráficos.». 

CA-CD-07-016 [CU-BC03-04/FE-04, CU-CD-07/FE-03]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y una recuperación del detalle que falla, cuando se recibe el error, entonces se conserva el gráfico sin presentar un detalle ajeno ni modificar Respuestas. Mensaje MSG-060 en la vista de la operación: «No se pudo cargar el detalle del gráfico. Intenta nuevamente.». 

CA-CD-07-017 [CU-BC03-04/FP-01, CU-CD-07/FP-01]: Dado un Usuario con GRAFICOS_CONSULTAR y acceso al contexto y una gráfica generada con registros autorizados, cuando selecciona Ver detalle, entonces se muestran únicamente los registros de origen de esa Pregunta, contexto y período sin modificar Resultados.

<!-- pdf p.94 -->
CA-CD-07-018 [5.0.1]: Dado un Usuario con permiso de vista pero sin asignaciones que no es Administrador, cuando abre Gráficos, entonces ingresa sin datos operativos. Mensaje MSG-031 en la vista de la operación: «No tienes un alcance de datos vigente asignado. Solicita su configuración al Administrador de APUNTASA». 

CA-CD-07-019 [RN-028]: Dado observaciones históricas de un Formulario actualmente INACTIVO dentro del alcance actual del Usuario, cuando se genera el gráfico para su período, entonces se incluyen esas observaciones registradas sin habilitar edición de la Inspección. 

CA-CD-07-020 [FP-01, RN-029]: Dado Usuario con GRAFICOS_CONSULTAR y un único contexto y período autorizados, cuando genera las gráficas, entonces BC03 presenta una serie por Pregunta numérica derivada de sus Resultados sin mezclar contextos. 

## Cobertura

CA-CD-07-021 [RN-052]: Dado un Usuario con GRAFICOS_CONSULTAR y alcance vigente y un conjunto con valores modificados, retirados y cero vigente, cuando genera Gráficos, entonces calcula solo con valores vigentes, excluye versiones y NULL y conserva cero dentro del conjunto numérico. 

CA-CD-07-022 [RN-044]: Dado un Usuario con GRAFICOS_CONSULTAR y alcance vigente y una Sede retirada del contexto de APUNTASA, cuando abre los filtros de Gráficos, entonces no ofrece esa Sede ni habilita sus registros históricos, sin borrar los Resultados. 

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-CD-07-020; CA-CD-07-017|
|FA-01 — Sin registros|CA-CD-07-002|
|FA-02 — Un registro|CA-CD-07-003|
|FA-03 — Otro período|CA-CD-07-004|
|FE-01 — Autorización o alcance no<br>vigente|CA-CD-07-012|
|FE-02 — Operación no confirmada|CA-CD-07-015|
|FE-03 — Operación no confirmada|CA-CD-07-016|
|5.0.1|CA-CD-07-018|
|CU-BC03-04/FA-01|CA-CD-07-002|
|CU-BC03-04/FA-02|CA-CD-07-003|
|CU-BC03-04/FA-03|CA-CD-07-004|
|CU-BC03-04/FE-01|CA-CD-07-012|
|CU-BC03-04/FE-02|CA-CD-07-013; CA-CD-07-014|
|CU-BC03-04/FE-03|CA-CD-07-015|
|CU-BC03-04/FE-04|CA-CD-07-016|
|CU-BC03-04/FP-01|CA-CD-07-001; CA-CD-07-007; CA-CD-07-008; CA-CD-07-017|
|CU-BC03-04/SF-01|CA-CD-07-002|
|CU-BC03-04/SF-02|CA-CD-07-003|
|CU-BC03-04/SF-03|CA-CD-07-004|
|CU-CD-07/FA-01|CA-CD-07-002|

<!-- pdf p.95 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|CU-CD-07/FA-02|CA-CD-07-003|
|CU-CD-07/FA-03|CA-CD-07-004|
|CU-CD-07/FE-01|CA-CD-07-012|
|CU-CD-07/FE-02|CA-CD-07-015|
|CU-CD-07/FE-03|CA-CD-07-016|
|CU-CD-07/FP-01|CA-CD-07-017|
|RN-020|CA-CD-07-012|
|RN-028|CA-CD-07-019|
|RN-029|CA-CD-07-001; CA-CD-07-020|
|RN-DEC-003|CA-CD-07-010|
|RN-DEC-004|CA-CD-07-010|
|RN-GRF-001|CA-CD-07-001; CA-CD-07-004|
|RN-GRF-002|CA-CD-07-001|
|RN-GRF-003|CA-CD-07-005|
|RN-GRF-004|CA-CD-07-006|
|RN-GRF-005|CA-CD-07-002; CA-CD-07-009|
|RN-GRF-006|CA-CD-07-011|
|RN-SEG-001|CA-CD-07-012|
|RN-SEG-002|CA-CD-07-012|
|RS-003|CA-CD-07-012|
|RN-052|CA-CD-07-021|
|RN-044|CA-CD-07-022|

Diagrama de Flujo: CU-CD-07 — Consultar Gráficos de Control 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Período|Conservar filtros para corrección.|
|Sin observaciones|No crear ceros ni límites.|
|Muestra única|Mostrar valor y promedio sin desviación ni segmentos.|
|Media cero|No presentar CV cero ficticio.|
|Error de consulta|Conservar filtros y no presentar datos simulados.|

<!-- pdf p.96 -->
