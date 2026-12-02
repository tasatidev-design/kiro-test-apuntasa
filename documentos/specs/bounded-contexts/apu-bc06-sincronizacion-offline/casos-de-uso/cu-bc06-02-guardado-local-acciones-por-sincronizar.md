---
titulo: "CU-BC06-02 — Guardado local acciones por sincronizar"
tipo: caso-de-uso
bc: APU-BC06
cu: CU-BC06-02
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 197-206
---
# CU-BC06-02 — Guardado local acciones por sincronizar

**5.6.1. CU-BC06-02 — Gestionar guardado local y acciones por sincronizar** 

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC06-02|
|2. Nombre|Gestionar guardado local y acciones por sincronizar|
|3. BC responsable|APU-BC06 — Sincronización Offline|
|4. Objetivo|Permitir al Usuario reconocer qué registros quedaron guardados<br>localmente, seguir su envío automático o manual y distinguir los aplicados<br>de los rechazados que requieren revisión.|
|5. Actor principal|Administrador con acceso integral o Editor con alcance vigente;<br>ambos con RESULTADOS_REGISTRAR y autenticación vigente<br>para confirmar en servidor.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC03 — Registro Resultados;<br>APU-BC04 — Alcance Datos|
|7. Vista o proceso|Ingreso de Resultados / indicador de conectividad y acciones por<br>sincronizar / lista de acciones.|
|8. Disparador|Guardar captura sin conexión; recuperación de conexión con<br>acciones por sincronizar.|
|9. Precondiciones|Administrador o Editor con RESULTADOS_REGISTRAR, contexto<br>propio autorizado disponible localmente y continuidad de captura<br>comunicada por Seguridad NOVA. El Guardado local y su<br>corrección cumplen RN-041 y RN-048; enviar acciones requiere<br>conexión, autenticación vigente y revalidación en servidor.|
|10. Autorizaciones y<br>alcance|Capacidades por acción: RESULTADOS_REGISTRAR. Se aplican<br>los roles de 5.0.1. En operaciones sobre Formularios y Resultados,<br>el Administrador tiene acceso integral y los demás Usuarios<br>requieren una combinación vigente de Negocio + Sede + Tipo. Las<br>referencias de auditoría y de Usuario no conceden acceso.|
|11. Entradas y datos<br>requeridos|Contexto, Fecha/Hora, valores y naturaleza de la captura válida<br>localmente. Acciones locales existentes con el mismo accion_id por<br>reintento. Conectividad y resultados recibidos de evaluación: APLICADA,<br>RECHAZADA o DUPLICADA con motivo cuando corresponde.|

## 12. Flujo principal — FP-01

1. El Usuario se encuentra en captura con contexto y definición disponibles localmente. El sistema identifica si existe conexión.

<!-- pdf p.198 -->
2. Sin conexión, el Usuario registra o modifica Respuestas de una Inspección. El sistema conserva la misma Fecha/Hora operativa y valida la captura disponible. 

3. El Usuario selecciona Guardar. El sistema conserva localmente la acción y sus datos con identidad de reintento y trazabilidad de Usuario y modificación. 

4. El sistema informa guardado en el dispositivo y Por sincronizar. No lo presenta como un guardado confirmado en el servidor. 

5. El Usuario consulta o modifica la información local disponible. El sistema mantiene separadas las Inspecciones por contexto y Hora; conserva la modificación más reciente de la misma Inspección. 

6. Al recuperar conexión, el sistema identifica cambios por enviar e inicia automáticamente su sincronización mediante CU-CD-05. 

7. El sistema muestra actividad de Sincronizando y conserva los cambios hasta obtener resultado de cada acción. 

8. Para acciones aplicadas, el sistema muestra Sincronizado. Se conserva Hora operativa original aunque la modificación y el envío ocurran después. 

9. Una acción rechazada conserva su contenido y motivo en Requiere revisión. El Usuario autorizado puede corregir y emitir una nueva acción vinculada o confirmar el descarte con motivo; ninguna opción altera la medición aplicada ni omite la revalidación. 

10. Para acciones ya procesadas, el sistema informa esa situación y no ejecuta otra aplicación por repetir el envío. 

11. El sistema actualiza cantidad de cambios por sincronizar y registros que requieren revisión. El Usuario puede continuar operando según sus autorizaciones y la información disponible. 

## 13. Subflujos

SF-02. Falla temporal de sincronización 

Se ejecuta FA-02 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

SF-03. Modificar después de un guardado local 

Se ejecuta FA-03 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

## 14. Flujos alternos

## FA-02 Falla temporal de sincronización

Origen: paso 7. Condición: No se completa un intento de envío. 

FA-02.1. El sistema conserva acción y datos sin declararlos sincronizados. 

FA-02.2. Mantiene su identidad y comunica que puede reintentarse con conexión. 

Resultado y retorno: Retorna al paso 6 por recuperación automática.

<!-- pdf p.199 -->
## FA-03 Modificar después de un guardado local

Origen: paso 5. Condición: El Usuario realiza una modificación posterior de la misma Inspección. 

FA-03.1. El sistema recupera su información local y conserva Hora operativa original. 

FA-03.2. El Usuario cambia valores y guarda válidamente; el sistema conserva trazabilidad de la última modificación realizada. 

Resultado y retorno: Retorna al paso 3. 

## 15. Flujos de excepción

## FE-01 Captura local inválida

Origen: paso 3. Condición: Se incumple obligatoriedad, tipo, opción, precisión o rango evaluable. 

FE-01.1. El sistema muestra el error de captura y no declara guardado local correcto. Conserva entradas para corrección. 

FE-01.2. Retorna al campo afectado. 

## FE-02 Guardado local no completado

Origen: paso 3. Condición: No se confirma la conservación local de la acción y sus datos. 

FE-02.1. El sistema informa que los cambios no quedaron guardados localmente y no muestra Por sincronizar como si estuvieran conservados. 

FE-02.2. Permanece en captura para corregir o reintentar. 

## FE-03 Rechazo funcional

Origen: paso 9. Condición: La revalidación no permite aplicar una acción. 

FE-03.1. El sistema muestra el motivo y Requiere revisión; no elimina silenciosamente la referencia ni la declara aplicada. 

FE-03.2. Finaliza el intento para esa acción conservando su situación visible. 

## 16. Reglas de validación

Guardado local no equivale a sincronización confirmada. 

APLICADA, RECHAZADA y DUPLICADA son resultados distintos de los estados de presentación local. 

Los estados de presentación local no sustituyen el resultado original del servidor. 

La última modificación realizada de la misma Inspección prevalece sin cambiar Hora operativa. 

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-019|FP-01|
|MSG-049|FE-02|
|MSG-|Criterios de aceptación del|
|058|caso de uso|

<!-- pdf p.200 -->
|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-|Criterios de aceptación del|
|075|caso de uso|
|MSG-|Criterios de aceptación del|
|076|caso de uso|

## 18. Postcondiciones

Exitosa: Cada acción evaluada conserva un resultado distinguible y su relación con la Inspección cuando corresponde. La aplicación válida conserva última modificación realizada y Hora operativa; la repetición no ejecuta otra aplicación. 

No exitosa: No se muestra Sincronizado sin confirmación. Los cambios locales por confirmar y las referencias rechazadas se conservan con su situación visible; no se crea otra Inspección por reintentar. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_acciones_sincronizaci<br>on · BC06|Consultar resultado /<br>registrar solo cuando la<br>acción es recibida y<br>evaluada|Identificar acciones procesadas y su<br>resultado; antes de llegar al servidor la<br>acción por sincronizar no crea una fila en<br>esta entidad.|
|h_inspecciones · BC03|Consultar confirmación;<br>registrar/modificar<br>mediante CU-CD-05|Relacionar la acción con la Inspección<br>aplicada, sin declarar confirmación por el<br>solo guardado local.|
|h_respuestas · BC03|Consultar confirmación;<br>registrar/modificar<br>mediante CU-CD-05<br>cuando corresponda|Relacionar los valores realmente aplicados<br>al control.|
|config_formularios_sede<br>s · BC02|Consultar / validar|Mantener el contexto concreto de la<br>intención.|
|ms_preguntas · BC02|Consultar / validar|Aplicar las condiciones locales disponibles<br>sin inventar otra variable.|
|config_preguntas_numeri<br>cas · BC02|Consultar / validar|Utilizar rangos generales disponibles.|
|config_preguntas_sedes<br>· BC02|Consultar / validar|Utilizar visibilidad y Especificación<br>particular disponibles.|

## 20. Salidas

Situación local de los cambios y resultado de cada acción procesada. 

Última modificación aplicada a la misma Inspección con Hora operativa y trazabilidad conservadas; motivo funcional cuando la acción es rechazada. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora en<br>America/Lima, normalizada al minuto con segundos y fracciones cero.|
|RN-030|Aplicación local de RN-030: ejecutar la condición de la Matriz<br>Consolidada de Reglas y comprobar sus criterios de aceptación en<br>este CU.|
|RN-048|Aplicar la definición íntegra de RN-048 en la Matriz Consolidada de<br>Reglas y sus criterios de aceptación.|

<!-- pdf p.201 -->
## 22. Criterios de aceptación

CA-BC06-02-001 [FP-01]: Dado una captura local cuyo Usuario y contexto están identificados y cuya continuidad permite Seguridad NOVA, cuando se confirma Guardar sin conexión, entonces se conserva la imagen de Respuestas con accion_id, dispositivo, secuencia y contexto sin atribuir persistencia al servidor. Mensaje MSG-019 en la vista de la operación: «Captura guardada en este dispositivo. Por sincronizar.». 

CA-BC06-02-003 [SF-02, FA-02]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y un envío temporalmente fallido, cuando se recibe la falla, entonces se conservan los cambios locales sin mostrarlos sincronizados. Mensaje MSG-058 en la vista de la operación: «No se pudo completar la sincronización. Las capturas se conservan en este dispositivo. Intenta nuevamente cuando haya conexión.». 

CA-BC06-02-004 [RN-041, RN-048]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una captura propia local aún no sincronizada del día actual, cuando la corrige sin conexión, entonces conserva contexto, identidad, valores corregidos y límites originales como captura local, sin confirmar una escritura en servidor. 

CA-BC06-02-005 [FE-02]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y el dispositivo no puede conservar una nueva acción, cuando se solicita Guardar, entonces se conserva la entrada y las capturas anteriores sin declarar la nueva como guardada. Mensaje MSG-049 en la vista de la operación debajo del campo afectado: «No se pudo guardar en este dispositivo». 

CA-BC06-02-006 [FE-03]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una acción que recibe RECHAZADA y un motivo del servidor, cuando se procesa la respuesta, entonces se conserva su contenido en Requiere revisión con el motivo recibido sin modificar la medición aplicada. 

CA-BC06-02-007 [FP-01, 5.0.5]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y acciones locales y conectividad recuperada, cuando se acredita autenticación vigente, entonces se inicia sincronización automática mediante CU-CD-05 con revalidación de permisos y alcance. 

CA-BC06-02-008 [5.0.5]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una acción ya guardada con instante confiable, cuando se reinicia el dispositivo, entonces se conserva accion_id, contenido e instante original de esa acción. 

CA-BC06-02-009 [5.0.5]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una nueva captura sin referencia temporal verificable tras reiniciar, cuando se conserva localmente, entonces queda en Requiere revisión temporal sin asignarle prioridad por el reloj civil. 

CA-BC06-02-010 [5.0.5]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una captura propia en Requiere revisión temporal y autenticación vigente con conexión, cuando selecciona Revisar captura, entonces se presentan valores locales y actuales por Pregunta y versión del servidor sin aplicarlos automáticamente.

<!-- pdf p.202 -->
CA-BC06-02-011 [5.0.5]: Dado una captura local de otro Usuario, cuando se inicia sesión con una identidad distinta, entonces no se permite consultar, revisar, reenviar ni descartar ese contenido. 

CA-BC06-02-012 [8.4.1]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y valores ya escritos o capturas locales guardadas, cuando vence la sesión, entonces se conservan sin confirmar una operación en servidor. 

CA-BC06-02-013 [8.4.1]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y sesión vencida y Seguridad NOVA comunica que no permite nuevas capturas, cuando se intenta continuar capturando, entonces se bloquean nuevas modificaciones conservando lo escrito y solicitando autenticación. Mensaje MSG-075 en la vista de la operación: «Tu sesión ha vencido. Inicia sesión para continuar capturando. Los datos ingresados se conservan en este dispositivo.». 

CA-BC06-02-014 [8.4.1]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y sesión vencida y Seguridad NOVA permite la continuidad local, cuando se realiza una captura permitida, entonces se conserva localmente sin omitir la autenticación vigente requerida antes de sincronizar. 

CA-BC06-02-015 [5.0.5]: Dado un Administrador con acceso integral o un Editor con RESULTADOS_REGISTRAR y alcance vigente y una captura local propia, cuando el Usuario confirma Descartar con motivo, entonces se registra su disposición sin eliminar ni modificar Resultados confirmados en servidor. 

CA-BC06-02-016 [5.0.5, 8.4.1]: Dado un Usuario con capturas locales y sesión vencida, cuando solicita sincronizar, entonces se exige autenticación vigente antes de enviar, se conservan capturas e identidades y después de autenticarse se revalidan permisos y alcance. Mensaje MSG-076 en la vista de la operación: «Tu sesión ha vencido. Inicia sesión para sincronizar. Las capturas se conservan en este dispositivo.». 

CA-BC06-02-017 [5.0.5, 5.0.7, 8.4.1]: Dado un Administrador o Editor con RESULTADOS_REGISTRAR y capturas locales propias conservadas, cuando vuelve a abrir la aplicación y se autentica con la misma identidad, entonces recupera contenido, contexto, identidad y situación de sus acciones; cada captura conserva su referencia temporal confiable o se presenta para revisión temporal cuando no es verificable, sin darse por sincronizada por reiniciar. 

CA-BC06-02-018 [5.0.7, 8.4.1]: Dado un Administrador o Editor con RESULTADOS_REGISTRAR, continuidad permitida por Seguridad y contexto autorizado disponible localmente con definición del Formulario y reglas efectivas de la Sede, cuando continúa una captura sin conexión, entonces utiliza las Preguntas, opciones, obligatoriedad, precisión, unidad y límites locales de ese contexto; mantiene separadas las capturas por Usuario, Sede e Inspección y no presenta otros contextos como disponibles por estar desconectado. 

Criterios compartidos definidos en el caso coordinador: CA-CD-03-013. Se aplican a los flujos y reglas indicados en Cobertura; no se repite su definición en este caso de uso.

<!-- pdf p.203 -->
## Cobertura

CA-BC06-02-019 [RN-041, RN-048]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una captura propia realizada dentro de su día con referencia temporal confiable y recibida después de las 00:00 en America/Lima, cuando sincroniza con autenticación vigente y revalidación del contexto, entonces aplica la captura conservando Fecha/Hora y límites originales, sin habilitar correcciones del día cerrado. 

CA-BC06-02-020 [RN-048]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo, modo sin conexión y contexto precargado autorizado, cuando utiliza APUNTASA offline, entonces la operación se limita a nueva captura de Ingreso de Resultados y corrección local aún no sincronizada del día; no ofrece operación offline de administración o análisis ni edición de datos sincronizados. 

CA-BC06-02-004-B [RN-048]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo, modo sin conexión y una Inspección ya sincronizada, cuando intenta modificar sus Respuestas offline, entonces impide la escritura y no crea una acción local de modificación ni cambia el Resultado. Mensaje: Para modificar resultados sincronizados, debes contar con conexión a Internet. 

CA-BC06-02-004-C [RN-041, RN-048]: Dado un Administrador con acceso integral o un Editor con asignación vigente de Negocio/Sede/Tipo, ambos con RESULTADOS_REGISTRAR y Formulario activo y una captura local de un día cerrado a las 00:00 en America/Lima, cuando intenta corregirla o reconfirmar otro contenido, entonces impide el cambio con MSG-078 y conserva el contenido original para su tratamiento sin reabrir el día. Mensaje MSG-078: «El día operativo está cerrado. Solo puede consultar los resultados.». 

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-BC06-02-001; CA-BC06-02-007|
|SF-02 — Falla temporal de<br>sincronización|CA-BC06-02-003|
|SF-03 — Modificar después de un<br>guardado local|CA-BC06-02-004|
|FA-02 — Falla temporal de<br>sincronización|CA-BC06-02-003|
|FA-03 — Modificar después de un<br>guardado local|CA-BC06-02-004|
|FE-01 — Captura local inválida|CA-CD-03-013; CA-CD-03-014; CA-CD-03-015; CA-CD-03-016;<br>CA-CD-03-022, CA-CD-03-022-B; CA-CD-03-030; CA-CD-03-<br>031, CA-CD-03-031-B, CA-CD-03-031-C; CA-CD-03-033|
|FE-02 — Guardado local no<br>completado|CA-BC06-02-005|
|FE-03 — Rechazo funcional|CA-BC06-02-006|
|5.0.5|CA-BC06-02-007; CA-BC06-02-008; CA-BC06-02-009; CA-<br>BC06-02-010; CA-BC06-02-011; CA-BC06-02-015|
|8.4.1|CA-BC06-02-012; CA-BC06-02-013; CA-BC06-02-014|

<!-- pdf p.204 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RN-010|CA-CD-03-001; CA-CD-03-023; CA-CD-03-026; CA-CD-03-027;<br>CA-CD-04-001|
|RN-020|CA-CD-03-009; CA-CD-03-010|
|RN-030|CA-BC06-02-004|
|RN-038|CA-CD-03-012|
|RN-039|CA-CD-03-012|
|RN-040|CA-CD-03-001|
|5.0.5, 8.4.1|CA-BC06-02-016|
|6.2.2.4, FE-03|CA-CD-03-038|
|RNF-003, RS-001, 5.0.7|CA-CD-03-034-B|
|5.0.5, 5.0.7, 8.4.1|CA-BC06-02-017|
|5.0.7, 8.4.1|CA-BC06-02-018|
|RN-048|CA-BC06-02-019|
|RN-048|CA-BC06-02-004; CA-BC06-02-004-B; CA-BC06-02-<br>004-C; CA-BC06-02-019; CA-BC06-02-020|
|RN-DEC-001|CA-CD-03-014|
|RN-DEC-002|CA-CD-03-014|
|RN-027|CA-CD-03-016; CA-CD-03-031-B; CA-CD-03-031-C|
|RS-004|CA-CD-03-022; CA-CD-03-022-B|
|RS-005|CA-CD-03-022; CA-CD-03-022-B|
|RNF-003|CA-CD-03-034-B|
|RS-001|CA-CD-03-001; CA-CD-03-034-B|
|RN-026|CA-CD-03-015; CA-CD-03-031-C; CA-CD-03-038|
|RS-009|CA-CD-03-023; CA-CD-03-026; CA-CD-03-027|
|RN-041|CA-BC06-02-004; CA-BC06-02-004-C; CA-BC06-<br>02-019; CA-CD-04-001|
|RS-006|CA-CD-03-033|
|RS-015|CA-CD-03-001|
|RS-013|CA-CD-03-012|
|RS-003|CA-CD-03-009|
|RN-SEG-001|CA-CD-03-009|
|RN-SEG-002|CA-CD-03-009|
|RNF-004|CA-CD-03-009|
|RN-023|CA-CD-03-013|
|RN-VAL-001|CA-CD-03-013|
|RN-VAL-002|CA-CD-03-013|
|RN-042|CA-CD-04-001|

## 23. Referencias cruzadas

CU relacionados: CU-BC03-01, CU-CD-05. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de flujo: CU-BC06-02 — Gestionar guardado local y acciones por sincronizar 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Guardado local|Conservar datos e identidad local.|

<!-- pdf p.205 -->
|**Condición de rama**|**Desenlace**|
|---|---|
|Fallo local|Mantener entradas; no mostrar guardado local.|
|Envío en curso|Conservar contenido hasta recibir resultado.|
|Aplicada|Mostrar Inspección, versión y hora operativa confirmadas.|
|Duplicada|Mostrar el resultado original; no volver a ejecutar.|
|Rechazada|Conservar contenido y habilitar tratamiento de revisión.|
|Modificación posterior|Conservar el cambio rechazado sin reemplazar la versión vigente.|
|Empate|No sustituir datos. La revisión y nueva acción vinculada respetan el día operativo de<br>RN-041 y el alcance offline de RN-048.|
|Reloj no verificable|No atribuir prioridad al reloj civil; conservar datos.|
|Disposición|Conservar traza de la confirmación y no borrar mediciones aplicadas.|
|Sesión vencida según<br>Seguridad NOVA|Conservar cifradas las capturas sin procesar.|
|Fallo temporal|Misma accion_id; no mostrar Sincronizado.|

<!-- pdf p.206 -->
