---
titulo: "CU-BC03-03 — Consultar exportar resultados"
tipo: caso-de-uso
bc: APU-BC03
cu: CU-BC03-03
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 144-150
---
# CU-BC03-03 — Consultar exportar resultados

## 5.3.3. CU-BC03-03 — Consultar y exportar Resultados

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC03-03|
|2. Nombre|Consultar y exportar Resultados|
|3. BC responsable|APU-BC03 — Registro Resultados|
|4. Objetivo|Localizar y revisar Resultados mediante filtros, navegar el conjunto<br>encontrado y obtener Excel con esos datos autorizados.|
|5. Actor principal|Administrador, Editor o Visualizador para consultar y descargar; Actualizar<br>requiere autorización de Administrador o Editor.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC02 — Gestión Formularios; APU-BC04 — Alcance<br>Datos|
|7. Vista o proceso|Descarga de Reportes / filtros / Buscar / Actualizar registros / paginación /<br>Descargar Excel.|
|8. Disparador|El Usuario accede a Descarga de Reportes y solicita consultar y exportar<br>resultados.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Fecha Desde/Hasta, Negocio, Sede, Categoría, Proceso, Equipo y Tipo de<br>Formulario. Tamaño de página 10, 25, 50 o 100; página solicitada. Acción<br>Buscar, Actualizar registros, Limpiar filtros o Descargar Excel.|

## 12. Flujo principal

1. El Usuario abre Descarga de Reportes. El sistema comprueba autorización y presenta filtros disponibles dentro de su alcance. 

2. El Usuario informa Fecha Desde y Fecha Hasta y selecciona el contexto de Negocio, Sede, Categoría, Proceso, Equipo y Tipo o Formulario disponible. 

3. El sistema restringe las selecciones dependientes a relaciones válidas y comprueba la coherencia del período.

<!-- pdf p.145 -->
4. El Usuario selecciona Buscar. El sistema valida nuevamente autorización y alcance de consulta. 

5. BC03 recupera las Inspecciones y Respuestas del criterio; las descripciones operativas corresponden a sus entidades de contexto. 

6. El sistema muestra Fecha, Hora, Negocio, Sede, Categoría, Proceso, Equipo, Tipo/Formulario, Atributo y Valor, con el total consultado. 

7. El Usuario selecciona el tamaño de página entre 10, 25, 50 y 100 y navega por el resultado. La paginación no cambia el criterio ni los registros. 

8. El Usuario utiliza Actualizar cuando la acción está autorizada. El sistema vuelve a recuperar el resultado del criterio vigente; no lo confunde con modificar una Respuesta. 

9. El Usuario selecciona Descargar Excel. El sistema comprueba autorización y existencia de resultados para descargar. 

10. El sistema prepara el archivo sobre el conjunto filtrado autorizado, conservando la precisión registrada y la Fecha/Hora operacional. 

11. El sistema entrega la descarga y mantiene los filtros. La generación del reporte no modifica Inspecciones ni Respuestas. 

## 13. Subflujos

SF-01. Búsqueda sin coincidencias 

SF-02. Limpiar filtros 

SF-03. Descarga sin resultados 

## 14. Flujos alternos

## FA-01 Búsqueda sin coincidencias

Origen: paso 6. Condición: No se recuperan registros. 

FA-01.1. El sistema informa ausencia de Resultados para los filtros. 

FA-01.2. Mantiene los filtros y no entrega un archivo correspondiente a otro conjunto. 

Resultado y retorno: Retorna al paso 2 para ajustar criterio. 

## FA-02 Limpiar filtros

Origen: paso 2. Condición: El Usuario elige limpiar la consulta. 

FA-02.1. El sistema restablece las selecciones de búsqueda de la vista. 

FA-02.2. No borra registros operativos ni modifica su autorización. 

Resultado y retorno: Retorna al paso 2. 

## FA-03 Descarga sin resultados

Origen: paso 9. Condición: No existe búsqueda con registros disponibles para descargar. 

FA-03.1. El sistema informa que se necesita una consulta con resultados. 

FA-03.2. No genera un reporte de un contexto distinto.

<!-- pdf p.146 -->
Resultado y retorno: Retorna al paso 4. 

## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 4. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Período o contexto incompatible

Origen: paso 3. Condición: Fecha Desde supera Fecha Hasta o las selecciones no pertenecen a la misma cadena. 

FE-02.1. El sistema identifica el criterio inválido e impide ejecutar la consulta con esa combinación. 

FE-02.2. Retorna al filtro afectado. 

## FE-03 Operación no confirmada

Origen: paso 5. Condición: No se obtiene confirmación de consultar el reporte. 

FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-03.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## FE-04 Operación no confirmada

Origen: paso 10. Condición: No se obtiene confirmación de preparar la descarga. 

FE-04.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-04.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

No se utilizan filtros independientes Hora Inicio/Hora Fin. 

Excel conserva la precisión registrada, no el formato de un decimal de las gráficas. 

Actualizar la consulta no concede permiso de modificar Resultados. 

## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Error o bloqueo — La<br>acción o los datos|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al|Finaliza la acción<br>intentada; permite|

<!-- pdf p.147 -->
|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|solicitados ya no están<br>autorizados.|alcance y comunica la restricción<br>funcional.|seleccionar un contexto<br>autorizado.|
|Error o bloqueo —<br>Fecha Desde supera<br>Fecha Hasta o las<br>selecciones no<br>pertenecen a la misma<br>cadena.|El sistema identifica el criterio inválido e<br>impide ejecutar la consulta con esa<br>combinación.|Retorna al filtro afectado.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de consultar el reporte.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de preparar la<br>descarga.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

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
|cat_tipos_formulario ·<br>BC01|Consultar|Identificar Tipo transversal.|

<!-- pdf p.148 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Limitar lectura y archivo al conjunto<br>permitido.|

## 20. Salidas

Conjunto consultado o estado sin datos correspondiente al criterio autorizado. 

Contexto, descripciones y valores de los registros recuperados; archivo filtrado cuando la función incluye exportación. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-029|Los Reportes y Gráficos derivan de Resultados y no son fuentes<br>independientes.|
|RNF-010|La generación de Excel debe realizarse sobre los resultados filtrados según<br>alcance autorizado.|
|RNF-011|La paginación de Reportes debe evitar cargar innecesariamente todos los<br>resultados en una sola vista.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

## 22. Criterios de aceptación

CA-01. Dado resultados de varias páginas, cuando se descarga Excel, entonces el archivo respeta el conjunto filtrado y alcance, no solo la página visible. 

CA-02. Dado un valor registrado con dos decimales, cuando se exporta, entonces se conserva esa precisión. 

CA-03. Dado Fecha Desde mayor que Hasta, cuando se busca, entonces se solicita corregir sin ejecutar el criterio inválido. 

CA-04. Dado un Usuario sin permiso de Actualizar, cuando consulta reportes, entonces no se muestra esa acción. 

## 23. Referencias cruzadas

CU relacionados: CU-CD-06. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC03-03.puml, carpeta Capitulo_5.

<!-- pdf p.149 -->

![Diagrama/mockup — pág. 149](../../../assets/p149.png)


<!-- pdf p.150 -->
## Diagrama de Flujo: CU-BC03-03 — Consultar y exportar Resultados
