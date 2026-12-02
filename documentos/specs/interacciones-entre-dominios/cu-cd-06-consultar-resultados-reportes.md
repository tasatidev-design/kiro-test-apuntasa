---
titulo: "CU-CD-06 — Consultar resultados reportes"
tipo: interaccion
cu: CU-CD-06
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 82-88
---
# CU-CD-06 — Consultar resultados reportes

|**4.2.4. CU-CD-06—**|**Consultar Resultados y Reportes**|
|---|---|
|**Elemento**|**Definición**|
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
|5. Iniciador|Administrador con acceso integral, o Editor/Visualizador con alcance<br>operativo vigente; cada acción exige su permiso efectivo de consulta<br>o exportación.|
|6. Disparador|El Usuario solicita consultar resultados y reportes en Descarga de<br>Reportes.|
|7. Precondiciones|Usuario autenticado con REPORTES_CONSULTAR para buscar,<br>REPORTES_ACTUALIZAR para Actualizar registros o<br>REPORTES_EXPORTAR para descargar Excel, y acceso integral del<br>Administrador o alcance operativo vigente. La Sede está habilitada en<br>APUNTASA; una consulta histórica no requiere que el Formulario siga<br>activo.|

<!-- pdf p.83 -->
|**Elemento**|**Definición**|
|---|---|
|8. Entradas|Fecha Desde/Hasta, Negocio, Sede, Categoría, Proceso, Equipo y<br>Formulario/Tipo conforme a la vista. Usuario, intención de<br>consulta/exportación y criterio de página.|

## 9. Secuencia de interacción — FP-01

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
|RN-044|Aplicar la definición íntegra de RN-044 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-052|Aplicación local de RN-052 definida en 7.1 y concretada en los criterios de<br>este CU.|

BC03 conserva Resultados; BC01 y BC02 aportan contexto. 

Reportes y Excel utilizan datos filtrados autorizados. 

## 11. Respuesta del sistema

La respuesta entrega el conjunto autorizado, un estado sin coincidencias o un error de consulta. Los filtros permanecen disponibles para corregir o reintentar. Una consulta no produce un Guardado local ni modifica Resultados.

<!-- pdf p.84 -->
## 12. Escenarios alternos y excepciones

## FA-01 Sin Resultados

Origen: paso 5 del flujo principal. Condición: La consulta no recupera coincidencias. 

FA-01.1. El sistema muestra ausencia de datos y conserva filtros. 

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

FE-02.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consulta con los filtros conservados y no ejecuta una escritura operativa. 

FE-02.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## FE-03 Operación no confirmada

Origen: paso 7 del flujo principal. Condición: No se obtiene confirmación de preparar el reporte. 

FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consulta con los filtros conservados y no ejecuta una escritura operativa. 

FE-03.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## 13. Postcondiciones

Exitosa: La información del criterio autorizado queda disponible para consulta o descarga cuando corresponda. Inspecciones, Respuestas, configuración y evidencia consultadas permanecen sin cambios por la lectura.

<!-- pdf p.85 -->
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
|cat_tipos_formulario ·<br>BC01|Consultar|Identificar Tipo transversal.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Restringir consulta y Excel a los datos<br>autorizados.|

## 15. Referencias cruzadas internas

CU relacionados: CU-BC03-03. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7. 

## 16. Criterios de aceptación

CA-CD-06-001 [CU-BC03-03/FP-01, RN-029, CU-CD-06/FP-01]: Dado un Usuario con REPORTES_CONSULTAR y datos autorizados que cumplen el período y filtros, cuando ejecuta Buscar, entonces se muestra el resultado paginado con total y columnas Fecha, Hora, Negocio, Sede, Categoría, Proceso, Equipo, Tipo de Formulario, Pregunta, Valor y Unidad sin modificar Resultados. 

CA-CD-06-002 [CU-BC03-03/SF-01, CU-BC03-03/FA-01, CU-CD-06/FA-01]: Dado un Usuario con REPORTES_CONSULTAR y acceso al contexto y un filtro sin coincidencias, cuando ejecuta Buscar, entonces se muestra el conjunto vacío y la descarga permanece deshabilitada. Mensaje MSG-032 en la vista de la operación: «No hay resultados para los filtros seleccionados.». 

CA-CD-06-003 [CU-BC03-03/SF-02, CU-BC03-03/FA-02]: Dado un Usuario con REPORTES_CONSULTAR y acceso al contexto y una consulta con filtros informados, cuando selecciona Limpiar filtros, entonces se retiran los criterios ingresados sin modificar Inspecciones ni Respuestas.

<!-- pdf p.86 -->
CA-CD-06-004 [CU-BC03-03/SF-03, CU-BC03-03/FA-03]: Dado un Usuario con REPORTES_EXPORTAR y acceso al contexto y ninguna búsqueda con filas disponibles, cuando intenta descargar, entonces no se genera un archivo vacío ni se habilita la descarga. Mensaje MSG-032 en la vista de la operación: «No hay resultados para los filtros seleccionados.». 

CA-CD-06-005 [CU-BC03-03/FE-01, RN-020, RS-003, RN-SEG-001, RN-SEG-002, CU-CD06/FE-01]: Dado un Usuario sin REPORTES_EXPORTAR, cuando intenta descargar incluso por solicitud directa, entonces el servidor rechaza la descarga. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-CD-06-006 [CU-BC03-03/FE-02]: Dado un Usuario con REPORTES_CONSULTAR y acceso al contexto y Fecha Desde posterior a Fecha Hasta, cuando solicita Buscar, entonces no se ejecuta el criterio invertido. Mensaje MSG-033 en la vista de la operación: «Fecha Desde no puede ser posterior a Fecha Hasta.». 

CA-CD-06-007 [CU-BC03-03/FE-02]: Dado un Usuario con REPORTES_CONSULTAR y acceso al contexto y una Sede ajena al Negocio seleccionado o una selección fuera de una combinación autorizada, cuando solicita Buscar, entonces se impide consultar esa combinación conservando los filtros. Mensaje MSG-020 en la vista de la operación: «La selección no está dentro de tu alcance vigente.». 

CA-CD-06-008 [CU-BC03-03/FE-03, CU-CD-06/FE-02]: Dado un Usuario con REPORTES_CONSULTAR y acceso al contexto y una consulta que no se completó, cuando se recibe el fallo, entonces se conservan los filtros para reintentar sin simular un conjunto vacío. Mensaje MSG-034 en la vista de la operación: «No se pudo completar la consulta.». 

CA-CD-06-009 [CU-BC03-03/FE-04, CU-CD-06/FE-03]: Dado un Usuario con REPORTES_EXPORTAR y acceso al contexto y una preparación de archivo sin confirmación de término, cuando se recibe el fallo, entonces no se entrega un archivo incompleto y se conserva el criterio para reintentar. Mensaje MSG-059 en la vista de la operación: «No se pudo preparar el archivo de resultados. Intenta nuevamente.». 

CA-CD-06-010 [CU-BC03-03/FP-01, RNF-010, CU-CD-06/FP-01]: Dado un Usuario con REPORTES_EXPORTAR y varias páginas de coincidencias, cuando descarga Excel, entonces el XLSX contiene todo el conjunto filtrado autorizado y no solo la página visible. Mensaje MSG-035 en la vista de la operación: «Archivo de resultados disponible.». 

CA-CD-06-011 [RN-DEC-004, RNF-010]: Dado un Usuario con REPORTES_EXPORTAR y acceso al contexto y una Respuesta registrada con dos decimales y Unidad efectiva, cuando se exporta, entonces se conserva su valor y precisión con la Unidad correspondiente sin redondearla al formato de gráfico. 

CA-CD-06-012 [8.4.2]: Dado un Usuario con REPORTES_EXPORTAR y acceso al contexto y un resultado que supera 1048575 filas de datos, cuando se exporta, entonces se distribuye en hojas sucesivas de hasta 1048575 filas de datos más cabecera sin truncar el total. 

CA-CD-06-013 [RNF-011]: Dado un Usuario con REPORTES_CONSULTAR y acceso al contexto y un conjunto con más filas que la página actual, cuando se selecciona un tamaño

<!-- pdf p.87 -->
de página de 10, 25, 50 o 100, entonces se modifica únicamente la cantidad visible manteniendo el conjunto filtrado; al iniciar se utiliza 25. 

CA-CD-06-014 [5.0.1]: Dado un Visualizador con REPORTES_CONSULTAR y REPORTES_EXPORTAR, cuando consulta Reportes, entonces no se presenta Actualizar registros. 

CA-CD-06-015 [5.0.1]: Dado un Administrador o Editor con REPORTES_ACTUALIZAR, cuando selecciona Actualizar registros, entonces se vuelve a consultar el criterio sin modificar Respuestas. 

CA-CD-06-016 [RN-028]: Dado un Usuario con REPORTES_CONSULTAR y acceso al contexto y Resultados de un Formulario INACTIVO dentro del alcance actual, cuando se ejecuta Buscar, entonces se incluyen las coincidencias históricas sin habilitar su edición. 

CA-CD-06-017 [5.0.1]: Dado un Usuario sin asignaciones vigentes que no es Administrador pero tiene permiso de vista, cuando abre Reportes, entonces ingresa sin recibir datos operativos ni descarga habilitada. Mensaje MSG-031 en la vista de la operación: «No tienes un alcance de datos vigente asignado. Solicita su configuración al Administrador de APUNTASA». 

CA-CD-06-018 [FA-02]: Dado un Usuario con REPORTES_CONSULTAR y acceso al contexto y un conjunto previamente consultado, cuando modifica filtros y busca nuevamente, entonces se obtiene únicamente el conjunto del nuevo criterio. 

## Cobertura

CA-CD-06-019 [RN-052]: Dado un Usuario con REPORTES_CONSULTAR y alcance vigente y un conjunto con Respuestas modificadas, retiradas y un cero vigente, cuando consulta Reportes, entonces entrega solo valores vigentes: excluye versiones de auditoría y NULL retirados y conserva cero como medición. 

CA-CD-06-020 [RN-044]: Dado un Usuario con REPORTES_CONSULTAR y alcance vigente y una Sede retirada del contexto de APUNTASA, cuando abre filtros de Reportes, entonces no ofrece esa Sede ni habilita su consulta histórica; conserva los registros almacenados. 

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-CD-06-001; CA-CD-06-010|
|FA-01 — Sin Resultados|CA-CD-06-002|
|FA-02 — Modificar filtros|CA-CD-06-018|
|FE-01 — Autorización o alcance no<br>vigente|CA-CD-06-005|
|FE-02 — Operación no confirmada|CA-CD-06-008|
|FE-03 — Operación no confirmada|CA-CD-06-009|
|5.0.1|CA-CD-06-014; CA-CD-06-015; CA-CD-06-017|
|8.4.2|CA-CD-06-012|
|CU-BC03-03/FA-01|CA-CD-06-002|
|CU-BC03-03/FA-02|CA-CD-06-003|
|CU-BC03-03/FA-03|CA-CD-06-004|

<!-- pdf p.88 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|CU-BC03-03/FE-01|CA-CD-06-005|
|CU-BC03-03/FE-02|CA-CD-06-006; CA-CD-06-007|
|CU-BC03-03/FE-03|CA-CD-06-008|
|CU-BC03-03/FE-04|CA-CD-06-009|
|CU-BC03-03/FP-01|CA-CD-06-001; CA-CD-06-010|
|CU-BC03-03/SF-01|CA-CD-06-002|
|CU-BC03-03/SF-02|CA-CD-06-003|
|CU-BC03-03/SF-03|CA-CD-06-004|
|CU-CD-06/FA-01|CA-CD-06-002|
|CU-CD-06/FE-01|CA-CD-06-005|
|CU-CD-06/FE-02|CA-CD-06-008|
|CU-CD-06/FE-03|CA-CD-06-009|
|CU-CD-06/FP-01|CA-CD-06-001; CA-CD-06-010|
|RN-020|CA-CD-06-005|
|RN-028|CA-CD-06-016|
|RN-029|CA-CD-06-001|
|RN-DEC-004|CA-CD-06-011|
|RN-SEG-001|CA-CD-06-005|
|RN-SEG-002|CA-CD-06-005|
|RNF-010|CA-CD-06-010; CA-CD-06-011|
|RNF-011|CA-CD-06-013|
|RS-003|CA-CD-06-005|
|RN-044|CA-CD-06-020|
|RN-052|CA-CD-06-019|

Diagrama de Flujo: CU-CD-06 — Consultar Resultados y Reportes 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Período|Mantener filtros y no ejecutar consulta inválida.|
|Consulta vacía|Mostrar cero coincidencias y deshabilitar descarga.|
|Consulta fallida|Conservar filtros y permitir reintento de lectura.|
|Exportación en curso|Mostrar progreso sin entregar archivo incompleto.|
|Exportación finalizada|Entregar XLSX completo y autorizado.|
