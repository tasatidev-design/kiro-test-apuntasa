---
titulo: "CU-BC03-04 — Explorar graficos control"
tipo: caso-de-uso
bc: APU-BC03
cu: CU-BC03-04
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 180-185
---
# CU-BC03-04 — Explorar graficos control

**5.3.4. CU-BC03-04 — Explorar Gráficos de Control y su detalle** 

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC03-04|
|2. Nombre|Explorar Gráficos de Control y su detalle|
|3. BC responsable|APU-BC03 — Registro Resultados|
|4. Objetivo|Explorar las variables numéricas del contexto consultado y los registros<br>que originan su representación, sin modificar valores ni configuración.|
|5. Actor principal|Administrador, Editor o Visualizador con GRAFICOS_CONSULTAR;<br>el Administrador accede integralmente y los demás consultan su<br>alcance vigente.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC02 — Gestión Formularios; APU-BC04 — Alcance<br>Datos|
|7. Vista o proceso|Gráficos de Control / filtros / Generar gráficos / tarjetas / Ver detalle / tabla<br>de detalle.|
|8. Disparador|El Usuario abre Gráficos de Control, aplica filtros y selecciona Generar<br>gráficos o Ver detalle.|
|9. Precondiciones|Usuario autenticado con GRAFICOS_CONSULTAR y acceso<br>integral del Administrador o alcance vigente de Negocio/Sede/Tipo.<br>El conjunto consultado se limita a la Sede habilitada y a los filtros de<br>la vista; esta consulta no modifica Resultados ni exporta archivos.|
|10. Autorizaciones y<br>alcance|Capacidades por acción: GRAFICOS_CONSULTAR. Se aplican los<br>roles de 5.0.1. En operaciones sobre Formularios y Resultados, el<br>Administrador tiene acceso integral y los demás Usuarios requieren<br>una combinación vigente de Negocio + Sede + Tipo. Las referencias<br>de auditoría y de Usuario no conceden acceso.|
|11. Entradas y datos<br>requeridos|Selección única de Negocio, Sede, Categoría, Proceso, Equipo y<br>Formulario o Tipo aplicable. Fecha Desde y Fecha Hasta. Pregunta<br>numérica de la gráfica cuyo detalle se desea consultar.|

## 12. Flujo principal — FP-01

1. El Usuario abre Gráficos de Control. El sistema valida autorización y muestra exclusivamente filtros de selección única. 

2. El Usuario selecciona Negocio, Sede, Categoría, Proceso, Equipo, Formulario o Tipo aplicable y el período de consulta. El sistema restringe las opciones a su contexto y alcance. 

3. El sistema recupera las Preguntas numéricas y las observaciones registradas de la Sede, Equipo y Formulario seleccionados en el período. 

4. Para cada Pregunta numérica, el sistema identifica su propio conjunto de valores. No mezcla Sedes, Equipos ni Preguntas en un mismo conjunto estadístico. 

5. Con dos o más observaciones válidas, el sistema calcula promedio con AVERAGE y desviación estándar muestral con STDEVA sobre el mismo conjunto. 

6. El sistema calcula segmentos A, B y C superiores como promedio más una, dos y tres desviaciones, e inferiores como promedio menos una, dos y tres desviaciones. 

7. Con dos o más observaciones y promedio distinto de cero, calcula CV = s/μ × 100 sin redondeos intermedios; si no se cumple esa condición muestra no calculable sin cifra ficticia.

<!-- pdf p.181 -->
8. El sistema muestra una gráfica por Pregunta numérica con los valores y referencias calculados, presentando los números con un decimal. No genera puntos para horas sin registro. 

9. El Usuario selecciona Ver detalle. El sistema presenta la Pregunta, contexto, período y registros de origen que sustentan la gráfica. 

10. El Usuario revisa las observaciones del detalle y lo cierra para volver a la gráfica. La interpretación de los indicadores corresponde al Usuario y no modifica las Respuestas. 

## 13. Subflujos

SF-01. Sin observaciones 

Se ejecuta FA-01 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

SF-02. Una observación 

Se ejecuta FA-02 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

SF-03. Cambiar criterio 

Se ejecuta FA-03 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

## 14. Flujos alternos

## FA-01 Sin observaciones

Origen: paso 4. Condición: La Pregunta no tiene valores registrados dentro del criterio. 

FA-01.1. El sistema muestra estado sin datos. 

FA-01.2. No dibuja puntos con cero ni genera segmentos ficticios. 

Resultado y retorno: Finaliza la representación de ese conjunto; permite cambiar filtros. 

## FA-02 Una observación

Origen: paso 5. Condición: Solo existe un registro para la Pregunta. 

FA-02.1. El sistema presenta el valor registrado y un promedio igual a ese valor. 

FA-02.2. No calcula desviación muestral ni segmentos A, B o C. 

Resultado y retorno: Continúa en el paso 8 con la representación disponible. 

## FA-03 Cambiar criterio

Origen: paso 2. Condición: El Usuario modifica el período o una selección. 

FA-03.1. El sistema recupera el nuevo conjunto autorizado. 

FA-03.2. Recalcula cada estadístico a partir de ese conjunto sin conservar límites de otro período. 

Resultado y retorno: Retorna al paso 3.

<!-- pdf p.182 -->
## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 3. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Selección incompatible

Origen: paso 2. Condición: La combinación no corresponde a relaciones operativas o alcance disponibles. 

FE-02.1. El sistema impide consultar un conjunto ajeno al contexto y conserva filtros para corregir. 

FE-02.2. Retorna al paso 2. 

## FE-03 Operación no confirmada

Origen: paso 3. Condición: No se obtiene confirmación de consultar los Gráficos. 

FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consulta con los filtros conservados y no ejecuta una escritura operativa. 

FE-03.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## FE-04 Operación no confirmada

Origen: paso 9. Condición: No se obtiene confirmación de recuperar el detalle. 

FE-04.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consulta con los filtros conservados y no ejecuta una escritura operativa. 

FE-04.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## 16. Reglas de validación

Los límites estadísticos no son los rangos bloqueantes de captura. 

No existen diagnósticos operativos automáticos por cruzar segmentos. 

El CV se calcula únicamente cuando la división y la desviación están definidas. 

Las marcas temporales repetidas del bosquejo no originan un proceso adicional. 

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-036|SF-01, FA-01, RN-GRF-005|
|MSG-037|SF-02, FA-02|
|MSG-038|FP-01|
|MSG-003|FE-01, RN-020, RS-003, RN-<br>SEG-001, RN-SEG-002|

<!-- pdf p.183 -->
|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-020|FE-02|
|MSG-033|FE-02|
|MSG-039|FE-03|
|MSG-031|5.0.1|

## 18. Postcondiciones

Exitosa: Se presentan las Gráficas y su detalle con GRAFICOS_CONSULTAR, filtros conservados y datos operativos sin cambios; no se genera una descarga. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos. 

## 19. Entidades involucradas y operaciones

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
|cat_tipos_formulario ·<br>BC01|Consultar|Identificar Tipo transversal.|
|cat_unidades_medida ·<br>BC01|Consultar|Presentar la Unidad de los valores<br>numéricos.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Limitar filtros y Resultados mostrados.|

## 20. Salidas

Conjunto consultado o estado sin datos correspondiente al criterio autorizado. 

Contexto, descripciones y valores de los registros recuperados; archivo filtrado cuando la función incluye exportación.

<!-- pdf p.184 -->
## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-029|Los Reportes y Gráficos derivan de Resultados y no son fuentes<br>independientes.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|
|RN-052|Aplicación local de RN-052 definida en 7.1 y concretada en los criterios de<br>este CU.|

## 22. Criterios de aceptación

Criterios compartidos definidos en el caso coordinador: CA-CD-07-001, CA-CD-07-002, CACD-07-003, CA-CD-07-004, CA-CD-07-005, CA-CD-07-006, CA-CD-07-007, CA-CD-07-008, CA-CD-07-009, CA-CD-07-010, CA-CD-07-011, CA-CD-07-012, CA-CD-07-013, CA-CD-07014, CA-CD-07-015, CA-CD-07-016, CA-CD-07-017, CA-CD-07-018, CA-CD-07-019. Se aplican a los flujos y reglas indicados en Cobertura; no se repite su definición en este caso de uso. 

## Cobertura

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-CD-07-001; CA-CD-07-007; CA-CD-07-008; CA-CD-07-017|
|SF-01 — Sin observaciones|CA-CD-07-002|
|SF-02 — Una observación|CA-CD-07-003|
|SF-03 — Cambiar criterio|CA-CD-07-004|
|FA-01 — Sin observaciones|CA-CD-07-002|
|FA-02 — Una observación|CA-CD-07-003|
|FA-03 — Cambiar criterio|CA-CD-07-004|
|FE-01 — Autorización o alcance no<br>vigente|CA-CD-07-012|
|FE-02 — Selección incompatible|CA-CD-07-013; CA-CD-07-014|
|FE-03 — Operación no confirmada|CA-CD-07-015|
|FE-04 — Operación no confirmada|CA-CD-07-016|
|5.0.1|CA-CD-07-018|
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

<!-- pdf p.185 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RN-SEG-001|CA-CD-07-012|
|RN-SEG-002|CA-CD-07-012|
|RS-003|CA-CD-07-012|
|RN-052|CA-CD-07-021|
|RN-044|CA-CD-07-022|

## 23. Referencias cruzadas

CU relacionados: CU-CD-07. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de Flujo: CU-BC03-04 — Explorar Gráficos de Control y su detalle 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Período|Conservar filtros para corrección.|
|Sin observaciones|No crear ceros ni límites.|
|Muestra única|Mostrar valor y promedio sin desviación ni segmentos.|
|Media cero|No presentar CV cero ficticio.|
|Error de consulta|Conservar filtros y no presentar datos simulados.|
