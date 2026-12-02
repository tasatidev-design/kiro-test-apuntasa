---
titulo: "CU-BC05-02 — Consultar auditoria cambios maestros"
tipo: caso-de-uso
bc: APU-BC05
cu: CU-BC05-02
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 193-197
---
# CU-BC05-02 — Consultar auditoria cambios maestros

## 5.5.1. CU-BC05-02 — Consultar Auditoría de Cambios de maestros

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC05-02|
|2. Nombre|Consultar Auditoría de Cambios de maestros|
|3. BC responsable|APU-BC05 — Auditoría Funcional|
|4. Objetivo|Consultar la evidencia de modificaciones funcionales relevantes de<br>maestros desde la pestaña existente, identificando cuándo y por quién se<br>realizaron.|
|5. Actor principal|Administrador de APUNTASA con permiso efectivo para la acción y<br>acceso integral al módulo.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura Operativa|
|7. Vista o proceso|Gestión de Servicios / Auditoría de Cambios.|
|8. Disparador|El Usuario abre Gestión de Servicios en Auditoría de Cambios y consulta<br>las modificaciones funcionales de maestros.|
|9. Precondiciones|Administrador autenticado con AUDITORIA_CONSULTAR. La<br>evidencia se consulta en solo lectura; el estado inactivo de un objeto<br>no elimina su historial. La consulta del historial de Resultados en su<br>detalle existente sigue RN-046.|
|10. Autorizaciones y<br>alcance|Capacidades por acción: AUDITORIA_CONSULTAR. Se aplican los<br>roles de 5.0.1. En operaciones sobre Formularios y Resultados, el<br>Administrador tiene acceso integral y los demás Usuarios requieren<br>una combinación vigente de Negocio + Sede + Tipo. Las referencias<br>de auditoría y de Usuario no conceden acceso.|
|11. Entradas y datos<br>requeridos|Fecha Desde, Fecha Hasta, entidad, identificador de objeto y actor. La<br>consulta de cambios de maestros utiliza esos filtros, presenta resultados<br>paginados y permite consultar el detalle con valores anteriores y nuevos.<br>Es de solo lectura y requiere AUDITORIA_CONSULTAR. La evidencia de<br>Formularios, Resultados y alcances conserva la consulta mediante el<br>servicio de auditoría definido en 5.0.6, sin incorporar otra pantalla.|

## 12. Flujo principal — FP-01

1. El Usuario abre Gestión de Servicios y Auditoría de Cambios. El sistema comprueba su autorización de consulta. 

2. El Administrador informa los filtros de Fecha Desde, Fecha Hasta, entidad, identificador de objeto y actor. BC05 recupera las operaciones y eventos de maestros que cumplen los filtros, relacionando acción, objeto y Usuario responsable, y presenta los resultados paginados.

<!-- pdf p.194 -->
3. El sistema muestra Fecha/Hora, Usuario, Acción realizada y Detalle. Acción realizada identifica la operación registrada, sin presentarla como un permiso. 

4. El Usuario revisa los cambios de maestros, navega por sus páginas y solicita el detalle. El sistema conserva los filtros, la relación entre operación y eventos y presenta los valores anteriores y nuevos sin permitir modificar la evidencia. 

5. El Usuario cambia de pestaña o finaliza la consulta. La lectura no modifica evidencia ni genera una modificación funcional de los maestros. 

## 13. Subflujos

SF-01. Sin evidencia consultable 

Se ejecuta FA-01 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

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

## 16. Reglas de validación

Auditoría no sustituye datos operativos ni configura permisos. 

Abrir, filtrar y consultar no se registran como una modificación funcional. 

El histórico de auditoría no se utiliza como versión completa del Formulario. 

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-047|SF-01, FA-01|
|MSG-003|FE-01|
|MSG-048|5.0.6|

## 18. Postcondiciones

Exitosa: Se presenta la evidencia autorizada con actor, fecha y anterior/nuevo; la lectura no modifica evidencia ni registra una modificación funcional ficticia. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos.

<!-- pdf p.195 -->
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

**_21. Reglas de negocio relacionadas_** 

|**ID**|**Aplicación**|
|---|---|
|RS-011|Auditoría no sustituye los datos operativas.|
|RN-046|Aplicar la definición íntegra de RN-046 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|

## 22. Criterios de aceptación

CA-BC05-02-001 [FP-01, RS-011]: Dado el Administrador con AUDITORIA_CONSULTAR y una operación con varios eventos, cuando consulta Auditoría de Cambios, entonces se presentan Fecha/Hora, Usuario, Acción realizada y Detalle conservando la relación operación–eventos. 

CA-BC05-02-002 [SF-01, FA-01]: Dado el Administrador con AUDITORIA_CONSULTAR y filtros sin evidencia de maestros, cuando consulta Auditoría, entonces se presenta ausencia de coincidencias sin generar eventos. Mensaje MSG-047 en la vista de la operación: «No hay cambios de maestros para los filtros seleccionados.». 

CA-BC05-02-003 [FE-01]: Dado un Editor, Visualizador o Usuario sin AUDITORIA_CONSULTAR, cuando solicita la consulta, entonces se impide la lectura de auditoría. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-BC05-02-005 [5.0.6]: Dado evidencia existente y el Administrador con AUDITORIA_CONSULTAR, cuando solicita detalle por fecha, entidad, objeto y actor, entonces recupera objeto, campo, actor, instante y valores anterior/nuevo mediante lectura sin editar evidencia. Mensaje MSG-048 en la vista de la operación: «Detalle del cambio.». 

CA-BC05-02-006 [5.0.6]: Dado el Administrador con AUDITORIA_CONSULTAR y cambios de Formularios, Resultados o alcances, cuando solicita evidencia mediante el servicio de auditoría, entonces se entrega la evidencia autorizada sin requerir un rol técnico adicional ni incorporar una pantalla nueva. 

CA-BC05-02-007 [RS-011, RNF-005]: Dado el Administrador con 

AUDITORIA_CONSULTAR y una denegación de permiso, rechazo o consulta sin cambios

<!-- pdf p.196 -->
confirmados, cuando se consulta Auditoría Funcional, entonces ese hecho no se presenta como modificación aplicada; los rechazos de sincronización conservan su propio historial. 

CA-BC05-02-008 [RNF-012]: Dado el Administrador con AUDITORIA_CONSULTAR y un error técnico de una operación, cuando se consulta su trazabilidad por el personal de operación autorizado, entonces se localiza actor, instante, causa y contexto sin contraseñas ni tokens reutilizables y sin presentarlo como cambio funcional aplicado. 

CA-BC05-02-009 [5.0.7, RNF-005]: Dado el Administrador con AUDITORIA_CONSULTAR y un registro creado por un Usuario y modificado por otro, cuando consulta la evidencia del cambio después de que se modifica el nombre visible de uno de esos Usuarios, entonces recupera la identidad estable del creador y la del actor de la modificación, con instante y valores anterior/nuevo, sin atribuir el cambio al creador ni confundir identidades por el nombre visible. 

CA-BC05-02-010 [FP-01, 5.0.6]: Dado el Administrador con AUDITORIA_CONSULTAR y cambios de maestros registrados, cuando consulta por Fecha Desde, Fecha Hasta, entidad, identificador de objeto y actor y navega por las páginas del resultado, entonces se mantienen los filtros y se presentan únicamente las coincidencias; el detalle permite recuperar los valores anteriores y nuevos sin modificar la evidencia. 

## Cobertura

CA-BC05-02-011 [RN-046]: Dado el Administrador de APUNTASA con AUDITORIA_CONSULTAR y una Respuesta modificada, cuando consulta el historial en el detalle existente de Resultados, entonces recupera actor, fecha y valores anterior/nuevo mediante solo lectura, sin añadir otra pantalla o rol. 

CA-BC05-02-011-B [RN-046]: Dado un Editor o Visualizador sin el rol Administrador de APUNTASA, cuando solicita el historial de modificaciones de Resultados, entonces deniega su lectura y muestra MSG-003 sin entregar versiones, aun cuando tenga acceso al Resultado vigente. Mensaje MSG-003: «No tienes permiso para realizar esta acción.». 

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-BC05-02-001; CA-BC05-02-010|
|SF-01 — Sin evidencia consultable|CA-BC05-02-002|
|FA-01 — Sin evidencia consultable|CA-BC05-02-002|
|FE-01 — Autorización o alcance no<br>vigente|CA-BC05-02-003|
|5.0.6|CA-BC05-02-005; CA-BC05-02-006|
|RNF-005|CA-BC05-02-007; CA-BC05-02-009|
|RNF-012|CA-BC05-02-008|
|RS-011|CA-BC05-02-001; CA-BC05-02-007|
|5.0.7, RNF-005|CA-BC05-02-009|
|5.0.6 — Filtros y paginación de<br>maestros|CA-BC05-02-010|
|RN-046|CA-BC05-02-011; CA-BC05-02-011-B|

## 23. Referencias cruzadas

CU relacionados: CU-BC01-08. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7.

<!-- pdf p.197 -->
Diagrama de Flujo: CU-BC05-02 — Consultar Auditoría de Cambios de maestros 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Sin evidencia|Mostrar vacío sin crear eventos.|
|Consulta fallida|Conservar filtros y permitir reintento de lectura.|
|Detalle|Mostrar actor,fecha,objeto,campo y valores anterior/nuevo sin edición.|
