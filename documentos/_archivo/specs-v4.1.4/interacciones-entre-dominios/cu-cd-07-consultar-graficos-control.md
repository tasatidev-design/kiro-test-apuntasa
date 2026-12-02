---
titulo: "CU-CD-07 — Consultar graficos control"
tipo: interaccion
cu: CU-CD-07
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 81-86
---
# CU-CD-07 — Consultar graficos control

## 4.2.5. CU-CD-07 — Consultar Gráficos de Control

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-07 — Consultar Gráficos de Control|
|2. Objetivo|Consultar una representación gráfica del control y relacionarla con sus<br>Resultados de origen, dentro del contexto autorizado.|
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
|5. Iniciador|Usuario con autorización funcional de Seguridad NOVA y alcance vigente<br>en APUNTASA.|
|6. Disparador|El Usuario accede a Gráficos de Control y solicita consultar gráficos de<br>control.|
|7. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|8. Entradas|Contexto, Tipo y Fecha Desde/Hasta de la vista. Variable o gráfico del cual<br>el Usuario solicita detalle.|

## 9. Secuencia de interacción

1. El Usuario accede a Gráficos de Control. Seguridad NOVA determina autorización de consulta y BC04 delimita los datos disponibles. 

2. BC01 proporciona el contexto operativo y BC02 identifica Formulario y Preguntas numéricas disponibles. El Usuario selecciona un único contexto y período. 

3. BC03 obtiene las observaciones de cada Pregunta numérica para esa Sede, Equipo y Formulario; no incorpora horas sin registro. 

4. BC03 calcula promedio, desviación muestral, segmentos y coeficiente de variación cuando corresponden al conjunto, conforme a CU-BC03-04.

<!-- pdf p.82 -->
5. El sistema presenta una gráfica por Pregunta con un decimal y conserva la distinción entre valores registrados y referencias calculadas. 

6. El Usuario solicita detalle. BC03 recupera los registros de origen y consume de BC01 y BC02 las descripciones del contexto y de la Pregunta. 

7. El sistema presenta el detalle autorizado y permite volver a las gráficas. La interpretación no produce actualizaciones ni diagnósticos automáticos. 

## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-029|Los Reportes y Gráficos derivan de Resultados y no son fuentes<br>independientes.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

Los Gráficos no son fuente independiente de Resultados. 

No mezclar varios Equipos o Sedes en el mismo conjunto. 

## 11. Respuesta del sistema

La respuesta identifica si el objetivo quedó confirmado, permanece como guardado local, carece de datos consultables o no pudo completarse. Las validaciones se comunican en la vista asociada y conservan el contexto para corrección; no se muestran confirmaciones de éxito por el mero intento. 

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

<!-- pdf p.83 -->
## FE-01 Autorización o alcance no vigente

Origen: paso 3 del flujo principal. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Operación no confirmada

Origen: paso 3 del flujo principal. Condición: No se obtiene confirmación de consultar la información gráfica. 

FE-02.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-02.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## FE-03 Operación no confirmada

Origen: paso 6 del flujo principal. Condición: No se obtiene confirmación de recuperar el detalle. 

FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-03.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 13. Postcondiciones

Exitosa: La información del criterio autorizado queda disponible para consulta o descarga cuando corresponda. Inspecciones, Respuestas, configuración y evidencia consultadas permanecen sin cambios por la lectura. 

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

<!-- pdf p.84 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|ms_categorias_proceso ·<br>BC01|Consultar|Interpretar Categoría.|
|ms_negocios · BC01|Consultar|Interpretar Negocio.|
|config_negocios_sedes ·<br>BC01|Consultar|Resolver el par territorial.|
|ms_sedes · BC01|Consultar|Interpretar Planta/Sede.|
|cat_tipos_formulario ·<br>BC01|Consultar|Identificar Tipo transversal.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Restringir contexto y datos representados.|
|cat_unidades_medida ·<br>BC01|Consultar|Interpretar los valores de la variable<br>numérica.|

## 15. Referencias cruzadas internas

CU relacionados: CU-BC03-04, CU-CD-06. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7. 

Diagrama de secuencia asociado: CU-CD-07.puml, carpeta Capitulo_4.

<!-- pdf p.85 -->

![Diagrama/mockup — pág. 85](../assets/p085.png)


<!-- pdf p.86 -->
Diagrama de Flujo: CU-CD-07 — Consultar Gráficos de Control
