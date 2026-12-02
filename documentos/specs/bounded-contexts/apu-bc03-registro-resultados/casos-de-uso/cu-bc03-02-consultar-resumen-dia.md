---
titulo: "CU-BC03-02 — Consultar resumen dia"
tipo: caso-de-uso
bc: APU-BC03
cu: CU-BC03-02
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 169-174
---
# CU-BC03-02 — Consultar resumen dia

## 5.3.2. CU-BC03-02 — Consultar Resumen del Día

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC03-02|
|2. Nombre|Consultar Resumen del Día|
|3. BC responsable|APU-BC03 — Registro Resultados|
|4. Objetivo|Consultar Preguntas y valores guardados del día mediante Horas reales y<br>recuperar la Inspección exacta elegida para edición.|
|5. Actor principal|Administrador, Editor o Visualizador para consulta; únicamente<br>Administrador o Editor para registrar o modificar Resultados.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC02 — Gestión Formularios;<br>APU-BC04 — Alcance Datos|
|7. Vista o proceso|Ingreso de Resultados / Resumen de Datos del Día / selector de Tipo /<br>Editar por Hora.|

<!-- pdf p.170 -->
|**Elemento**|**Definición**|
|---|---|
|8. Disparador|El Usuario selecciona Resumen de Datos del Día desde Ingreso de<br>Resultados para consultar sus Horas registradas.|
|9. Precondiciones|Usuario autenticado con RESULTADOS_CONSULTAR y acceso<br>integral del Administrador o alcance vigente. La acción Editar<br>requiere además RESULTADOS_REGISTRAR, día actual y<br>Formulario activo; se ejecuta mediante CU-CD-04, sin convertir la<br>consulta en un Guardado.|
|10. Autorizaciones y<br>alcance|Capacidades por acción: RESULTADOS_CONSULTAR,<br>RESULTADOS_REGISTRAR. Se aplican los roles de 5.0.1. En<br>operaciones sobre Formularios y Resultados, el Administrador tiene<br>acceso integral y los demás Usuarios requieren una combinación<br>vigente de Negocio + Sede + Tipo. Las referencias de auditoría y de<br>Usuario no conceden acceso.|
|11. Entradas y datos<br>requeridos|Fecha, Equipo, Tipo y Formulario/Sede del contexto consultado. Tipo<br>alternativo disponible en el selector del Resumen y Hora para recuperar.|

**_12. Flujo principal — FP-01_** 

1. El Usuario abre Resumen del Día desde el contexto de Ingreso de Resultados. El sistema comprueba autorización de consulta. 

2. El sistema conserva Negocio, Sede, Equipo, Tipo y Fecha seleccionados e identifica la aplicación concreta de Formulario. 

3. BC03 recupera las Inspecciones guardadas de ese día y contexto, junto con sus Respuestas. 

4. El sistema presenta una matriz de Preguntas en filas y Horas operativas reales en columnas. No reemplaza la Hora por etiquetas artificiales. 

5. El Usuario revisa los valores guardados. El sistema conserva la correspondencia de cada celda con su Pregunta e Inspección. 

6. El Usuario autorizado solicita editar una Hora. El sistema comprueba autorización de edición y que el Formulario no esté actualmente INACTIVO. 

7. El sistema recupera la misma Inspección en captura. El Usuario modifica sus valores mediante CU-BC03-01. 

8. Al retornar después de un guardado confirmado, el sistema actualiza la matriz con los valores de la misma Hora. La consulta no crea nuevos registros. 

## 13. Subflujos

## SF-01. Día sin registros

Se ejecuta FA-01 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

## SF-02. Consulta de solo lectura

Se ejecuta FA-02 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo.

<!-- pdf p.171 -->
## 14. Flujos alternos

## FA-01 Día sin registros

Origen: paso 4. Condición: No existen Inspecciones guardadas para el criterio. 

FA-01.1. El sistema muestra un estado sin Resultados. 

FA-01.2. El Usuario puede cambiar el criterio o volver a captura sin crear una Inspección. 

Resultado y retorno: Finaliza consulta sin datos. 

## FA-02 Consulta de solo lectura

Origen: paso 5. Condición: El Usuario tiene autorización de consulta y no de edición. 

FA-02.1. El sistema muestra la matriz autorizada. 

FA-02.2. No presenta acciones de edición o guardado. 

Resultado y retorno: Continúa en consulta o finaliza al volver. 

## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 1. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Edición no permitida

Origen: paso 6. Condición: El Formulario está actualmente INACTIVO o la edición no está autorizada. 

FE-02.1. El sistema conserva la consulta histórica e impide iniciar modificación. 

FE-02.2. Permanece en Resumen. 

## FE-03 Operación no confirmada

Origen: paso 3. Condición: No se obtiene confirmación de consultar el Resumen. 

FE-03.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-03.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

La columna corresponde a Hora operativa real. 

No se presentan guardados locales como sincronizados por el mero hecho de consultarlos. 

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-003|FE-01, RN-020, RS-003|
|MSG-030|FE-02, RN-028|

<!-- pdf p.172 -->
|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-031|5.0.1|
|MSG-|Criterios de aceptación del|
|070|caso de uso|
|MSG-|Criterios de aceptación del|
|071|caso de uso|

## 18. Postcondiciones

Exitosa: Se presenta la matriz de Preguntas y Horas reales del día; consultar no crea ni modifica Inspecciones. Editar una Hora delega en CU-CD-04. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_inspecciones · BC03|Consultar|Obtener Inspecciones del día y Horas<br>reales.|
|h_respuestas · BC03|Consultar|Obtener valores por Pregunta e Inspección.|
|ms_preguntas · BC02|Consultar|Identificar las filas.|
|config_formularios_sede<br>s · BC02|Consultar|Mantener el contexto territorial concreto.|
|ms_formularios · BC02|Consultar|Identificar Tipo y definición del control.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Restringir datos y selección de Tipos.|

## 20. Salidas

Conjunto consultado o estado sin datos correspondiente al criterio autorizado. 

Contexto, descripciones y valores de los registros recuperados; archivo filtrado cuando la función incluye exportación. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-016|El Resumen debe mostrar la Hora real, no etiquetas ficticias Hora01/Hora02.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

## 22. Criterios de aceptación

CA-BC03-02-001 [FP-01, RN-013, RN-014, RN-016]: Dado un Usuario con RESULTADOS_CONSULTAR y dos Horas guardadas del día y contexto, cuando abre Resumen del Día, entonces se presenta la matriz Pregunta–Hora real con los valores propios de cada Inspección. 

CA-BC03-02-002 [SF-01, FA-01]: Dado un Usuario con RESULTADOS_CONSULTAR y acceso al contexto y un día y contexto sin Inspecciones, cuando se abre el Resumen, entonces se presenta ausencia de registros sin crear Inspecciones. Mensaje MSG-070 en la vista de la operación: «No hay resultados registrados para el contexto y la fecha seleccionados.».

<!-- pdf p.173 -->
CA-BC03-02-003 [SF-02, FA-02]: Dado un Visualizador autorizado para el contexto, cuando consulta el Resumen, entonces se presenta la matriz sin acciones de edición. 

CA-BC03-02-004 [FE-01, RN-020, RS-003]: Dado un Usuario sin RESULTADOS_CONSULTAR, cuando solicita el Resumen, entonces se rechaza la lectura. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-BC03-02-005 [FE-02, RN-028]: Dado un Usuario con RESULTADOS_CONSULTAR y acceso al contexto y una Inspección de Formulario INACTIVO, cuando se intenta editar desde el Resumen, entonces se impide la edición conservando la consulta autorizada. Mensaje MSG-030 en la vista de la operación debajo del campo afectado: «El Formulario está inactivo y sus resultados son de solo lectura.». 

CA-BC03-02-006 [FE-02]: Dado un Usuario sin RESULTADOS_REGISTRAR, cuando intenta editar mediante solicitud directa, entonces se rechaza la escritura. Mensaje MSG003 en la vista de la operación debajo del campo afectado: «No tienes permiso para realizar esta acción.». 

CA-BC03-02-007 [FE-03]: Dado un Usuario con RESULTADOS_CONSULTAR y acceso al contexto y una consulta de Resumen que no obtuvo confirmación, cuando se recibe el fallo, entonces se conservan contexto y filtros sin presentar un éxito ni crear registros. Mensaje MSG-071 en la vista de la operación: «No se pudo cargar el Resumen del Día. Intenta nuevamente.». 

CA-BC03-02-008 [5.0.1]: Dado un Usuario con vista autorizada pero sin asignaciones vigentes que no es Administrador, cuando abre el Resumen, entonces ingresa sin recibir datos operativos. Mensaje MSG-031 en la vista de la operación: «No tienes un alcance de datos vigente asignado. Solicita su configuración al Administrador de APUNTASA». 

Criterios compartidos definidos en el caso coordinador: CA-CD-04-005. Se aplican a los flujos y reglas indicados en Cobertura; no se repite su definición en este caso de uso. 

## Cobertura

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-BC03-02-001; CA-CD-04-005|
|SF-01 — Día sin registros|CA-BC03-02-002|
|SF-02 — Consulta de solo lectura|CA-BC03-02-003|
|FA-01 — Día sin registros|CA-BC03-02-002|
|FA-02 — Consulta de solo lectura|CA-BC03-02-003|
|FE-01 — Autorización o alcance no<br>vigente|CA-BC03-02-004|
|FE-02 — Edición no permitida|CA-BC03-02-005; CA-BC03-02-006|
|FE-03 — Operación no confirmada|CA-BC03-02-007|
|5.0.1|CA-BC03-02-008|
|RN-013|CA-BC03-02-001|
|RN-014|CA-BC03-02-001|
|RN-016|CA-BC03-02-001|

<!-- pdf p.174 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RN-020|CA-BC03-02-004|
|RN-028|CA-BC03-02-005|
|RS-003|CA-BC03-02-004|
|RN-041|CA-CD-04-003|

## 23. Referencias cruzadas

CU relacionados: CU-BC03-01, CU-CD-04. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de Flujo: CU-BC03-02 — Consultar Resumen del Día 

|**Condición de rama**|**Desenlace**|
|---|---|
|**Acceso o datos no**<br>**autorizados**|**Impedir consulta o edición no autorizada sin ampliar el alcance.**|
|**Día sin Inspecciones**|**Mostrar Resumen sin registros, sin crear Inspecciones.**|
|**Fallo de consulta**|**Conservar filtros; permitir reintento de lectura.**|
|**Editar un día cerrado**|**Mantener solo consulta y mostrar MSG-078.**|
|**Editar Formulario inactivo**|**Mantener solo consulta y mostrar MSG-030.**|
|**Editar el día actual con**<br>**permiso**|**Recuperar la misma Inspección mediante CU-CD-04; validar escritura en el CU**<br>**coordinador.**|
