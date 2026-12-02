---
titulo: "CU-CD-04 — Modificar inspeccion"
tipo: interaccion
cu: CU-CD-04
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 69-75
---
# CU-CD-04 — Modificar inspeccion

## 4.2.2. CU-CD-04 — Modificar una Inspección existente

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-04 — Modificar una Inspección existente|
|2. Objetivo|Recuperar y corregir una Inspección del día operativo actual con<br>autorización, conservando su identidad, Hora y límites originales, sin<br>habilitar edición de días cerrados.|
|3. BC participantes|Coordinador: APU-BC03 — Registro Resultados. Participantes: APU-BC01<br>— Estructura Operativa; APU-BC02 — Gestión Formularios; APU-BC04 —<br>Alcance Datos; APU-BC05 — Auditoría Funcional; APU-BC06 —<br>Sincronización Offline. Seguridad NOVA es dependencia externa.|

## 4. Responsabilidad de cada BC

|**Participante**|**Dato propio y consumo**|
|---|---|
|APU-BC03 — Registro<br>Resultados|Conserva Inspecciones y Respuestas; recupera valores por<br>Fecha/Hora y produce consultas, reportes e indicadores derivados.|
|APU-BC01 — Estructura<br>Operativa|Conserva la estructura operativa y sus relaciones; entrega<br>identidad, descripción y efectividad del contexto. No registra<br>Respuestas.|
|APU-BC02 — Gestión<br>Formularios|Conserva Formularios, Preguntas, opciones y aplicación por Sede;<br>entrega definición y parámetros para captura o consulta.|
|APU-BC04 — Alcance Datos|Conserva las asignaciones y vigencias de alcance por Usuario,<br>Negocio/Sede y Tipo. Delimita datos sin conceder capacidades.|
|APU-BC05 — Auditoría<br>Funcional|Conserva operaciones y eventos de Auditoría Funcional de<br>cambios relevantes; no es fuente del valor operativo vigente.|
|APU-BC06 — Sincronización<br>Offline|Conserva identificación y resultado de acciones recibidas de<br>operación offline. Coordina aplicación e idempotencia sin sustituir<br>el modelo de Resultados.|
|Seguridad NOVA|Proporciona identidad y capacidad funcional. No administra<br>Formulario/Sede ni las vigencias de alcance APUNTASA.|

|**Elemento**|**Definición**|
|---|---|
|5. Iniciador|Administrador con acceso integral o Editor con alcance vigente;<br>ambos con RESULTADOS_REGISTRAR y autenticación vigente<br>para confirmar en servidor.|
|6. Disparador|El Usuario solicita modificar una inspección existente en Ingreso de<br>Resultados.|
|7. Precondiciones|Administrador o Editor con RESULTADOS_REGISTRAR e Inspección<br>identificada dentro del alcance vigente, Formulario activo y día actual del<br>servidor en America/Lima. La corrección offline solo corresponde a una<br>captura propia local aún sin sincronizar, por RN-048.|
|8. Entradas|Identidad de Inspección o Formulario/Sede + Fecha/Hora. Usuario,<br>capacidad, alcance y valores modificados de sus Preguntas.|

**_9. Secuencia de interacción — FP-01_** 

1. El Usuario solicita editar una Hora registrada desde captura o Resumen. Seguridad NOVA determina la capacidad de edición. 

2. BC03 identifica la Inspección existente por identidad y contexto y recupera sus Respuestas, conservando Hora operativa original.

<!-- pdf p.70 -->
3. BC04 verifica alcance vigente para el contexto. BC01 permite interpretar la pertenencia operativa de la Inspección. 

4. BC02 informa el estado actual del Formulario. Si está INACTIVO no se habilita la modificación. 

5. El sistema presenta la Inspección recuperada y el Usuario modifica Respuestas mediante CU-BC03-01. 

6. BC03 verifica las reglas de Respuesta aplicables, unicidad y coherencia de la misma Inspección; Seguridad NOVA y BC04 revalidan autorización y alcance. 

7. BC03 conserva la modificación válida sin crear otra Inspección ni sustituir la Hora operativa por el momento del cambio. 

8. BC05 conserva evidencia de la modificación. El sistema informa actualización y recupera los valores actualizados en captura y Resumen. 

## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora en<br>America/Lima, normalizada al minuto con segundos y fracciones<br>cero.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-024|Aplicación local de RN-024: ejecutar la condición de la Matriz<br>Consolidada de Reglas y comprobar sus criterios de aceptación en<br>este CU.|
|RN-038|Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como<br>máximo un Formulario ACTIVO aplicable para la captura.|
|RN-040|La Inspección debe continuar asociándose al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|
|RN-041|Aplicar la definición íntegra de RN-041 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-042|Aplicar la definición íntegra de RN-042 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|

La edición de datos históricos se permite para cualquier Resultado registrado, con autorización y Formulario activo. 

Editar no cambia la Fecha/Hora operativa ni la identidad de la Inspección. 

## 11. Respuesta del sistema

La respuesta identifica si el objetivo quedó confirmado, permanece como guardado local, carece de datos consultables o no pudo completarse. Las validaciones se comunican en la vista asociada y conservan el contexto para corrección; no se muestran confirmaciones de éxito por el mero intento.

<!-- pdf p.71 -->
## 12. Escenarios alternos y excepciones

## FA-01 Modificación local

Origen: paso 7 del flujo principal. Condición: El Usuario modifica sin conexión una Inspección disponible localmente. 

FA-01.1. CU-BC06-02 conserva cambios y trazabilidad local. 

FA-01.2. CU-CD-05 aplica la última modificación realizada cuando se sincroniza, sin cambiar Hora operativa. 

Resultado y retorno: Finaliza como guardado local. 

## FA-02 Edición desde Resumen

Origen: paso 1 del flujo principal. Condición: El Usuario selecciona una Hora en CU-BC0302. 

FA-02.1. BC03 recupera la misma Inspección y sus Respuestas. 

FA-02.2. La acción no concede capacidad de edición por disponer de lectura del Resumen. 

Resultado y retorno: Continúa en el paso 2. 

## FE-01 Autorización o alcance no vigente

Origen: paso 6 del flujo principal. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Inspección no recuperada

Origen: paso 2 del flujo principal. Condición: La identidad no corresponde a una Inspección recuperable. 

FE-02.1. El sistema informa que no puede cargarla y no crea otra Inspección para reemplazarla. 

FE-02.2. Retorna a consulta de Horas. 

## FE-03 Formulario INACTIVO

Origen: paso 4 del flujo principal. Condición: El Formulario asociado está actualmente INACTIVO. 

FE-03.1. El sistema impide editar; conserva interpretación histórica y no modifica Respuestas. 

FE-03.2. Finaliza intento de edición. 

## FE-04 Operación no confirmada

Origen: paso 7 del flujo principal. Condición: No se obtiene confirmación de actualizar los Resultados.

<!-- pdf p.72 -->
FE-04.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-04.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 13. Postcondiciones

Exitosa: La Inspección y sus Respuestas válidas quedan confirmadas para la aplicación Formulario/Sede y Fecha/Hora. La modificación conserva identidad y Hora operativa; un guardado local se identifica separadamente de la confirmación online. 

No exitosa: Una validación fallida no crea una Inspección confirmada ni modifica parcialmente sus Respuestas. Se conservan los valores para corregir; un resultado no conocido se recupera antes de repetir el Guardado. 

## 14. Entidades involucradas

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_inspecciones · BC03|Registrar o modificar<br>según intención|Conservar una única Inspección de<br>Formulario/Sede + Fecha/Hora; consulta<br>previa de existencia.|
|h_respuestas · BC03|Registrar / modificar /<br>retirar respuesta<br>opcional|Conservar valores de la Inspección sin filas<br>opcionales vacías.|
|config_formularios_sede<br>s · BC02|Consultar / validar|Identificar la aplicación concreta utilizada.|
|ms_formularios · BC02|Consultar / validar|Identificar el control del Equipo y Tipo, sin<br>modificarlo por capturar.|
|ms_preguntas · BC02|Consultar / validar|Comprobar pertenencia, tipo y<br>obligatoriedad.|
|config_preguntas_numeri<br>cas · BC02|Consultar / validar|Obtener Unidad y ambos rangos<br>generales.|
|config_preguntas_sedes<br>· BC02|Consultar / validar|Obtener ocultamiento y overrides<br>aplicables.|
|config_preguntas_opcion<br>es · BC02|Consultar / validar|Aceptar solo una alternativa de la misma<br>Pregunta.|
|cat_unidades_medida ·<br>BC01|Consultar|Interpretar el valor numérico con su Unidad<br>efectiva.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Comprobar acceso a la edición solicitada.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia del<br>cambio|Agrupar la modificación funcional.|
|h_eventos_auditoria ·<br>BC05|Registrar cambios de<br>valores|Conservar valores anterior/nuevo cuando<br>corresponde.|

## 15. Referencias cruzadas internas

CU relacionados: CU-BC03-01, CU-BC03-02, CU-BC06-02, CU-CD-05. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7.

<!-- pdf p.73 -->
## 16. Criterios de aceptación

CA-CD-04-001 [FP-01, RN-041, RN-042]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una Inspección del día actual del servidor en America/Lima, cuando corrige una Respuesta y confirma Guardar, entonces actualiza esa Respuesta conservando identidad, creador, Fecha/Hora y límites aplicados, con auditoría anterior/nuevo. 

CA-CD-04-002 [RN-028, CU-CD-04/FE-03]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un Formulario actualmente INACTIVO y una Inspección histórica, cuando se intenta editar, entonces la Inspección se mantiene de solo lectura. Mensaje MSG-030 en la vista de la operación: «El Formulario está inactivo y sus resultados son de solo lectura.». 

CA-CD-04-003 [RN-041]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una Inspección cuyo día cerró a las 00:00 en America/Lima según el servidor, cuando intenta modificar, agregar, retirar o recapturar Respuestas, entonces rechaza la escritura y muestra MSG-078, también para el Administrador. Mensaje MSG-078: «El día operativo está cerrado. Solo puede consultar los resultados.». 

CA-CD-04-004 [FA-01, RN-041, RN-048]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una captura propia local aún sin sincronizar del día actual, cuando la corrige offline, entonces conserva el contenido corregido con identidad y límites originales, sin presentarlo como confirmado en servidor. 

CA-CD-04-005 [FA-02, CU-BC03-02/FP-01]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una Hora seleccionada en Resumen con edición autorizada, cuando solicita editar, entonces se recupera esa misma Inspección en captura sin crear otra. 

CA-CD-04-006 [FE-02]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una identidad sin Inspección recuperable, cuando solicita editar, entonces no se crea una Inspección nueva por el intento de edición. Mensaje MSG-057 en la vista de la operación: «No se pudo recuperar la Inspección seleccionada. Actualiza la consulta e intenta nuevamente.». 

Criterios compartidos definidos en el caso coordinador: CA-CD-03-009, CA-CD-03-025. Se aplican a los flujos y reglas indicados en Cobertura; no se repite su definición en este caso de uso. 

## Cobertura

CA-CD-04-007 [RN-042]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo, una Respuesta del día actual con límites aplicados conocidos y una configuración de rangos posterior diferente, cuando corrige o recaptura, entonces valida el valor con los límites originales y no los reemplaza por los actuales. 

CA-CD-04-007-B [RN-042]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y

<!-- pdf p.74 -->
Formulario activo y una Respuesta cuyos límites originalmente aplicados no pueden determinarse, cuando intenta corregirla, entonces rechaza la confirmación conservando datos y evidencia sin adoptar los rangos actuales. Mensaje: No se puede modificar el resultado porque no se encuentran disponibles los rangos originales de validación. 

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-CD-04-001|
|FA-01 — Modificación local|CA-CD-04-004|
|FA-02 — Edición desde Resumen|CA-CD-04-005|
|FE-01 — Autorización o alcance no<br>vigente|CA-CD-03-009|
|FE-02 — Inspección no recuperada|CA-CD-04-006|
|FE-03 — Formulario INACTIVO|CA-CD-04-002|
|FE-04 — Operación no confirmada|CA-CD-03-025|
|5.0.2|CA-CD-04-003|
|CU-BC03-01/FA-03|CA-CD-04-001|
|CU-BC03-02/FP-01|CA-CD-04-005|
|CU-CD-04/FE-03|CA-CD-04-002|
|CU-CD-04/FP-01|CA-CD-04-001|
|RN-007|CA-CD-03-017; CA-CD-03-018|
|RN-008|CA-CD-03-018|
|RN-009|CA-CD-03-019|
|RN-010|CA-CD-04-001|
|RN-020|CA-CD-03-009|
|RN-022|CA-CD-03-017|
|RN-023|CA-CD-03-013|
|RN-024|CA-CD-03-020; CA-CD-03-021|
|RN-025|CA-CD-03-019|
|RN-026|CA-CD-03-015; CA-CD-03-038|
|RN-027|CA-CD-03-016|
|RN-028|CA-CD-04-002|
|RN-038|CA-CD-03-011; CA-CD-03-012|
|RN-039|CA-CD-03-011; CA-CD-03-012|
|RN-040|CA-CD-04-001|
|RN-DEC-001|CA-CD-03-014|
|RN-DEC-002|CA-CD-03-014|
|RN-DEC-004|CA-CD-03-032|
|RN-FOR-001|CA-CD-03-011|
|RN-SEG-001|CA-CD-03-009|
|RN-SEG-002|CA-CD-03-009|
|RN-VAL-001|CA-CD-03-013|
|RN-VAL-002|CA-CD-03-013|

<!-- pdf p.75 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RS-003|CA-CD-03-009|
|RS-008|CA-CD-04-001|
|RS-009|CA-CD-04-001|
|6.2.2.4, FE-03|CA-CD-03-038|
|RNF-003, RS-001, 5.0.7|CA-CD-03-034-B|
|RN-042|CA-CD-03-021; CA-CD-04-001; CA-CD-04-007; CA-<br>CD-04-007-B|
|RNF-003|CA-CD-03-034-B|
|RS-001|CA-CD-03-034-B|
|RS-013|CA-CD-03-011; CA-CD-03-012|
|RN-041|CA-CD-04-001; CA-CD-04-003; CA-CD-04-004|
|RN-048|CA-CD-04-004|
|RNF-004|CA-CD-03-009|

Diagrama de Flujo: CU-CD-04 — Modificar una Inspección existente 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Fecha futura|Conservar captura para corregir Fecha.|
|Sin Formulario|No habilitar captura ni crear Inspección.|
|Formulario ambiguo|No seleccionar arbitrariamente ni guardar.|
|Campo obligatorio|Mantener los demás valores.|
|Precisión|Rechazar sin redondeo silencioso.|
|Rango de Valor|Identificar campo y bloquear Guardar.|
|Especificación|Mostrar MSG-026; permite Guardar si Valor y los demás controles se cumplen.|
|Formulario inactivo|Conservar consulta histórica sin editar.|
|Nueva identidad existente|No crear duplicado ni sobrescribir como alta nueva.|
|Guardado servidor|Mostrar éxito únicamente después de confirmación.|
|Guardado local|No atribuir persistencia en servidor.|
|Sin datos de la hora|Mostrar campos vacíos sin crear una Inspección.|
|Resultado incierto|Recuperar la misma identidad antes de repetir.|
|Día cerrado|Impedir registro o corrección con MSG-078; la recepción tardía conserva el<br>contenido original.|
