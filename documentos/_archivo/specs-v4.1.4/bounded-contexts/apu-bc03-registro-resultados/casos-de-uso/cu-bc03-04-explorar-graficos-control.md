---
titulo: "CU-BC03-04 — Explorar graficos control"
tipo: caso-de-uso
bc: APU-BC03
cu: CU-BC03-04
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 150-156
---
# CU-BC03-04 — Explorar graficos control

**5.3.4. CU-BC03-04 — Explorar Gráficos de Control y su detalle** 

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC03-04|
|2. Nombre|Explorar Gráficos de Control y su detalle|
|3. BC responsable|APU-BC03 — Registro Resultados|
|4. Objetivo|Explorar las variables numéricas del contexto consultado y los registros<br>que originan su representación, sin modificar valores ni configuración.|
|5. Actor principal|Administrador, Editor o Visualizador con alcance vigente para consultar<br>Gráficos.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC02 — Gestión Formularios; APU-BC04 — Alcance<br>Datos|
|7. Vista o proceso|Gráficos de Control / filtros / Generar gráficos / tarjetas / Ver detalle / tabla<br>de detalle.|
|8. Disparador|El Usuario accede a Gráficos de Control y solicita explorar gráficos de<br>control y su detalle.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Selección única de Negocio, Sede, Categoría, Proceso, Equipo y<br>Formulario o Tipo aplicable. Fecha Desde y Fecha Hasta. Pregunta<br>numérica de la gráfica cuyo detalle se desea consultar.|

## 12. Flujo principal

1. El Usuario abre Gráficos de Control. El sistema valida autorización y muestra exclusivamente filtros de selección única. 

2. El Usuario selecciona Negocio, Sede, Categoría, Proceso, Equipo, Formulario o Tipo aplicable y el período de consulta. El sistema restringe las opciones a su contexto y alcance. 

3. El sistema recupera las Preguntas numéricas y las observaciones registradas de la Sede, Equipo y Formulario seleccionados en el período.

<!-- pdf p.151 -->
4. Para cada Pregunta numérica, el sistema identifica su propio conjunto de valores. No mezcla Sedes, Equipos ni Preguntas en un mismo conjunto estadístico. 

5. Con dos o más observaciones válidas, el sistema calcula promedio con AVERAGE y desviación estándar muestral con STDEVA sobre el mismo conjunto. 

6. El sistema calcula segmentos A, B y C superiores como promedio más una, dos y tres desviaciones, e inferiores como promedio menos una, dos y tres desviaciones. 

7. Cuando existen desviación calculable y promedio distinto de cero, el sistema calcula el coeficiente de variación como desviación entre promedio por cien, conservando precisión interna sin redondeos intermedios innecesarios. 

8. El sistema muestra una gráfica por Pregunta numérica con los valores y referencias calculados, presentando los números con un decimal. No genera puntos para horas sin registro. 

9. El Usuario selecciona Ver detalle. El sistema presenta la Pregunta, contexto, período y registros de origen que sustentan la gráfica. 

10. El Usuario revisa las observaciones del detalle y lo cierra para volver a la gráfica. La interpretación de los indicadores corresponde al Usuario y no modifica las Respuestas. 

## 13. Subflujos

SF-01. Sin observaciones 

SF-02. Una observación 

SF-03. Cambiar criterio 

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

<!-- pdf p.152 -->
Resultado y retorno: Retorna al paso 3. 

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

FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-03.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## FE-04 Operación no confirmada

Origen: paso 9. Condición: No se obtiene confirmación de recuperar el detalle. 

FE-04.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-04.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

Los límites estadísticos no son los rangos bloqueantes de captura. 

No existen diagnósticos operativos automáticos por cruzar segmentos. 

El CV se calcula únicamente cuando la división y la desviación están definidas. 

Las marcas temporales repetidas del bosquejo no originan un proceso adicional. 

## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta|Comunicar ausencia de datos para el|Permitir ajustar el criterio o|
|completada sin<br>coincidencias|criterio y conservar las selecciones<br>aplicables.|volver a la vista anterior.|

<!-- pdf p.153 -->
|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Error o bloqueo — La<br>acción o los datos<br>solicitados ya no están<br>autorizados.|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al<br>alcance y comunica la restricción<br>funcional.|Finaliza la acción<br>intentada; permite<br>seleccionar un contexto<br>autorizado.|
|Error o bloqueo — La<br>combinación no<br>corresponde a<br>relaciones operativas o<br>alcance disponibles.|El sistema impide consultar un conjunto<br>ajeno al contexto y conserva filtros para<br>corregir.|Retorna al paso 2.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de consultar los<br>Gráficos.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de recuperar el detalle.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

## 18. Postcondiciones

Exitosa: La información del criterio autorizado queda disponible para consulta o descarga cuando corresponda. Inspecciones, Respuestas, configuración y evidencia consultadas permanecen sin cambios por la lectura. 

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
|ms_negocios · BC01|Consultar|Interpretar Negocio.|
|config_negocios_sedes ·<br>BC01|Consultar|Resolver el par territorial.|
|ms_sedes · BC01|Consultar|Interpretar Planta/Sede.|

<!-- pdf p.154 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|cat_tipos_formulario ·<br>BC01|Consultar|Identificar Tipo transversal.|
|cat_unidades_medida ·<br>BC01|Consultar|Presentar la Unidad de los valores<br>numéricos.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Limitar filtros y Resultados mostrados.|

## 20. Salidas

Conjunto consultado o estado sin datos correspondiente al criterio autorizado. 

Contexto, descripciones y valores de los registros recuperados; archivo filtrado cuando la función incluye exportación. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-029|Los Reportes y Gráficos derivan de Resultados y no son fuentes<br>independientes.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

## 22. Criterios de aceptación

CA-01. Dado cero registros, cuando se consulta la gráfica, entonces se muestra estado sin datos. 

CA-02. Dado un registro, cuando se consulta, entonces se presenta valor y promedio sin desviación ni segmentos. 

CA-03. Dado un conjunto de al menos dos valores, cuando se consulta, entonces promedio y STDEVA utilizan las mismas observaciones filtradas. 

CA-04. Dado otro período, cuando se consulta nuevamente, entonces se recalculan indicadores y segmentos. 

CA-05. Dado una hora sin registro, cuando se representa el período, entonces no se genera un punto sintético. 

CA-06. Dado un valor válido, cuando se presenta en gráfica, entonces se muestra con un decimal conservando la precisión registrada en reportes. 

## 23. Referencias cruzadas

CU relacionados: CU-CD-07. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC03-04.puml, carpeta Capitulo_5.

<!-- pdf p.155 -->

![Diagrama/mockup — pág. 155](../../../assets/p155.png)


<!-- pdf p.156 -->
Diagrama de Flujo: CU-BC03-04 — Explorar Gráficos de Control y su detalle
