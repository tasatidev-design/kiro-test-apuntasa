---
titulo: "CU-BC03-03 — Consultar exportar resultados"
tipo: caso-de-uso
bc: APU-BC03
cu: CU-BC03-03
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 174-180
---
# CU-BC03-03 — Consultar exportar resultados

## 5.3.3. CU-BC03-03 — Consultar y exportar Resultados

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC03-03|
|2. Nombre|Consultar y exportar Resultados|
|3. BC responsable|APU-BC03 — Registro Resultados|
|4. Objetivo|Localizar y revisar Resultados mediante filtros, navegar el conjunto<br>encontrado y obtener Excel con esos datos autorizados.|
|5. Actor principal|Administrador con acceso integral, o Editor/Visualizador con alcance<br>operativo vigente; cada acción exige su permiso efectivo de consulta<br>o exportación.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC02 — Gestión Formularios; APU-BC04 — Alcance<br>Datos|
|7. Vista o proceso|Descarga de Reportes / filtros / Buscar / Actualizar registros / paginación /<br>Descargar Excel.|
|8. Disparador|El Usuario abre Descarga de Reportes, aplica filtros, actualiza los registros<br>y selecciona Descargar Excel.|
|9. Precondiciones|Usuario autenticado con REPORTES_CONSULTAR para buscar,<br>REPORTES_ACTUALIZAR para Actualizar registros o<br>REPORTES_EXPORTAR para descargar Excel, y acceso integral<br>del Administrador o alcance operativo vigente. La Sede está<br>habilitada en APUNTASA; una consulta histórica no requiere que el<br>Formulario siga activo.|

<!-- pdf p.175 -->
|**Elemento**|**Definición**|
|---|---|
|10. Autorizaciones y<br>alcance|Capacidades por acción: REPORTES_CONSULTAR,<br>REPORTES_ACTUALIZAR, REPORTES_EXPORTAR. Se aplican<br>los roles de 5.0.1. En operaciones sobre Formularios y Resultados,<br>el Administrador tiene acceso integral y los demás Usuarios<br>requieren una combinación vigente de Negocio + Sede + Tipo. Las<br>referencias de auditoría y de Usuario no conceden acceso.|
|11. Entradas y datos<br>requeridos|Fecha Desde/Hasta, Negocio, Sede, Categoría, Proceso, Equipo y Tipo de<br>Formulario. Tamaño de página 10, 25, 50 o 100; página solicitada. Acción<br>Buscar, Actualizar registros, Limpiar filtros o Descargar Excel.|

## 12. Flujo principal — FP-01

1. El Usuario abre Descarga de Reportes. El sistema comprueba autorización y presenta filtros disponibles dentro de su alcance. 

2. El Usuario informa Fecha Desde y Fecha Hasta y selecciona el contexto de Negocio, Sede, Categoría, Proceso, Equipo y Tipo o Formulario disponible. 

3. El sistema restringe las selecciones dependientes a relaciones válidas y comprueba la coherencia del período. 

4. El Usuario selecciona Buscar. El sistema valida nuevamente autorización y alcance de consulta. 

5. BC03 recupera las Inspecciones y Respuestas del criterio; las descripciones operativas corresponden a sus entidades de contexto. 

6. El sistema muestra Fecha, Hora, Negocio, Sede, Categoría, Proceso, Equipo, Tipo de Formulario, Pregunta, Valor y Unidad efectiva, con el total consultado. 

7. El Usuario selecciona el tamaño de página entre 10, 25, 50 y 100 y navega por el resultado. La paginación no cambia el criterio ni los registros. 

8. El Usuario utiliza Actualizar cuando la acción está autorizada. El sistema vuelve a recuperar el resultado del criterio vigente; no lo confunde con modificar una Respuesta. 

9. El Usuario selecciona Descargar Excel. El sistema comprueba autorización y existencia de resultados para descargar. 

10. El sistema prepara el archivo sobre el conjunto filtrado autorizado, conservando la precisión registrada y la Fecha/Hora operativa. 

11. El sistema entrega la descarga y mantiene los filtros. La generación del reporte no modifica Inspecciones ni Respuestas. 

## 13. Subflujos

SF-01. Búsqueda sin coincidencias 

Se ejecuta FA-01 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

## SF-02. Limpiar filtros

Se ejecuta FA-02 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo.

<!-- pdf p.176 -->
## SF-03. Descarga sin resultados

Se ejecuta FA-03 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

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

<!-- pdf p.177 -->
FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consulta con los filtros conservados y no ejecuta una escritura operativa. 

FE-03.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## FE-04 Operación no confirmada

Origen: paso 10. Condición: No se obtiene confirmación de preparar la descarga. 

FE-04.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consulta con los filtros conservados y no ejecuta una escritura operativa. 

FE-04.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## 16. Reglas de validación

No se utilizan filtros independientes Hora Inicio/Hora Fin. 

Excel conserva la precisión registrada, no el formato de un decimal de las gráficas. 

Actualizar la consulta no concede permiso de modificar Resultados. 

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-032|SF-01, FA-01|
|MSG-003|FE-01, RN-020, RS-003, RN-<br>SEG-001, RN-SEG-002|
|MSG-033|FE-02|
|MSG-020|FE-02|
|MSG-034|FE-03|
|MSG-035|FP-01, RNF-010|
|MSG-031|5.0.1|

## 18. Postcondiciones

Exitosa: La información del criterio autorizado queda disponible para consulta o descarga cuando corresponda. Inspecciones, Respuestas, configuración y evidencia consultadas permanecen sin cambios por la lectura. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_inspecciones · BC03|Consultar|Recuperar contexto y Fecha/Hora real del<br>registro.|
|h_respuestas · BC03|Consultar|Recuperar valores guardados sin<br>modificarlos.|
|ms_formularios · BC02|Consultar|Identificar definición y clasificación del<br>control.|

<!-- pdf p.178 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|config_formularios_sede<br>s · BC02|Consultar|Relacionar el control con su Negocio/Sede.|
|ms_preguntas · BC02|Consultar|Identificar la variable y su enunciado.|
|ms_equipos · BC01|Consultar|Identificar el Equipo y su cadena operativa.|
|ms_procesos · BC01|Consultar|Interpretar Proceso.|
|ms_categorias_proceso ·<br>BC01|Consultar|Interpretar Categoría.|
|cat_negocios · BC01|Consultar|Interpretar Negocio.|
|config_negocios_sedes ·<br>BC01|Consultar|Resolver el par territorial.|
|Sedes (referencia<br>externa) · BC01|Consultar|Interpretar Planta/Sede.|
|cat_tipos_formulario ·<br>BC01|Consultar|Identificar Tipo transversal.|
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
|RN-052|Aplicación local de RN-052 definida en 7.1 y concretada en los criterios de<br>este CU.|

## 22. Criterios de aceptación

Criterios compartidos definidos en el caso coordinador: CA-CD-06-001, CA-CD-06-002, CACD-06-003, CA-CD-06-004, CA-CD-06-005, CA-CD-06-006, CA-CD-06-007, CA-CD-06-008, CA-CD-06-009, CA-CD-06-010, CA-CD-06-011, CA-CD-06-012, CA-CD-06-013, CA-CD-06014, CA-CD-06-015, CA-CD-06-016, CA-CD-06-017. Se aplican a los flujos y reglas indicados en Cobertura; no se repite su definición en este caso de uso. 

## Cobertura

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-CD-06-001; CA-CD-06-010|

<!-- pdf p.179 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|SF-01 — Búsqueda sin coincidencias|CA-CD-06-002|
|SF-02 — Limpiar filtros|CA-CD-06-003|
|SF-03 — Descarga sin resultados|CA-CD-06-004|
|FA-01 — Búsqueda sin coincidencias|CA-CD-06-002|
|FA-02 — Limpiar filtros|CA-CD-06-003|
|FA-03 — Descarga sin resultados|CA-CD-06-004|
|FE-01 — Autorización o alcance no<br>vigente|CA-CD-06-005|
|FE-02 — Período o contexto<br>incompatible|CA-CD-06-006; CA-CD-06-007|
|FE-03 — Operación no confirmada|CA-CD-06-008|
|FE-04 — Operación no confirmada|CA-CD-06-009|
|5.0.1|CA-CD-06-014; CA-CD-06-015; CA-CD-06-017|
|8.4.2|CA-CD-06-012|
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

## 23. Referencias cruzadas

CU relacionados: CU-CD-06. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de Flujo: CU-BC03-03 — Consultar y exportar Resultados 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Período|Mantener filtros y no ejecutar consulta inválida.|
|Consulta vacía|Mostrar cero coincidencias y deshabilitar descarga.|
|Consulta fallida|Conservar filtros y permitir reintento de lectura.|
|Exportación en curso|Mostrar progreso sin entregar archivo incompleto.|
|Exportación finalizada|Entregar XLSX completo y autorizado.|

<!-- pdf p.180 -->
