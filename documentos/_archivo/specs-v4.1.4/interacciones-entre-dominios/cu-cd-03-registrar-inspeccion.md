---
titulo: "CU-CD-03 — Registrar inspeccion"
tipo: interaccion
cu: CU-CD-03
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 59-65
---
# CU-CD-03 — Registrar inspeccion

## 4.2.1. CU-CD-03 — Registrar una Inspección

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-03 — Registrar una Inspección|
|2. Objetivo|Completar el registro de un control en el contexto autorizado, distinguiendo<br>la Inspección confirmada de una acción guardada localmente por<br>sincronizar.|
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
|6. Disparador|El Usuario accede a Ingreso de Resultados y solicita registrar una<br>inspección.|
|7. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|8. Entradas|Usuario y capacidad funcional requerida. Negocio, Planta/Sede, Categoría<br>cuando se usa como filtro, Proceso y Equipo. Tipo de Formulario,<br>Fecha/Hora y Respuestas del control.|

## 9. Secuencia de interacción

1. El Usuario solicita registrar Resultados. Seguridad NOVA determina la capacidad de acceso y registro; BC04 determina las combinaciones de datos con alcance vigente. 

2. BC01 proporciona Negocios, Sedes y cadena Categoría, Proceso y Equipo efectivos. El sistema presenta únicamente contexto disponible para el Usuario.

<!-- pdf p.60 -->
3. El Usuario selecciona contexto, Fecha y Tipo mediante CU-BC03-01. BC04 valida Negocio/Sede y Tipo; BC01 comprueba coherencia y efectividad. 

4. BC02 resuelve la aplicación concreta Formulario/Sede para Equipo, Negocio/Sede y Tipo. Devuelve cero, una o varias coincidencias de forma controlada. 

5. Con una coincidencia, BC02 proporciona Preguntas, opciones, orden, Unidad y rangos efectivos. Conserva la propiedad de esta definición; BC03 la consume para captura. 

6. El Usuario informa y guarda Respuestas mediante CU-BC03-01. BC03 valida datos e identidad temporal usando la definición de BC02 y el contexto de BC01. 

7. Seguridad NOVA y BC04 revalidan autorización y alcance antes de confirmar. BC03 no permite una segunda Inspección para Formulario/Sede + Fecha/Hora. 

8. Con datos válidos y conexión, BC03 conserva Inspección y Respuestas; BC05 conserva evidencia funcional del hecho y del Usuario responsable. 

9. El sistema informa el guardado confirmado y actualiza la Hora registrada y el Resumen. BC03 es propietario de los Resultados; otros BC no los sustituyen por su configuración. 

## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-030|La sincronización revalida y confirma la aplicación; en la misma Inspección<br>prevalece la última modificación realizada, conservando Hora operativa e<br>idempotencia.|
|RN-038|Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como<br>máximo un Formulario ACTIVO aplicable para la captura.|
|RN-040|La Inspección debe continuar asociándose al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

Seguridad NOVA no determina el alcance territorial. 

BC02 define el Formulario; BC03 registra los valores. 

La Inspección conserva la aplicación concreta y no solo el Tipo. 

## 11. Respuesta del sistema

La respuesta identifica si el objetivo quedó confirmado, permanece como guardado local, carece de datos consultables o no pudo completarse. Las validaciones se comunican en la vista asociada y conservan el contexto para corrección; no se muestran confirmaciones de éxito por el mero intento. 

## 12. Escenarios alternos y excepciones

## FA-01 Registro local

Origen: paso 8 del flujo principal. Condición: El Usuario guarda sin conexión con información local disponible.

<!-- pdf p.61 -->
FA-01.1. CU-BC06-02 conserva la acción y los datos validados localmente. 

FA-01.2. La interfaz distingue guardado local de confirmación. 

FA-01.3. La aplicación coordinada al recuperar conexión utiliza CU-CD-05. 

Resultado y retorno: Finaliza como guardado local, sin ejecutar confirmación online. 

## FA-02 Otra Inspección del contexto

Origen: paso 3 del flujo principal. Condición: El Usuario agrega otra Hora. 

FA-02.1. CU-BC03-01 recupera o prepara la Hora solicitada sin copiar Respuestas. 

FA-02.2. BC03 conserva unicidad antes de un nuevo guardado. 

Resultado y retorno: Retorna al paso 6. 

## FE-01 Autorización o alcance no vigente

Origen: paso 7 del flujo principal. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Resolución sin Formulario único

Origen: paso 4 del flujo principal. Condición: BC02 devuelve cero o varias coincidencias. 

FE-02.1. Con cero deja vacía la sección; con varias informa inconsistencia. No entrega captura utilizable ni crea Inspección. 

FE-02.2. Retorna a selección de contexto. 

## FE-03 Respuestas inválidas

Origen: paso 6 del flujo principal. Condición: Alguna Respuesta incumple reglas de captura. 

FE-03.1. BC03 no confirma el registro y la interfaz identifica el campo y la causa; el detalle de corrección corresponde a CU-BC03-01. 

FE-03.2. Retorna al paso 6. 

## FE-04 Operación no confirmada

Origen: paso 8 del flujo principal. Condición: No se obtiene confirmación de confirmar la Inspección. 

FE-04.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-04.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad.

<!-- pdf p.62 -->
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
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Delimitar los datos autorizados.|
|ms_negocios · BC01|Consultar / validar|Verificar el Negocio de la cadena.|
|ms_categorias_proceso ·<br>BC01|Consultar / validar|Verificar pertenencia del Proceso.|
|ms_procesos · BC01|Consultar / validar|Verificar Proceso efectivo.|
|ms_equipos · BC01|Consultar / validar|Verificar Equipo efectivo.|
|config_negocios_sedes ·<br>BC01|Consultar / validar|Verificar aplicación territorial.|
|ms_sedes · BC01|Consultar / validar|Verificar Planta/Sede efectiva.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia del<br>cambio confirmado|Agrupar la creación funcional, cuando<br>corresponda.|
|h_eventos_auditoria ·<br>BC05|Registrar evidencia<br>asociada|Identificar el objeto afectado, sin copiar<br>todas sus Respuestas.|

<!-- pdf p.63 -->
## 15. Referencias cruzadas internas

CU relacionados: CU-BC03-01, CU-BC03-02, CU-BC06-02, CU-CD-04, CU-CD-05. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7. 

Diagrama de secuencia asociado: CU-CD-03.puml, carpeta Capitulo_4.

<!-- pdf p.64 -->

![Diagrama/mockup — pág. 64](../assets/p064.png)


<!-- pdf p.65 -->
## Diagrama de Flujo: CU-CD-03 — Registrar una Inspección
