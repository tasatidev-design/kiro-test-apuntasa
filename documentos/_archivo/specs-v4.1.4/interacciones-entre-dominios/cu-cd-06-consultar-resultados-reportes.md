---
titulo: "CU-CD-06 — Consultar resultados reportes"
tipo: interaccion
cu: CU-CD-06
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 75-81
---
# CU-CD-06 — Consultar resultados reportes

## 4.2.4. CU-CD-06 — Consultar Resultados y Reportes

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-06 — Consultar Resultados y Reportes|
|2. Objetivo|Obtener y explotar Resultados de diferentes contextos con autorización<br>consistente, conservando el mismo conjunto de referencia entre consulta y<br>exportación.|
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
|6. Disparador|El Usuario accede a Descarga de Reportes y solicita consultar resultados y<br>reportes.|
|7. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|8. Entradas|Fecha Desde/Hasta, Negocio, Sede, Categoría, Proceso, Equipo y<br>Formulario/Tipo conforme a la vista. Usuario, intención de<br>consulta/exportación y criterio de página.|

<!-- pdf p.76 -->
## 9. Secuencia de interacción

1. El Usuario solicita consultar Resultados en Descarga de Reportes. Seguridad NOVA valida acceso y las acciones disponibles. 

2. BC04 delimita Negocios, Sedes y Tipos por alcance vigente. BC01 proporciona la cadena descriptiva y BC02 los Formularios y Preguntas del contexto. 

3. El Usuario informa el período y los filtros mediante CU-BC03-03. El sistema verifica relaciones y coherencia del criterio. 

4. BC03 consulta Inspecciones y Respuestas correspondientes al conjunto autorizado; consume las descripciones de BC01 y BC02 sin modificarlas. 

5. El sistema presenta el resultado, total y paginación mediante CU-BC03-03. Las lecturas no crean evidencia de modificación funcional. 

6. Si el Usuario solicita Excel, Seguridad NOVA valida la capacidad de descarga y BC04 conserva la delimitación de datos. 

7. El sistema entrega el conjunto filtrado con su precisión registrada, manteniendo el criterio y sin modificar Resultados. 

## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-029|Los Reportes y Gráficos derivan de Resultados y no son fuentes<br>independientes.|
|RNF-010|La generación de Excel debe realizarse sobre los resultados filtrados según<br>alcance autorizado.|
|RNF-011|La paginación de Reportes debe evitar cargar innecesariamente todos los<br>resultados en una sola vista.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

BC03 conserva Resultados; BC01 y BC02 aportan contexto. 

Reportes y Excel utilizan datos filtrados autorizados. 

## 11. Respuesta del sistema

La respuesta identifica si el objetivo quedó confirmado, permanece como guardado local, carece de datos consultables o no pudo completarse. Las validaciones se comunican en la vista asociada y conservan el contexto para corrección; no se muestran confirmaciones de éxito por el mero intento. 

## 12. Escenarios alternos y excepciones

## FA-01 Sin Resultados

Origen: paso 5 del flujo principal. Condición: La consulta no recupera coincidencias. 

FA-01.1. El sistema muestra ausencia de datos y conserva filtros.

<!-- pdf p.77 -->
FA-01.2. No entrega un archivo de otro conjunto. 

Resultado y retorno: Retorna al paso 3. 

## FA-02 Modificar filtros

Origen: paso 3 del flujo principal. Condición: El Usuario solicita otra consulta. 

FA-02.1. El sistema recalcula el conjunto permitido con el nuevo criterio. 

FA-02.2. Los datos de la consulta anterior no amplían el alcance de la siguiente. 

Resultado y retorno: Retorna al paso 4. 

## FE-01 Autorización o alcance no vigente

Origen: paso 6 del flujo principal. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Operación no confirmada

Origen: paso 4 del flujo principal. Condición: No se obtiene confirmación de consultar los Resultados. 

FE-02.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-02.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## FE-03 Operación no confirmada

Origen: paso 7 del flujo principal. Condición: No se obtiene confirmación de preparar el reporte. 

FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-03.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 13. Postcondiciones

Exitosa: La información del criterio autorizado queda disponible para consulta o descarga cuando corresponda. Inspecciones, Respuestas, configuración y evidencia consultadas permanecen sin cambios por la lectura. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos.

<!-- pdf p.78 -->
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
|ms_negocios · BC01|Consultar|Interpretar Negocio.|
|config_negocios_sedes ·<br>BC01|Consultar|Resolver el par territorial.|
|ms_sedes · BC01|Consultar|Interpretar Planta/Sede.|
|cat_tipos_formulario ·<br>BC01|Consultar|Identificar Tipo transversal.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Restringir consulta y Excel a los datos<br>autorizados.|

## 15. Referencias cruzadas internas

CU relacionados: CU-BC03-03. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7. 

Diagrama de secuencia asociado: CU-CD-06.puml, carpeta Capitulo_4.

<!-- pdf p.79 -->

![Diagrama/mockup — pág. 79](../assets/p079.png)


<!-- pdf p.80 -->
Diagrama de Flujo: CU-CD-06 — Consultar Resultados y Reportes
![Diagrama/mockup — pág. 80](../assets/p080.png)


<!-- pdf p.81 -->
