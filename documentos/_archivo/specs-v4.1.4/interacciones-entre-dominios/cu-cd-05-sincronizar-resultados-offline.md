---
titulo: "CU-CD-05 — Sincronizar resultados offline"
tipo: interaccion
cu: CU-CD-05
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 70-75
---
# CU-CD-05 — Sincronizar resultados offline

## 4.2.3. CU-CD-05 — Sincronizar Resultados Offline

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-05 — Sincronizar Resultados Offline|
|2. Objetivo|Completar el envío y evaluación de acciones guardadas sin conexión,<br>informando al Usuario si fueron aplicadas, rechazadas o ya procesadas y<br>evitando duplicación de Resultados.|
|3. BC participantes|Coordinador: APU-BC06 — Sincronización Offline. Participantes: APU-<br>BC01 — Estructura Operativa; APU-BC02 — Gestión Formularios; APU-<br>BC03 — Registro Resultados; APU-BC04 — Alcance Datos; APU-BC05 —<br>Auditoría Funcional. Seguridad NOVA es dependencia externa.|

## 4. Responsabilidad de cada BC

|**Participante**|**Dato propio y consumo**|
|---|---|
|APU-BC06 — Sincronización<br>Offline|Conserva identificación y resultado de acciones recibidas de<br>operación offline. Coordina aplicación e idempotencia sin sustituir<br>el modelo de Resultados.|
|APU-BC01 — Estructura<br>Operativa|Conserva la estructura operativa y sus relaciones; entrega<br>identidad, descripción y efectividad del contexto. No registra<br>Respuestas.|
|APU-BC02 — Gestión<br>Formularios|Conserva Formularios, Preguntas, opciones y aplicación por Sede;<br>entrega definición y parámetros para captura o consulta.|
|APU-BC03 — Registro<br>Resultados|Conserva Inspecciones y Respuestas; recupera valores por<br>Fecha/Hora y produce consultas, reportes e indicadores derivados.|
|APU-BC04 — Alcance Datos|Conserva las asignaciones y vigencias de alcance por Usuario,<br>Negocio/Sede y Tipo. Delimita datos sin conceder capacidades.|
|APU-BC05 — Auditoría<br>Funcional|Conserva operaciones y eventos de Auditoría Funcional de<br>cambios relevantes; no es fuente del valor operativo vigente.|
|Seguridad NOVA|Proporciona identidad y capacidad funcional. No administra<br>Formulario/Sede ni las vigencias de alcance APUNTASA.|

|**Elemento**|**Definición**|
|---|---|
|5. Iniciador|Usuario con autorización funcional de Seguridad NOVA y alcance vigente<br>en APUNTASA.|

<!-- pdf p.71 -->
|**Elemento**|**Definición**|
|---|---|
|6. Disparador|El Usuario accede a Ingreso de Resultados y solicita sincronizar resultados<br>offline.|
|7. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|8. Entradas|Acciones con accion_id conservado, Usuario, intención de<br>creación/modificación, contexto y Respuestas necesarias. Referencia al<br>Formulario/Sede y Fecha/Hora operacional y situación local de la acción.|

## 9. Secuencia de interacción

1. El sistema detecta recuperación de conexión con acciones locales o el Usuario solicita Sincronizar ahora. BC06 coordina la sincronización. 

2. BC06 identifica la acción y la Inspección afectada y conserva la identidad de reintento. Una acción ya procesada no se ejecuta nuevamente. 

3. Seguridad NOVA revalida la capacidad del Usuario. BC04 revalida alcance vigente; BC01 verifica coherencia y efectividad del contexto. 

4. BC02 valida aplicación de Formulario, estado y configuración necesaria para evaluar Preguntas, opciones y rangos. 

5. BC03 verifica los datos y la identidad de la Inspección. Para la misma Inspección conserva la última modificación realizada y su trazabilidad, sin usar el orden de llegada como criterio de precedencia. 

6. Con validaciones cumplidas, BC03 registra o actualiza los Resultados conservando Hora operativa original. No crea una segunda Inspección por recibir una actualización. 

7. BC05 conserva la evidencia del cambio aplicado. BC06 conserva el resultado de procesamiento y su relación con la Inspección cuando corresponda. 

8. El sistema comunica APLICADA, RECHAZADA o DUPLICADA según el procesamiento. La interfaz actualiza la situación local y presenta motivos funcionales de rechazo. 

9. El sistema continúa con las demás acciones locales y actualiza cantidad de acciones por sincronizar, actividad y registros que requieren revisión. 

## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-030|La sincronización revalida y confirma la aplicación; en la misma Inspección<br>prevalece la última modificación realizada, conservando Hora operativa e<br>idempotencia.|
|RN-038|Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como<br>máximo un Formulario ACTIVO aplicable para la captura.|
|RN-040|La Inspección debe continuar asociándose al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|

<!-- pdf p.72 -->
|**Identificador**|**Aplicación**|
|---|---|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

Última modificación realizada y Hora operativa son datos distintos. 

No agregar estados locales a los resultados físicos. 

La repetición de una acción no produce otra aplicación. 

## 11. Respuesta del sistema

La respuesta identifica si el objetivo quedó confirmado, permanece como guardado local, carece de datos consultables o no pudo completarse. Las validaciones se comunican en la vista asociada y conservan el contexto para corrección; no se muestran confirmaciones de éxito por el mero intento. 

## 12. Escenarios alternos y excepciones

## FA-01 Acción repetida

Origen: paso 2 del flujo principal. Condición: La identidad de acción ya fue procesada. 

FA-01.1. BC06 reconoce DUPLICADA y no vuelve a ejecutar la modificación. 

FA-01.2. El sistema informa procesamiento previo sin afirmar una nueva aplicación. 

Resultado y retorno: Continúa en el paso 9. 

## FA-02 Rechazo de revalidación

Origen: paso 3 del flujo principal. Condición: No se cumple autorización, alcance o una regla funcional vigente. 

FA-02.1. El sistema no aplica la acción y conserva RECHAZADA con motivo funcional correspondiente. 

FA-02.2. La interfaz conserva su referencia y muestra Requiere revisión. 

Resultado y retorno: Continúa en el paso 9 sin ejecutar pasos 5 a 7 para esa acción. 

## FA-03 Reintento manual

Origen: paso 1 del flujo principal. Condición: Existe conexión y quedan acciones sin confirmación. 

FA-03.1. El Usuario solicita Sincronizar ahora. 

FA-03.2. El sistema utiliza las mismas identidades y repite la evaluación de las acciones por confirmar. 

Resultado y retorno: Continúa en el paso 2. 

## FE-01 Falla temporal de procesamiento

Origen: paso 6 del flujo principal. Condición: No se obtiene resultado confirmado del intento. 

FE-01.1. El sistema conserva acción e identidad para reintentar; no muestra Sincronizado ni genera otra Inspección por incertidumbre. 

FE-01.2. Finaliza el intento y permite reintento automático o manual con conexión.

<!-- pdf p.73 -->
## 13. Postcondiciones

Exitosa: Cada acción evaluada conserva un resultado distinguible y su relación con la Inspección cuando corresponde. La aplicación válida conserva última modificación realizada y Hora operativa; la repetición no ejecuta otra aplicación. 

No exitosa: No se muestra Sincronizado sin confirmación. Los cambios locales por confirmar y las referencias rechazadas se conservan con su situación visible; no se crea otra Inspección por reintentar. 

## 14. Entidades involucradas

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_acciones_sincronizaci<br>on · BC06|Consultar / registrar<br>resultado de la acción<br>recibida|Reconocer la misma acción sin reaplicarla;<br>conservar resultado, motivo y referencia<br>cuando corresponda.|
|h_inspecciones · BC03|Registrar o modificar<br>según intención|Conservar una única Inspección de<br>Formulario/Sede + Fecha/Hora; consulta<br>previa de existencia.|
|h_respuestas · BC03|Registrar / modificar /<br>retirar respuesta<br>opcional|Conservar valores de la Inspección sin filas<br>opcionales vacías.|
|config_formularios_sede<br>s · BC02|Consultar / validar|Identificar la aplicación concreta utilizada.|
|ms_formularios · BC02|Consultar / validar|Identificar el control del Equipo y Tipo, sin<br>modificarlo por capturar.|
|ms_preguntas · BC02|Consultar / validar|Comprobar pertenencia, tipo y<br>obligatoriedad.|
|config_preguntas_numeri<br>cas · BC02|Consultar / validar|Obtener Unidad y ambos rangos<br>generales.|
|config_preguntas_sedes<br>· BC02|Consultar / validar|Obtener ocultamiento y overrides<br>aplicables.|
|config_preguntas_opcion<br>es · BC02|Consultar / validar|Aceptar solo una alternativa de la misma<br>Pregunta.|
|cat_unidades_medida ·<br>BC01|Consultar|Interpretar el valor numérico con su Unidad<br>efectiva.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Comprobar alcance vigente al evaluar la<br>acción.|
|ms_equipos · BC01|Consultar / validar|Comprobar estructura efectiva.|
|config_negocios_sedes ·<br>BC01|Consultar / validar|Comprobar el par territorial.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia de<br>cambios aplicados|Agrupar cambios reales, no el error de<br>envío por sí mismo.|
|h_eventos_auditoria ·<br>BC05|Registrar evidencia<br>asociada|Conservar los objetos/campos funcionales<br>afectados.|

## 15. Referencias cruzadas internas

CU relacionados: CU-BC06-02, CU-CD-03, CU-CD-04, CU-BC03-01. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7. 

Diagrama de secuencia asociado: CU-CD-05.puml, carpeta Capitulo_4.

<!-- pdf p.74 -->

![Diagrama/mockup — pág. 74](../assets/p074.png)


<!-- pdf p.75 -->
## Diagrama de Flujo: CU-CD-05 — Sincronizar Resultados Offline
