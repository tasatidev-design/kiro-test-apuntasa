---
titulo: "CU-CD-04 — Modificar inspeccion"
tipo: interaccion
cu: CU-CD-04
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 65-70
---
# CU-CD-04 — Modificar inspeccion

## 4.2.2. CU-CD-04 — Modificar una Inspección existente

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-04 — Modificar una Inspección existente|
|2. Objetivo|Recuperar los valores de una Inspección real y confirmar una modificación<br>autorizada sin duplicar la identidad ni imponer un límite de antigüedad de 30<br>días.|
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
|5. Iniciador|Usuario con autorización funcional de Seguridad NOVA y alcance vigente<br>en APUNTASA.|
|6. Disparador|El Usuario accede a Ingreso de Resultados y solicita modificar una<br>inspección existente.|
|7. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|

<!-- pdf p.66 -->
|**Elemento**|**Definición**|
|---|---|
|8. Entradas|Identidad de Inspección o Formulario/Sede + Fecha/Hora. Usuario,|
||capacidad, alcance y valores modificados de sus Preguntas.|

## 9. Secuencia de interacción

1. El Usuario solicita editar una Hora registrada desde captura o Resumen. Seguridad NOVA determina la capacidad de edición. 

2. BC03 identifica la Inspección existente por identidad y contexto y recupera sus Respuestas, conservando Hora operativa original. 

3. BC04 verifica alcance vigente para el contexto. BC01 permite interpretar la pertenencia operativa de la Inspección. 

4. BC02 informa el estado actual del Formulario. Si está INACTIVO no se habilita la modificación. 

5. El sistema presenta la Inspección recuperada y el Usuario modifica Respuestas mediante CU-BC03-01. 

6. BC03 verifica las reglas de Respuesta aplicables, unicidad y coherencia de la misma Inspección; Seguridad NOVA y BC04 revalidan autorización y alcance. 

7. BC03 conserva la modificación válida sin crear otra Inspección ni sustituir la Hora operativa por el momento del cambio. 

8. BC05 conserva evidencia de la modificación. El sistema informa actualización y recupera los valores actualizados en captura y Resumen. 

## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-024|Pregunta opcional sin respuesta no genera Respuesta vacía.|
|RN-038|Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como<br>máximo un Formulario ACTIVO aplicable para la captura.|
|RN-040|La Inspección debe continuar asociándose al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

No se aplica una restricción de antigüedad de 30 días. 

Editar no cambia la Fecha/Hora operativa ni la identidad de la Inspección. 

## 11. Respuesta del sistema

La respuesta identifica si el objetivo quedó confirmado, permanece como guardado local, carece de datos consultables o no pudo completarse. Las validaciones se comunican en la

<!-- pdf p.67 -->
vista asociada y conservan el contexto para corrección; no se muestran confirmaciones de éxito por el mero intento. 

## 12. Escenarios alternos y excepciones FA-01 Modificación local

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

<!-- pdf p.68 -->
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

Diagrama de secuencia asociado: CU-CD-04.puml, carpeta Capitulo_4.

<!-- pdf p.69 -->

![Diagrama/mockup — pág. 69](../assets/p069.png)


<!-- pdf p.70 -->
## Diagrama de Flujo: CU-CD-04 — Modificar una Inspección existente
