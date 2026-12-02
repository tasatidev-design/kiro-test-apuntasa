---
titulo: "CU-BC03-02 — Consultar resumen dia"
tipo: caso-de-uso
bc: APU-BC03
cu: CU-BC03-02
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 139-144
---
# CU-BC03-02 — Consultar resumen dia

## 5.3.2. CU-BC03-02 — Consultar Resumen del Día

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC03-02|
|2. Nombre|Consultar Resumen del Día|
|3. BC responsable|APU-BC03 — Registro Resultados|
|4. Objetivo|Consultar Preguntas y valores guardados del día mediante Horas reales y<br>recuperar la Inspección exacta elegida para edición.|
|5. Actor principal|Administrador, Editor o Visualizador para consultar; solo Administrador o<br>Editor autorizado puede editar.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC02 — Gestión Formularios;<br>APU-BC04 — Alcance Datos|
|7. Vista o proceso|Ingreso de Resultados / Resumen de Datos del Día / selector de Tipo /<br>Editar por Hora.|
|8. Disparador|El Usuario accede a Ingreso de Resultados y solicita consultar resumen del<br>día.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Fecha, Equipo, Tipo y Formulario/Sede del contexto consultado. Tipo<br>alternativo disponible en el selector del Resumen y Hora para recuperar.|

## 12. Flujo principal

1. El Usuario abre Resumen del Día desde el contexto de Ingreso de Resultados. El sistema comprueba autorización de consulta. 

2. El sistema conserva Negocio, Sede, Equipo, Tipo y Fecha seleccionados e identifica la aplicación concreta de Formulario. 

3. BC03 recupera las Inspecciones guardadas de ese día y contexto, junto con sus Respuestas. 

4. El sistema presenta una matriz de Preguntas en filas y Horas operativas reales en columnas. No reemplaza la Hora por etiquetas artificiales. 

5. El Usuario revisa los valores guardados. El sistema conserva la correspondencia de cada celda con su Pregunta e Inspección. 

6. El Usuario autorizado solicita editar una Hora. El sistema comprueba autorización de edición y que el Formulario no esté actualmente INACTIVO. 

7. El sistema recupera la misma Inspección en captura. El Usuario modifica sus valores mediante CU-BC03-01. 

8. Al retornar después de un guardado confirmado, el sistema actualiza la matriz con los valores de la misma Hora. La consulta no crea nuevos registros. 

## 13. Subflujos

SF-01. Día sin registros

<!-- pdf p.140 -->
SF-02. Consulta de solo lectura 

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

La columna corresponde a Hora operacional real. 

No se presentan guardados locales como sincronizados por el mero hecho de consultarlos.

<!-- pdf p.141 -->
## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Error o bloqueo — La<br>acción o los datos<br>solicitados ya no están<br>autorizados.|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al<br>alcance y comunica la restricción<br>funcional.|Finaliza la acción<br>intentada; permite<br>seleccionar un contexto<br>autorizado.|
|Error o bloqueo — El<br>Formulario está<br>actualmente INACTIVO<br>o la edición no está<br>autorizada.|El sistema conserva la consulta histórica e<br>impide iniciar modificación.|Permanece en Resumen.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de consultar el<br>Resumen.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

## 18. Postcondiciones

Exitosa: La información del criterio autorizado queda disponible para consulta o descarga cuando corresponda. Inspecciones, Respuestas, configuración y evidencia consultadas permanecen sin cambios por la lectura. 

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

<!-- pdf p.142 -->
|**ID**|**Aplicación**|
|---|---|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

## 22. Criterios de aceptación

CA-01. Dado dos Horas guardadas, cuando se abre Resumen, entonces se muestran ambas con sus valores independientes. 

CA-02. Dado un Visualizador, cuando consulta Resumen, entonces no dispone de acciones de edición. 

CA-03. Dado un día sin datos, cuando se consulta, entonces se informa ausencia sin crear registros. 

## 23. Referencias cruzadas

CU relacionados: CU-BC03-01, CU-CD-04. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC03-02.puml, carpeta Capitulo_5.

<!-- pdf p.143 -->

![Diagrama/mockup — pág. 143](../../../assets/p143.png)


<!-- pdf p.144 -->
## Diagrama de Flujo: CU-BC03-02 — Consultar Resumen del Día
