---
titulo: "CU-CD-03 — Registrar inspeccion"
tipo: interaccion
cu: CU-CD-03
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 55-69
---
# CU-CD-03 — Registrar inspeccion

## 4.2.1. CU-CD-03 — Registrar una Inspección

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-03 — Registrar una Inspección|
|2. Objetivo|Completar el registro de un control en el contexto autorizado, distinguiendo<br>la Inspección confirmada de una acción guardada localmente por<br>sincronizar.|

<!-- pdf p.56 -->
|**Elemento**|**Definición**|
|---|---|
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
|6. Disparador|El Usuario solicita registrar una inspección en Ingreso de Resultados.|
|7. Precondiciones|Usuario autenticado con RESULTADOS_REGISTRAR; Administrador con<br>acceso integral o Editor con alcance vigente de Negocio/Sede/Tipo. Para<br>Guardar: día actual de RN-041 y Formulario activo. La captura local<br>consume la decisión de continuidad de Seguridad NOVA definida en 8.4.1.|
|8. Entradas|Usuario y capacidad funcional requerida. Negocio, Planta/Sede, Categoría<br>cuando se usa como filtro, Proceso y Equipo. Tipo de Formulario,<br>Fecha/Hora y Respuestas del control.|

**_9. Secuencia de interacción — FP-01_** 

1. El Usuario solicita registrar Resultados. Seguridad NOVA determina la capacidad de acceso y registro; BC04 determina las combinaciones de datos con alcance vigente. 

2. BC01 proporciona Negocios, Sedes y cadena Categoría, Proceso y Equipo efectivos. El sistema presenta únicamente contexto disponible para el Usuario. 

3. El Usuario selecciona contexto, Fecha y Tipo mediante CU-BC03-01. BC04 valida Negocio/Sede y Tipo; BC01 comprueba coherencia y efectividad. 

4. BC02 resuelve la aplicación concreta Formulario/Sede para Equipo, Negocio/Sede y Tipo. Devuelve cero, una o varias coincidencias de forma controlada.

<!-- pdf p.57 -->
5. Con una coincidencia, BC02 proporciona Preguntas, opciones, orden, Unidad y rangos efectivos. Conserva la propiedad de esta definición; BC03 la consume para captura. 

6. El Usuario informa y guarda Respuestas mediante CU-BC03-01. BC03 valida datos e identidad temporal usando la definición de BC02 y el contexto de BC01. 

7. Seguridad NOVA y BC04 revalidan autorización y alcance antes de confirmar. BC03 no permite una segunda Inspección para Formulario/Sede + Fecha/Hora. 

8. Con datos válidos y conexión, BC03 conserva Inspección y Respuestas; BC05 conserva evidencia funcional del hecho y del Usuario responsable. 

9. El sistema informa el guardado confirmado y actualiza la Hora registrada y el Resumen. BC03 es propietario de los Resultados; otros BC no los sustituyen por su configuración. 

## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora en<br>America/Lima, normalizada al minuto con segundos y fracciones<br>cero.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-030|Aplicación local de RN-030: ejecutar la condición de la Matriz<br>Consolidada de Reglas y comprobar sus criterios de aceptación en<br>este CU.|
|RN-038|Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como<br>máximo un Formulario ACTIVO aplicable para la captura.|
|RN-040|La Inspección debe continuar asociándose al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|
|RN-041|Aplicar la definición íntegra de RN-041 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-042|Aplicar la definición íntegra de RN-042 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|

Seguridad NOVA no determina el alcance territorial. 

BC02 define el Formulario; BC03 registra los valores. 

La Inspección conserva la aplicación concreta y no solo el Tipo. 

## 11. Respuesta del sistema

La respuesta identifica si el objetivo quedó confirmado, permanece como guardado local, carece de datos consultables o no pudo completarse. Las validaciones se comunican en la vista asociada y conservan el contexto para corrección; no se muestran confirmaciones de éxito por el mero intento. 

## 12. Escenarios alternos y excepciones

## FA-01 Registro local

Origen: paso 8 del flujo principal. Condición: El Usuario guarda sin conexión con información local disponible.

<!-- pdf p.58 -->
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

<!-- pdf p.59 -->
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
|cat_negocios · BC01|Consultar / validar|Verificar el Negocio de la cadena.|
|ms_categorias_proceso ·<br>BC01|Consultar / validar|Verificar pertenencia del Proceso.|
|ms_procesos · BC01|Consultar / validar|Verificar Proceso efectivo.|
|ms_equipos · BC01|Consultar / validar|Verificar Equipo efectivo.|
|config_negocios_sedes ·<br>BC01|Consultar / validar|Verificar aplicación territorial.|
|Sedes (referencia<br>externa) · BC01|Consultar / validar|Verificar Planta/Sede efectiva.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia del<br>cambio confirmado|Agrupar la creación funcional.|
|h_eventos_auditoria ·<br>BC05|Registrar evidencia<br>asociada|Identificar el objeto afectado, sin copiar<br>todas sus Respuestas.|

## 15. Referencias cruzadas internas

CU relacionados: CU-BC03-01, CU-BC03-02, CU-BC06-02, CU-CD-04, CU-CD-05. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7.

<!-- pdf p.60 -->
## 16. Criterios de aceptación

CA-CD-03-001 [CU-BC03-01/FP-01, CU-BC03-01/SF-03, RN-040, RS-001, CU-CD-03/FP01, RN-010, RS-015]: Dado Administrador o Editor con RESULTADOS_REGISTRAR, contexto ACTIVO, un Formulario aplicable y Respuestas completas que cumplen tipo, precisión y rangos, cuando confirma Guardar con conexión, entonces se conserva una Inspección de Formulario/Sede y Fecha/Hora y se actualiza la captura después de confirmar. Mensaje MSG-017 en la vista de la operación: «Resultados guardados correctamente.». 

CA-CD-03-002 [CU-BC03-01/SF-01, RN-017, RN-035, RN-037]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y contexto autorizado con un Formulario ACTIVO aplicable, cuando se selecciona Equipo y Tipo, entonces se resuelve Formulario/Sede sin solicitar Nombre del Formulario como nivel de captura. 

CA-CD-03-003 [CU-BC03-01/SF-01, RN-011, RN-012, RS-002]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y el Formulario/Sede seleccionado, cuando se navega a una Hora sin Inspección, entonces se presenta la misma estructura con campos vacíos sin crear una Inspección ni copiar valores. Mensaje MSG-018 en la vista de la operación: «No hay resultados guardados para esta Fecha y Hora.». 

CA-CD-03-004 [CU-BC03-01/SF-04, CU-BC03-01/FA-01, RN-015, CU-CD-03/FA-02, RN010]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y el contexto y estructura seleccionados, cuando se prepara Nueva Inspección para otra Fecha/Hora, entonces se presenta la captura de esa identidad sin crear filas hasta un Guardado confirmado. 

CA-CD-03-005 [CU-BC03-01/FA-02, RN-013]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y valores diferentes guardados en dos Horas del mismo día, cuando se vuelve a la primera Hora, entonces se recuperan exclusivamente sus valores propios. 

CA-CD-03-006 [CU-BC03-01/FA-02, RN-014]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y Inspecciones de igual Hora en dos Fechas, cuando se cambia entre ambas Fechas, entonces se recuperan los valores de cada Fecha. 

CA-CD-03-007 [CU-BC03-01/SF-05, CU-BC03-01/FA-04, CU-CD-03/FA-01]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y contexto y definición locales disponibles y captura permitida por Seguridad NOVA, cuando se guarda sin conexión, entonces se conserva la captura local sin atribuir confirmación al servidor. Mensaje MSG-019 en la vista de la operación: «Captura guardada en este dispositivo. Por sincronizar.». 

CA-CD-03-008 [CU-BC03-01/FA-05]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y el contexto de captura y una Fecha seleccionados, cuando se abre Resumen del Día, entonces se presenta el Resumen del mismo contexto mediante CU-BC03-02 sin crear una Inspección por navegar.

<!-- pdf p.61 -->
CA-CD-03-009 [CU-BC03-01/FE-01, RN-020, RS-003, RN-SEG-001, RN-SEG-002, RNF004, CU-CD-03/FE-01, CU-CD-04/FE-01]: Dado un Usuario sin RESULTADOS_REGISTRAR, cuando intenta guardar incluso mediante solicitud directa, entonces se deniega la escritura en ese intento. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-CD-03-010 [CU-BC03-01/FE-01, RN-020]: Dado un Editor cuya combinación de Negocio, Sede y Tipo fue retirada, cuando intenta guardar o consultar después del retiro, entonces no se devuelven ni confirman datos de esa combinación desde esa validación. Mensaje MSG-020 en la vista de la operación: «La selección no está dentro de tu alcance vigente.». 

CA-CD-03-011 [CU-BC03-01/FE-02, RN-FOR-001, RS-013, CU-CD-03/FE-02, RN-038, RN039]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y cero Formularios ACTIVOS aplicables, cuando se selecciona el contexto, entonces la captura permanece vacía sin registro habilitado. Mensaje MSG-021 en la vista de la operación: «No existe un Formulario activo aplicable al contexto seleccionado.». 

CA-CD-03-012 [CU-BC03-01/FE-02, RN-038, RN-039, RS-013, CU-CD-03/FE-02]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y más de un Formulario ACTIVO aplicable, cuando se selecciona el contexto, entonces se bloquea la captura sin elegir arbitrariamente una definición. Mensaje MSG-022 en la vista de la operación: «Existe más de un Formulario activo aplicable. La captura no está disponible.». 

CA-CD-03-013 [CU-BC03-01/SF-02, CU-BC03-01/FE-03, RN-023, RN-VAL-001, RN-VAL002, CU-BC06-02/FE-01]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una Pregunta visible y ACTIVA obligatoria con valor vacío o texto compuesto solo por espacios, cuando se solicita Guardar, entonces se bloquea el Guardado y se señala esa Pregunta debajo del campo. Mensaje MSG-023 en la vista de la operación: «Completa esta Pregunta.». 

CA-CD-03-014 [CU-BC03-01/FE-03, RN-DEC-001, RN-DEC-002]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una Numérica con decimales igual a 0, 1 o 2 y entrada que excede esa cantidad, cuando se solicita Guardar, entonces se rechaza el valor sin redondearlo y se conserva para corrección. Mensaje MSG-024 en la vista de la operación: «El valor admite como máximo {decimales} decimales.». 

CA-CD-03-015 [CU-BC03-01/FE-03, RN-026]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un valor numérico fuera del Rango de Valor configurado, cuando se solicita Guardar, entonces se bloquea el Guardado señalando el campo. Mensaje MSG-025 en la vista de la operación: «El valor debe estar entre {mínimo} y {máximo} del Rango de Valor.». 

CA-CD-03-016 [RN-027]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y un valor dentro de Valor, fuera de Especificación y sin texto personalizado, cuando solicita Guardar, entonces confirma la captura si las restantes

<!-- pdf p.62 -->
Preguntas obligatorias, tipos y precisión se cumplen, mostrando MSG-026 debajo del campo como advertencia no bloqueante. Mensaje MSG-026: «El valor debe estar entre {mínimo} y {máximo} de Especificación.». 

CA-CD-03-017 [RN-007, RN-022]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un valor cero o igual a un límite efectivo que cumple los pares configurados y la precisión, cuando se guarda la Respuesta, entonces se admite el valor sin tratar cero como ausencia. 

CA-CD-03-018 [RN-007, RN-008]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo, una nueva captura del día actual sin Respuestas guardadas para esa Fecha/Hora y una Pregunta aplicada en varias Sedes, cuando carga la captura de una Sede, entonces utiliza la Unidad y Valor generales y sustituye solo Especificación por su par particular completo si está configurado. 

CA-CD-03-019 [RN-009, RN-025]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una Pregunta oculta, INACTIVA o Título/División, cuando se guarda una captura sin informarla, entonces no se exige Respuesta para ese elemento. 

CA-CD-03-020 [RN-024]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una Pregunta opcional que nunca recibió valor, cuando se guarda sin informarla, entonces no se genera una fila vacía en h_respuestas. 

CA-CD-03-021 [RN-024, RN-042]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo, una Respuesta opcional guardada y otra Respuesta vigente, cuando retira la opcional y confirma Guardar, entonces conserva su ID y límites aplicados con valor NULL y registra RETIRAR con auditoría anterior/nuevo; las demás Respuestas mantienen sus valores. 

CA-CD-03-022 [CU-BC03-01/FE-04, RS-004, RS-005]: Dado un Usuario con RESULTADOS_REGISTRAR y una Pregunta ajena al Formulario seleccionado, cuando solicita Guardar, entonces se rechaza la Respuesta y se conserva la entrada sin guardarla bajo otra Pregunta. Mensaje MSG-053 en la vista de la operación: «La Pregunta no pertenece al Formulario seleccionado. Actualiza la captura.». 

CA-CD-03-022-B [CU-BC03-01/FE-04, RS-004, RS-005]: Dado un Usuario con RESULTADOS_REGISTRAR y una opción ajena a la Pregunta seleccionada, cuando solicita Guardar, entonces se rechaza la Respuesta y se conserva la entrada sin sustituir la alternativa. Mensaje MSG-054 en la vista de la operación: «La opción seleccionada no pertenece a esta Pregunta. Revisa la respuesta.». 

CA-CD-03-023 [CU-BC03-01/FE-05, RN-010, RS-009]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un alta nueva para Formulario/Sede y Fecha/Hora ya existentes, cuando se confirma el alta, entonces se impide una segunda Inspección sin sobrescribir como registro nuevo. Mensaje MSG-027 en la vista de la operación: «Ya existe una Inspección para esa Fecha y Hora. Consulta su registro para editarlo.».

<!-- pdf p.63 -->
CA-CD-03-024 [CU-BC03-01/FE-06, 5.0.2]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y Fecha posterior a hoy determinado en America/Lima, cuando se solicita registrar o editar, entonces se impide la operación sobre la Fecha futura. Mensaje MSG-028 en la vista de la operación: «No se permite registrar ni editar una Fecha futura.». 

CA-CD-03-025 [CU-BC03-01/FE-07, CU-CD-03/FE-04, CU-CD-04/FE-04]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un Guardado sin resultado confirmado, cuando se pierde su confirmación, entonces se conserva la captura para verificar la misma operación sin mostrar éxito. Mensaje MSG-029 en la vista de la operación: «No se pudo confirmar el guardado. Se conservará la captura para verificar su resultado.». 

CA-CD-03-026 [RN-010, 5.0.2, RS-009]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un mismo Formulario aplicado en dos Sedes, cuando se guarda la misma Fecha/Hora en ambas, entonces cada Formulario/Sede conserva su propia Inspección. 

CA-CD-03-027 [RN-010, 5.0.2, RS-009]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y capturas de 08:00 y 08:03 del mismo Formulario/Sede y Fecha, cuando se confirman ambas, entonces se conservan identidades distintas normalizadas al minuto con segundos y fracciones cero. 

CA-CD-03-028 [5.0.1]: Dado un Visualizador con datos asignados y RESULTADOS_CONSULTAR, cuando abre una Hora registrada, entonces consulta los datos autorizados sin acciones Guardar ni Nueva Inspección. 

CA-CD-03-029 [5.0.1]: Dado un Usuario con permiso de vista y sin ninguna asignación vigente que no es Administrador, cuando abre Ingreso de Resultados, entonces ingresa sin datos operativos ni registro habilitado. Mensaje MSG-031 en la vista de la operación: «No tienes un alcance de datos vigente asignado. Solicita su configuración al Administrador de APUNTASA». 

CA-CD-03-030 [6.2.3.2]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una Respuesta de Texto de más de 1000 caracteres, cuando solicita Guardar, entonces se señala el campo que supera su longitud documentada, se conserva la entrada y no se confirma la operación. Mensaje MSG-055 en la vista de la operación: «El campo {nombre del campo} admite como máximo {longitud máxima} caracteres.». 

CA-CD-03-031 [6.2.2.4]: Dado un Administrador con acceso integral o un Editor autorizado y una Pregunta numérica con mensaje_fuera_rango no vacío cuyo valor incumple únicamente el Rango de Valor, cuando solicita Guardar, entonces se bloquea la captura y se muestra debajo del campo el mensaje estándar con los límites efectivos seguido del texto personalizado; se conservan los valores ingresados. Mensaje MSG-025 en la vista de la operación: «El valor debe estar entre {mínimo} y {máximo} del Rango de Valor.». 

CA-CD-03-031-B [RN-027, 6.2.2.4]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo, mensaje_fuera_rango con texto y un valor que solo incumple Especificación, cuando solicita Guardar cumpliendo las demás validaciones, entonces

<!-- pdf p.64 -->
confirma la captura y muestra MSG-026 con los límites efectivos y el complemento configurado una vez. Mensaje MSG-026: «El valor debe estar entre {mínimo} y {máximo} de Especificación.». 

CA-CD-03-031-C [RN-026, RN-027]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y un valor fuera de Valor y Especificación, cuando solicita Guardar, entonces rechaza la confirmación por Valor, conserva la entrada y muestra MSG-025 y MSG-026 con sus respectivos límites; muestra una sola vez el complemento si tiene texto. Mensaje MSG-025: «El valor debe estar entre {mínimo} y {máximo} del Rango de Valor.». Mensaje MSG-026: «El valor debe estar entre {mínimo} y {máximo} de Especificación.». 

CA-CD-03-032 [RN-DEC-004]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un valor registrado con la precisión permitida, cuando se recupera después de Guardar, entonces se conserva su precisión original sin redondeos de presentación aplicados al dato. 

CA-CD-03-033 [CU-BC03-01/FE-03, RS-006]: Dado un Usuario con 

RESULTADOS_REGISTRAR y una Respuesta cuya naturaleza no corresponde al tipo de Pregunta, cuando solicita Guardar, entonces se rechaza la Respuesta y se conserva la entrada sin poblar columnas de otro tipo. Mensaje MSG-056 en la vista de la operación: «El valor ingresado no corresponde al tipo de respuesta de esta Pregunta.». 

CA-CD-03-034 [RNF-003, RS-001, 5.0.7]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una Inspección nueva con sus Respuestas listas para Guardar, cuando el Guardado no puede completarse íntegramente, entonces no queda una Inspección parcialmente confirmada y se conserva la captura para verificar el resultado de esa misma operación antes de repetirla. Mensaje MSG-029 en la vista de la operación: «No se pudo confirmar el guardado. Se conservará la captura para verificar su resultado.». 

CA-CD-03-034-B [RNF-003, RS-001, 5.0.7]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una Inspección previamente confirmada, cuando el Guardado de una edición no logra completarse íntegramente, entonces la consulta conserva la versión y los valores previamente confirmados, la edición ingresada permanece recuperable y no se presenta una actualización parcial como éxito. Mensaje MSG-029 en la vista de la operación: «No se pudo confirmar el guardado. Se conservará la captura para verificar su resultado.». 

CA-CD-03-035 [RNF-001, RNF-002]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y la captura en pantalla amplia con valores ingresados, cuando se adapta a una presentación compacta, entonces se conservan contexto, Hora, valores, mensajes y acceso a las mismas acciones autorizadas sin alterar la captura. 

CA-CD-03-036 [CU-BC03-01/FA-02, RNF-001]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y cambios de captura sin guardar, cuando el Usuario intenta cambiar de contexto y confirma su descarte, entonces se retiran únicamente los cambios locales no guardados antes de navegar. Mensaje MSG-002 en la vista de la operación: «¿Deseas descartar los cambios sin guardar?».

<!-- pdf p.65 -->
CA-CD-03-037 [CU-BC03-01/FA-02, RNF-001]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y cambios de captura sin guardar y el diálogo de descarte abierto, cuando el Usuario decide continuar editando, entonces se conserva la captura y no se cambia de contexto. Mensaje MSG-002 en la vista de la operación: «¿Deseas descartar los cambios sin guardar?». 

CA-CD-03-038 [RN-026, 6.2.2.4]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo, mensaje_fuera_rango NULL, vacío o de espacios y un valor fuera de Valor, cuando solicita Guardar, entonces bloquea la confirmación y muestra MSG-025 sin complemento vacío. Mensaje MSG-025: «El valor debe estar entre {mínimo} y {máximo} del Rango de Valor.». 

FE-03 utiliza los criterios de validación de Respuestas de CU-BC03-01 identificados en Cobertura. Sus condiciones y mensajes se definen una sola vez en ese caso de uso. 

## Cobertura

CA-CD-03-040 [RN-024]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una captura sin ninguna Respuesta válida, cuando solicita Guardar, entonces impide crear o vaciar la Inspección, conserva el último estado confirmado y muestra MSG-079; los títulos no cuentan como Respuesta. Mensaje MSG-079: «Ingresa al menos una Respuesta válida para guardar la Inspección.». 

CA-CD-03-041 [RN-042]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una nueva Respuesta numérica dentro de Valor que cumple obligatoriedad y precisión, cuando confirma Guardar, entonces conserva los cuatro límites efectivos del primer registro; guarda ambos límites de Especificación en NULL cuando ese par no está configurado. 

CA-CD-03-021-B [RN-024, RN-042]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una Respuesta opcional retirada con identidad y límites conservados en el día actual, cuando vuelve a responder y guarda, entonces reutiliza la misma fila y límites originales sin crear otra Respuesta. 

CA-CD-03-038-B [RN-027, 6.2.2.4]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo, mensaje_fuera_rango NULL, vacío o de espacios y un valor dentro de Valor pero fuera de Especificación, cuando solicita Guardar cumpliendo los demás controles, entonces confirma con MSG-026 sin complemento vacío. Mensaje MSG-026: «El valor debe estar entre {mínimo} y {máximo} de Especificación.». 

CA-CD-03-042 [RN-041]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una Fecha anterior al día actual del servidor en America/Lima, cuando intenta una captura nueva, entonces impide crear la Inspección y muestra MSG-078; no habilita registro retroactivo. Mensaje MSG-078: «El día operativo está cerrado. Solo puede consultar los resultados.».

<!-- pdf p.66 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-CD-03-001|
|FA-01 — Registro local|CA-CD-03-007|
|FA-02 — Otra Inspección del contexto|CA-CD-03-004|
|FE-01 — Autorización o alcance no<br>vigente|CA-CD-03-009|
|FE-02 — Resolución sin Formulario<br>único|CA-CD-03-011; CA-CD-03-012|
|FE-03 — Respuestas inválidas|CA-CD-03-013; CA-CD-03-014; CA-CD-03-015; CA-CD-03-016;<br>CA-CD-03-033|
|FE-04 — Operación no confirmada|CA-CD-03-025|
|5.0.1|CA-CD-03-028; CA-CD-03-029|
|5.0.2|CA-CD-03-024; CA-CD-03-026; CA-CD-03-027|
|5.0.6|CA-CD-03-021|
|6.2.2.4|CA-CD-03-031, CA-CD-03-031-B, CA-CD-03-031-C|
|6.2.3.2|CA-CD-03-030|
|CU-BC03-01/FA-01|CA-CD-03-004|
|CU-BC03-01/FA-02|CA-CD-03-005; CA-CD-03-006; CA-CD-03-036; CA-CD-03-037|
|CU-BC03-01/FA-04|CA-CD-03-007|
|CU-BC03-01/FA-05|CA-CD-03-008|
|CU-BC03-01/FE-01|CA-CD-03-009; CA-CD-03-010|
|CU-BC03-01/FE-02|CA-CD-03-011; CA-CD-03-012|
|CU-BC03-01/FE-03|CA-CD-03-013; CA-CD-03-014; CA-CD-03-015; CA-CD-03-016;<br>CA-CD-03-033|
|CU-BC03-01/FE-04|CA-CD-03-022, CA-CD-03-022-B|
|CU-BC03-01/FE-05|CA-CD-03-023|
|CU-BC03-01/FE-06|CA-CD-03-024|
|CU-BC03-01/FE-07|CA-CD-03-025|
|CU-BC03-01/FP-01|CA-CD-03-001|
|CU-BC03-01/SF-01|CA-CD-03-002; CA-CD-03-003|
|CU-BC03-01/SF-02|CA-CD-03-013|
|CU-BC03-01/SF-03|CA-CD-03-001|
|CU-BC03-01/SF-04|CA-CD-03-004|
|CU-BC03-01/SF-05|CA-CD-03-007|
|CU-BC06-02/FE-01|CA-CD-03-013|
|CU-CD-03/FA-01|CA-CD-03-007|
|CU-CD-03/FA-02|CA-CD-03-004|
|CU-CD-03/FE-01|CA-CD-03-009|
|CU-CD-03/FE-02|CA-CD-03-011; CA-CD-03-012|
|CU-CD-03/FE-04|CA-CD-03-025|
|CU-CD-03/FP-01|CA-CD-03-001|

<!-- pdf p.67 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|CU-CD-04/FE-01|CA-CD-03-009|
|CU-CD-04/FE-04|CA-CD-03-025|
|RN-007|CA-CD-03-017; CA-CD-03-018|
|RN-008|CA-CD-03-018|
|RN-009|CA-CD-03-019|
|RN-010|CA-CD-03-001; CA-CD-03-004; CA-CD-03-023; CA-CD-03-026;<br>CA-CD-03-027; CA-CD-05-001|
|RN-011|CA-CD-03-003|
|RN-012|CA-CD-03-003|
|RN-013|CA-CD-03-005|
|RN-014|CA-CD-03-006|
|RN-015|CA-CD-03-004|
|RN-017|CA-CD-03-002|
|RN-020|CA-CD-03-009; CA-CD-03-010|
|RN-022|CA-CD-03-017|
|RN-023|CA-CD-03-013|
|RN-024|CA-CD-03-020; CA-CD-03-021|
|RN-025|CA-CD-03-019|
|RN-026|CA-CD-03-015; CA-CD-03-031-C; CA-CD-03-038|
|RN-027|CA-CD-03-016; CA-CD-03-031-B; CA-CD-03-031-C; CA-CD-03-<br>038-B|
|RN-028|CA-CD-04-002|
|RN-035|CA-CD-03-002|
|RN-037|CA-CD-03-002|
|RN-038|CA-CD-03-011; CA-CD-03-012; CA-CD-05-001|
|RN-039|CA-CD-03-011; CA-CD-03-012|
|RN-040|CA-CD-03-001; CA-CD-05-001|
|RN-DEC-001|CA-CD-03-014|
|RN-DEC-002|CA-CD-03-014|
|RN-DEC-004|CA-CD-03-032|
|RN-FOR-001|CA-CD-03-011|
|RN-SEG-001|CA-CD-03-009|
|RN-SEG-002|CA-CD-03-009|
|RN-VAL-001|CA-CD-03-013|
|RN-VAL-002|CA-CD-03-013|
|RNF-001|CA-CD-03-035; CA-CD-03-036; CA-CD-03-037|
|RNF-002|CA-CD-03-035|
|RNF-003|CA-CD-03-034; CA-CD-03-034-B|
|RNF-004|CA-CD-03-009|
|RS-001|CA-CD-03-001; CA-CD-03-034; CA-CD-03-034-B|
|RS-002|CA-CD-03-003|

<!-- pdf p.68 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RS-003|CA-CD-03-009|
|RS-004|CA-CD-03-022; CA-CD-03-022-B|
|RS-005|CA-CD-03-022; CA-CD-03-022-B|
|RS-006|CA-CD-03-033|
|RS-009|CA-CD-03-023; CA-CD-03-026; CA-CD-03-027|
|RS-013|CA-CD-03-011; CA-CD-03-012|
|RS-015|CA-CD-03-001|
|6.2.2.4, FE-03|CA-CD-03-038|
|RNF-003, RS-001, 5.0.7|CA-CD-03-034-B|
|RN-024|CA-CD-03-020; CA-CD-03-021; CA-CD-03-021-B;<br>CA-CD-03-040|
|RN-042|CA-CD-03-021; CA-CD-03-021-B; CA-CD-03-041|
|RN-030|CA-CD-05-001; CA-CD-05-002; CA-CD-05-008; CA-<br>CD-05-009; CA-CD-05-010|
|RNF-007|CA-CD-05-001; CA-CD-05-002; CA-CD-05-008; CA-<br>CD-05-009; CA-CD-05-010|
|RS-012|CA-CD-05-001|
|RNF-006|CA-CD-05-002|
|RN-041|CA-CD-03-042|

Diagrama de Flujo: CU-CD-03 — Registrar una Inspección 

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

<!-- pdf p.69 -->
