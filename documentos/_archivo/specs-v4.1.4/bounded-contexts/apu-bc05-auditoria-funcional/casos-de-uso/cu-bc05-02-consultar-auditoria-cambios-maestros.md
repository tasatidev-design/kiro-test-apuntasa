---
titulo: "CU-BC05-02 — Consultar auditoria cambios maestros"
tipo: caso-de-uso
bc: APU-BC05
cu: CU-BC05-02
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 162-167
---
# CU-BC05-02 — Consultar auditoria cambios maestros

**5.5.1. CU-BC05-02 — Consultar Auditoría de Cambios de maestros** 

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC05-02|
|2. Nombre|Consultar Auditoría de Cambios de maestros|
|3. BC responsable|APU-BC05 — Auditoría Funcional|
|4. Objetivo|Consultar la evidencia de modificaciones funcionales relevantes de<br>maestros desde la pestaña existente, identificando cuándo y por quién se<br>realizaron.|
|5. Actor principal|Administrador con autorización de consulta de Gestión de Servicios.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura Operativa|
|7. Vista o proceso|Gestión de Servicios / Auditoría de Cambios.|
|8. Disparador|El Usuario accede a Gestión de Servicios y solicita consultar auditoría de<br>cambios de maestros.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Solicitud de consulta de cambios de maestros; contexto de la vista cuando<br>corresponda. No se inventan filtros que la pestaña no presenta.|

## 12. Flujo principal

1. El Usuario abre Gestión de Servicios y Auditoría de Cambios. El sistema comprueba su autorización de consulta. 

2. BC05 recupera las operaciones y eventos funcionales consultables, relacionando acción, objeto y Usuario responsable.

<!-- pdf p.163 -->
3. El sistema muestra Fecha/Hora, Usuario, Acción realizada y Detalle. Acción realizada identifica la operación registrada, sin presentarla como un permiso. 

4. El Usuario revisa los cambios de maestros disponibles. El sistema conserva la relación entre una operación y sus eventos. 

5. El Usuario cambia de pestaña o finaliza la consulta. La lectura no modifica evidencia ni genera una modificación funcional de los maestros. 

## 13. Subflujos

SF-01. Sin evidencia consultable 

## 14. Flujos alternos

## FA-01 Sin evidencia consultable

Origen: paso 3. Condición: No existen operaciones para mostrar. 

FA-01.1. El sistema muestra ausencia de acciones registradas. 

FA-01.2. El Usuario puede volver a otra pestaña sin modificar registros. 

Resultado y retorno: Finaliza la consulta. 

## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 1. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Operación no confirmada

Origen: paso 2. Condición: No se obtiene confirmación de consultar la Auditoría. 

FE-02.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-02.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

Auditoría no sustituye datos operativos ni configura permisos. 

Abrir, filtrar y consultar no se registran como una modificación funcional. 

El histórico de auditoría no se utiliza como versión completa del Formulario. 

## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Error o bloqueo — La<br>acción o los datos|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al|Finaliza la acción<br>intentada; permite|

<!-- pdf p.164 -->
|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|solicitados ya no están<br>autorizados.|alcance y comunica la restricción<br>funcional.|seleccionar un contexto<br>autorizado.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de consultar la<br>Auditoría.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

## 18. Postcondiciones

Exitosa: La información del criterio autorizado queda disponible para consulta o descarga cuando corresponda. Inspecciones, Respuestas, configuración y evidencia consultadas permanecen sin cambios por la lectura. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_operaciones_auditoria<br>· BC05|Consultar|Obtener actor, fecha y acción de la<br>Operación.|
|h_eventos_auditoria ·<br>BC05|Consultar|Interpretar objetos/campos afectados y<br>detalle.|
|cat_acciones_auditoria ·<br>BC05|Consultar|Identificar la acción funcional.|
|cat_tipos_objeto_auditori<br>a · BC05|Consultar|Interpretar el objeto de la evidencia.|

## 20. Salidas

Conjunto consultado o estado sin datos correspondiente al criterio autorizado. 

Contexto, descripciones y valores de los registros recuperados; archivo filtrado cuando la función incluye exportación. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RS-011|Auditoría no sustituye los datos operacionales.|

## 22. Criterios de aceptación

CA-01. Dado una operación con varios eventos, cuando se consulta auditoría, entonces se conserva su relación. 

CA-02. Dado un Usuario no autorizado, cuando accede a navegación, entonces la vista no está disponible. 

CA-03. Dado operaciones existentes, cuando se consulta, entonces la columna muestra Acción realizada y no Permiso.

<!-- pdf p.165 -->
## 23. Referencias cruzadas

CU relacionados: CU-BC01-08. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC05-02.puml, carpeta Capitulo_5.
![Diagrama/mockup — pág. 165](../../../assets/p165.png)


<!-- pdf p.166 -->


<!-- pdf p.167 -->
Diagrama de Flujo: CU-BC05-02 — Consultar Auditoría de Cambios de maestros
