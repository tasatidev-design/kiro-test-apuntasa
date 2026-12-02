---
titulo: "CU-CD-05 — Sincronizar resultados offline"
tipo: interaccion
cu: CU-CD-05
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 75-82
---
# CU-CD-05 — Sincronizar resultados offline

## 4.2.3. CU-CD-05 — Sincronizar Resultados Offline

|**Elemento**|**Definición**|
|---|---|
|1. Código y nombre|CU-CD-05 — Sincronizar Resultados Offline|
|2. Objetivo|Completar el envío y evaluación de acciones guardadas sin conexión,<br>informando al Usuario si fueron aplicadas, rechazadas o ya procesadas y<br>evitando duplicación de Resultados.|

<!-- pdf p.76 -->
|**Elemento**|**Definición**|
|---|---|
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
|5. Iniciador|Administrador con acceso integral o Editor con alcance vigente;<br>ambos con RESULTADOS_REGISTRAR y autenticación vigente<br>para confirmar en servidor.|
|6. Disparador|Recuperación de conexión con acciones propias por sincronizar; el<br>Guardado sin conexión se ejecuta en CU-BC06-02.|
|7. Precondiciones|Conexión, autenticación vigente, RESULTADOS_REGISTRAR y acciones<br>propias conservadas con identidad y contenido. El servidor revalida<br>permiso, alcance y disponibilidad antes de aplicar; la recepción tardía no<br>reabre el día por RN-041.|
|8. Entradas|Acciones con accion_id conservado, Usuario, intención de<br>creación/modificación, contexto y Respuestas necesarias. Referencia al<br>Formulario/Sede y Fecha/Hora operativa y situación local de la acción.|

**_9. Secuencia de interacción — FP-01_** 

1. El sistema detecta recuperación de conexión con acciones locales. BC06 coordina la sincronización. 

2. BC06 identifica la acción y la Inspección afectada y conserva la identidad de reintento. Una acción ya procesada no se ejecuta nuevamente. 

3. Seguridad NOVA revalida la capacidad del Usuario. BC04 revalida alcance vigente; BC01 verifica coherencia y efectividad del contexto. 

4. BC02 valida aplicación de Formulario, estado y configuración necesaria para evaluar Preguntas, opciones y rangos.

<!-- pdf p.77 -->
5. BC03 verifica los datos y la identidad de la Inspección. Para la misma Inspección conserva la última modificación realizada y su trazabilidad, sin usar el orden de llegada como criterio de precedencia. 

6. Con validaciones cumplidas, BC03 registra o actualiza los Resultados conservando Hora operativa original. No crea una segunda Inspección por recibir una actualización. 

7. BC05 conserva la evidencia del cambio aplicado. BC06 conserva el resultado de procesamiento y su relación con la Inspección cuando corresponda. 

8. El sistema comunica APLICADA, RECHAZADA o DUPLICADA según el procesamiento. La interfaz actualiza la situación local y presenta motivos funcionales de rechazo. 

9. El sistema continúa con las demás acciones locales y actualiza cantidad de acciones por sincronizar, actividad y registros que requieren revisión. 

## 10. Reglas aplicables

|**Identificador**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora en<br>America/Lima, normalizada al minuto con segundos y fracciones<br>cero.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-030|Aplicación local de RN-030: ejecutar la condición de la Matriz<br>Consolidada de Reglas y comprobar sus criterios de aceptación en<br>este CU.|
|RN-038|Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como<br>máximo un Formulario ACTIVO aplicable para la captura.|
|RN-040|La Inspección debe continuar asociándose al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|
|RN-048|Aplicar la definición íntegra de RN-048 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|

Última modificación realizada y Hora operativa son datos distintos. 

No agregar estados locales a los resultados físicos. 

La repetición de una acción no produce otra aplicación. 

## 11. Respuesta del sistema

La respuesta identifica si el objetivo quedó confirmado, permanece como guardado local, carece de datos consultables o no pudo completarse. Las validaciones se comunican en la vista asociada y conservan el contexto para corrección; no se muestran confirmaciones de éxito por el mero intento. 

## 12. Escenarios alternos y excepciones FA-01 Acción repetida

Origen: paso 2 del flujo principal. Condición: La identidad de acción ya fue procesada. 

FA-01.1. BC06 reconoce DUPLICADA y no vuelve a ejecutar la modificación. 

FA-01.2. El sistema informa procesamiento previo sin afirmar una nueva aplicación.

<!-- pdf p.78 -->
Resultado y retorno: Continúa en el paso 9. 

## FA-02 Rechazo de revalidación

Origen: paso 3 del flujo principal. Condición: No se cumple autorización, alcance o una regla funcional vigente. 

FA-02.1. El sistema no aplica la acción y conserva RECHAZADA con motivo funcional correspondiente. 

FA-02.2. La interfaz conserva su referencia y muestra Requiere revisión. 

Resultado y retorno: Continúa en el paso 9 sin ejecutar pasos 5 a 7 para esa acción. 

## FE-01 Falla temporal de procesamiento

Origen: paso 6 del flujo principal. Condición: No se obtiene resultado confirmado del intento. 

FE-01.1. El sistema conserva acción e identidad para reintentar; no muestra Sincronizado ni genera otra Inspección por incertidumbre. 

FE-01.2. Finaliza el intento y permite reintento automático con conexión. 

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

<!-- pdf p.79 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|cat_unidades_medida ·<br>BC01|Consultar|Interpretar el valor numérico con su Unidad<br>efectiva.|
|config_usuarios_alcance<br>s · BC04|Consultar / validar|Comprobar alcance vigente al evaluar la<br>acción.|
|ms_equipos · BC01|Consultar / validar|Comprobar estructura efectiva.|
|config_negocios_sedes ·<br>BC01|Consultar / validar|Comprobar el par territorial.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia de<br>cambios aplicados|Agrupar cambios reales, no el error de<br>envío por sí mismo.|
|h_eventos_auditoria ·<br>BC05|Registrar evidencia<br>asociada|Conservar los objetos/campos funcionales<br>afectados.|

## 15. Referencias cruzadas internas

CU relacionados: CU-BC06-02, CU-CD-03, CU-CD-04, CU-BC03-01. La división de propiedad corresponde al Capítulo 3 y las reglas transversales al Capítulo 7. 

## 16. Criterios de aceptación

CA-CD-05-001 [FP-01, RN-010, RN-030, RN-038, RN-040, RS-012, RNF-007]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y acción propia nueva con instante confiable más reciente, autenticación vigente, permiso, alcance, contexto y captura que cumplen sus reglas, cuando se sincroniza, entonces se aplica una sola imagen completa y se conserva APLICADA, versión aplicada y Hora operativa original. 

CA-CD-05-002 [FA-01, RN-030, RNF-006, RNF-007]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y accion_id ya procesado, cuando se reenvía el mismo contenido, entonces se responde DUPLICADA con el resultado original sin ejecutar otra aplicación ni crear otra fila de procesamiento. 

CA-CD-05-003 [FA-02, RN-020, RS-003]: Dado una acción cuyo Usuario ya no tiene permiso de registro, cuando se revalida en servidor, entonces se conserva RECHAZADA sin aplicar la modificación. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-CD-05-004 [FA-02, RN-020]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una acción cuya combinación ya no está autorizada, cuando se revalida, entonces se conserva RECHAZADA y el contenido local permanece para revisión. Mensaje MSG-020 en la vista de la operación: «La selección no está dentro de tu alcance vigente.». 

CA-CD-05-005 [FA-02, RN-028]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una acción de un Formulario actualmente INACTIVO, cuando se revalida, entonces se conserva RECHAZADA sin alterar Resultados. Mensaje MSG-030 en la vista de la operación: «El Formulario está inactivo y sus resultados son de solo lectura.». 

CA-CD-05-007 [FE-01]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un intento que no obtiene respuesta confirmada, cuando se interrumpe la comunicación, entonces se conserva la acción sin declararla aplicada y queda disponible para reintentar. Mensaje MSG-058 en la vista de la

<!-- pdf p.80 -->
operación: «No se pudo completar la sincronización. Las capturas se conservan en este dispositivo. Intenta nuevamente cuando haya conexión.». 

CA-CD-05-008 [RN-030, 5.0.5, RNF-007]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una acción confiable anterior a la modificación aplicada, cuando se sincroniza, entonces se rechaza sin sustituir la versión vigente. Mensaje MSG-050 en la vista de la operación: «Existe una modificación posterior». 

CA-CD-05-009 [RN-030, 5.0.5, RNF-007]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y acciones de dispositivos distintos con igual instante confiable, cuando se intenta aplicar el empate, entonces se rechaza la sustitución automática. Mensaje MSG-051 en la vista de la operación: «Conflicto de modificación simultánea». 

CA-CD-05-010 [RN-030, 5.0.5, RNF-007]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y acciones del mismo dispositivo con igual instante confiable, cuando se comparan secuencias, entonces prevalece la secuencia mayor sin usar el orden de recepción. 

CA-CD-05-011 [5.0.5]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y valores del día actual revisados contra la versión actual y confirmados por el Usuario, cuando se procesa la nueva acción de revisión, entonces se utiliza otro accion_id vinculado al origen y el instante del servidor sin cambiar la Fecha/Hora operativa. 

CA-CD-05-012 [5.0.5]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y version_base de revisión distinta de la versión actual al aplicar, cuando se intenta confirmar, entonces se conserva la captura sin sobrescribir y se exige revisar la nueva versión. Mensaje MSG-052 en la vista de la operación: «La Inspección cambió durante la revisión. Revisa los valores actuales antes de confirmar». 

CA-CD-05-013 [5.0.5]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una Inspección del día actual inexistente al revisar y creada por otro Usuario antes de confirmar, cuando se intenta aplicar la revisión, entonces se recuperan sus valores actuales y se exige revisar nuevamente sin sobrescribirla. 

CA-CD-05-014 [8.4.1]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y acciones locales con sesión vencida, cuando se recupera conexión, entonces no se envían ni aplican hasta acreditar autenticación vigente; se conservan las capturas. 

CA-CD-05-015 [5.0.5]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una acción local aún no sincronizada del día actual rechazada que el Usuario corrige, cuando confirma el contenido corregido, entonces se genera otra accion_id vinculada a la anterior y se revalidan sus datos antes de aplicar.

<!-- pdf p.81 -->
## Cobertura

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-CD-05-001|
|FA-01 — Acción repetida|CA-CD-05-002|
|FA-02 — Rechazo de revalidación|CA-CD-05-003; CA-CD-05-004; CA-CD-05-005|
|FE-01 — Falla temporal de<br>procesamiento|CA-CD-05-007|
|5.0.5|CA-CD-05-008; CA-CD-05-009; CA-CD-05-010; CA-CD-05-011;<br>CA-CD-05-012; CA-CD-05-013; CA-CD-05-015|
|8.4.1|CA-CD-05-014|
|RN-010|CA-CD-05-001|
|RN-020|CA-CD-05-003; CA-CD-05-004|
|RN-028|CA-CD-05-005|
|RN-030|CA-CD-05-001; CA-CD-05-002; CA-CD-05-008; CA-CD-05-009;<br>CA-CD-05-010|
|RN-038|CA-CD-03-012; CA-CD-05-001|
|RN-039|CA-CD-03-012|
|RN-040|CA-CD-05-001|
|RNF-006|CA-CD-05-002|
|RNF-007|CA-CD-05-001; CA-CD-05-002; CA-CD-05-008; CA-CD-05-009;<br>CA-CD-05-010|
|RS-003|CA-CD-05-003|
|RS-012|CA-CD-05-001|
|6.2.2.4, FE-03|CA-CD-03-038|
|RNF-003, RS-001, 5.0.7|CA-CD-03-034-B|
|RNF-003|CA-CD-03-034-B|
|RS-001|CA-CD-03-034-B|
|RN-041|CA-BC06-02-004-C; CA-BC06-02-019|
|RN-048|CA-BC06-02-004-B; CA-BC06-02-004-C; CA-BC06-<br>02-019|
|RS-013|CA-CD-03-012|
|RN-026|CA-CD-03-038|

Diagrama de Flujo: CU-CD-05 — Sincronizar Resultados Offline 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Guardado local|Conservar datos e identidad local.|
|Fallo local|Mantener entradas; no mostrar guardado local.|
|Envío en curso|Conservar contenido hasta recibir resultado.|
|Aplicada|Mostrar Inspección, versión y hora operativa confirmadas.|
|Duplicada|Mostrar el resultado original; no volver a ejecutar.|
|Rechazada|Conservar contenido y habilitar tratamiento de revisión.|

<!-- pdf p.82 -->
|**Condición de rama**|**Desenlace**|
|---|---|
|Modificación posterior|Conservar el cambio rechazado sin reemplazar la versión vigente.|
|Empate|No sustituir datos. La revisión y nueva acción vinculada respetan el día operativo de<br>RN-041 y el alcance offline de RN-048.|
|Reloj no verificable|No atribuir prioridad al reloj civil; conservar datos.|
|Disposición|Conservar traza de la confirmación y no borrar mediciones aplicadas.|
|Sesión vencida según<br>Seguridad NOVA|Conservar cifradas las capturas sin procesar.|
|Fallo temporal|Misma accion_id; no mostrar Sincronizado.|
