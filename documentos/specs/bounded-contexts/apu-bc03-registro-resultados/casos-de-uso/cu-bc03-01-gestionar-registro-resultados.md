---
titulo: "CU-BC03-01 — Gestionar registro resultados"
tipo: caso-de-uso
bc: APU-BC03
cu: CU-BC03-01
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 159-169
---
# CU-BC03-01 — Gestionar registro resultados

**5.3.1. CU-BC03-01 — Gestionar Registro de Resultados** 

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC03-01|
|2. Nombre|Gestionar Registro de Resultados|
|3. BC responsable|APU-BC03 — Registro Resultados|
|4. Objetivo|Seleccionar el control y su Fecha/Hora, ingresar valores válidos y<br>recuperar los de una Inspección existente, manteniendo independencia<br>temporal y diferenciando confirmación de guardado local.|
|5. Actor principal|Administrador, Editor o Visualizador para consulta; únicamente<br>Administrador o Editor para registrar o modificar Resultados.|

<!-- pdf p.160 -->
|**Elemento**|**Definición**|
|---|---|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC02 — Gestión Formularios; APU-BC04 — Alcance<br>Datos; APU-BC05 — Auditoría Funcional; APU-BC06 — Sincronización<br>Offline|
|7. Vista o proceso|Ingreso de Resultados / selector de contexto / área de captura / Nueva<br>Inspección / Guardar.|
|8. Disparador|El Usuario abre Ingreso de Resultados y consulta una Fecha/Hora, prepara<br>Nueva Inspección o solicita Guardar una captura o corrección autorizada.|
|9. Precondiciones|Usuario autenticado con RESULTADOS_CONSULTAR para<br>consultar; Administrador o Editor con RESULTADOS_REGISTRAR<br>para Guardar. Editor y Visualizador requieren alcance vigente de<br>Negocio, Sede y Tipo de Formulario asignado por Usuario; el<br>Administrador accede integralmente. La escritura exige Formulario<br>activo y día actual por RN-041; offline se limita por RN-048.|
|10. Autorizaciones y<br>alcance|Capacidades por acción: RESULTADOS_CONSULTAR,<br>RESULTADOS_REGISTRAR. Se aplican los roles de 5.0.1. En<br>operaciones sobre Formularios y Resultados, el Administrador tiene<br>acceso integral y los demás Usuarios requieren una combinación<br>vigente de Negocio + Sede + Tipo. Las referencias de auditoría y de<br>Usuario no conceden acceso.|
|11. Entradas y datos<br>requeridos|Negocio, Planta/Sede, Proceso y Equipo. Fecha operativa, Tipo, Hora real<br>y cantidad de Horas a mostrar. Valores Numérico, Texto o una opción, de<br>acuerdo con la Pregunta; datos existentes recuperados cuando<br>corresponda.|

**_12. Flujo principal — FP-01_** 

1. El Usuario abre Ingreso de Resultados. El sistema muestra las vistas y acciones autorizadas y recupera los Negocios disponibles por alcance vigente. 

2. El Usuario selecciona Negocio. El sistema recupera sus Sedes efectivas y autorizadas, limpia selecciones dependientes incompatibles y habilita Sede. 

3. El Usuario selecciona Sede. El sistema obtiene Categorías y Procesos disponibles para ese Negocio y dimensión territorial, sin convertir Sede en padre lógico de Categoría. 

4. El Usuario selecciona Proceso. El sistema presenta los Equipos efectivos de la cadena y no muestra combinaciones de otro Negocio. 

5. El Usuario selecciona Equipo. El sistema muestra los Tipos disponibles por alcance y configuración aplicable. 

6. El Usuario selecciona la Fecha de Inspección. Solo el día actual del servidor en America/Lima permite registro o edición; los anteriores se consultan y los futuros no admiten captura. 

7. El Usuario selecciona Tipo de Formulario. El sistema obtiene los Formularios ACTIVOS aplicables a Equipo, Negocio/Sede y Tipo. 

8. Si existe un único Formulario aplicable, el sistema conserva su aplicación Formulario/Sede. Con cero deja vacía la captura; con varios impide continuar por inconsistencia.

<!-- pdf p.161 -->
9. El sistema carga la estructura y el orden de Preguntas del Formulario. Aplica la Unidad general y la Especificación particular completa de la Sede cuando existe; en su ausencia utiliza la Especificación general. 

10. El sistema presenta las Horas operativas del contexto y sus indicadores de registro. No crea Inspecciones por mostrar Horas. 

11. El Usuario selecciona una Hora real. El sistema busca una Inspección de esa aplicación Formulario/Sede y Fecha/Hora. 

12. Si existe, el sistema recupera sus Respuestas; si no existe, presenta campos vacíos. No copia los valores de otra Hora o Fecha. 

13. El sistema presenta únicamente las Preguntas de captura efectivas. Título/División organiza la vista y una Pregunta oculta no exige Respuesta. 

14. El Usuario informa cada Respuesta conforme al tipo. Para una Pregunta numérica se admite la precisión configurada en decimales: 0 para Entero y 1 o 2 para Decimal; se utiliza punto como separador. 

15. Si se ingresan más cifras decimales que las permitidas por la Pregunta, el sistema muestra el error debajo del campo y no acepta el valor para Guardar. Conserva la captura para corrección sin redondear. 

16. El Usuario completa las Preguntas obligatorias y selecciona las opciones propias de cada Pregunta. El sistema no considera válido un texto obligatorio vacío o solo con espacios. 

17. El Usuario selecciona Guardar. El sistema comprueba autorización de registro o edición, alcance vigente y efectividad del contexto. 

18. El sistema valida obligatoriedad, tipo de dato, pertenencia de Preguntas y opciones, precisión configurada de cero, uno o dos decimales, Rango de Valor efectivo y al menos una Respuesta válida; su incumplimiento bloquea. Si solo se incumple Especificación efectiva, advierte y permite guardar cuando los demás controles se cumplen. 

19. El sistema comprueba la identidad Formulario/Sede + Fecha/Hora. Para registro nuevo no crea una segunda Inspección; para edición conserva la identidad de la existente. 

20. Con conexión y validación correcta, BC03 confirma la Inspección y sus Respuestas. Una Pregunta opcional vacía no genera una Respuesta vacía. 

21. BC05 conserva la evidencia funcional del registro o modificación. El sistema informa el guardado confirmado y actualiza el indicador de Hora y el Resumen. 

22. El Usuario puede continuar con otra Hora, consultar el Resumen o cambiar contexto. El sistema recupera siempre los valores propios de la selección y confirma el descarte si hay cambios sin guardar. 

## 13. Subflujos

SF-01. Seleccionar contexto, Fecha, Equipo, Tipo y Hora. 

Se ejecutan los pasos 1 a 12 de FP-01 sin crear Inspecciones por seleccionar contexto o navegar.

<!-- pdf p.162 -->
SF-02. Capturar y validar Respuestas. 

Se ejecutan los pasos 13 a 18 de FP-01 con las condiciones separadas de FE-03 y FE-04. SF-03. Registrar o modificar la misma Inspección. 

Se ejecutan los pasos 19 a 21 de FP-01; una Inspección existente conserva su identidad mediante FA-03. 

SF-04. Nueva Inspección y navegación por Fecha/Hora. 

Nueva Inspección sigue FA-01; cambiar Fecha u Hora sigue FA-02. 

SF-05. Guardado local y acceso al Resumen. 

Sin conexión se ejecuta FA-04; abrir Resumen sigue FA-05 y conserva el contexto. 

## 14. Flujos alternos

## FA-01 Nueva Inspección

Origen: paso 10. Condición: El Usuario agrega otra Fecha/Hora operativa dentro del contexto. 

FA-01.1. El sistema solicita una Hora válida con sus minutos reales y la Fecha correspondiente; no utiliza la hora técnica de guardado como sustituto. 

FA-01.2. El Usuario confirma la selección. Si no existe registro, el sistema presenta la misma estructura con valores vacíos. 

FA-01.3. Si la Hora ya tiene una Inspección, el sistema recupera la existente cuando la autorización y el estado del Formulario permiten editarla. 

FA-01.4. La selección no crea un registro: la creación ocurre solamente después de Guardar válidamente. 

Resultado y retorno: Retorna al paso 11. 

## FA-02 Cambiar Hora o Fecha

Origen: paso 11. Condición: El Usuario selecciona otra Hora o Fecha. 

FA-02.1. Si hay cambios sin guardar, el sistema solicita confirmación antes de descartarlos. 

FA-02.2. Si el Usuario decide continuar editando, mantiene captura y selección. 

FA-02.3. Si confirma el descarte, el sistema consulta la nueva Fecha/Hora y muestra sus valores o campos vacíos. 

Resultado y retorno: Retorna al paso 11 para Hora o al paso 6 para Fecha. 

## FA-03 Editar Inspección existente

Origen: paso 19. Condición: La Fecha/Hora seleccionada ya tiene Inspección. 

FA-03.1. El sistema recupera la misma identidad y sus Respuestas. 

FA-03.2. Si el Formulario está actualmente INACTIVO impide editar. 

FA-03.3. El Usuario autorizado modifica las Respuestas. El sistema conserva Hora operativa original y valida antes de confirmar.

<!-- pdf p.163 -->
Resultado y retorno: Retorna al paso 17; coordinación en CU-CD-04. 

## FA-04 Guardar sin conexión

Origen: paso 20. Condición: El dispositivo está sin conexión y dispone de contexto y configuración necesarios localmente. 

FA-04.1. El sistema ejecuta las validaciones funcionales disponibles localmente. 

FA-04.2. Conserva la acción y las Respuestas válidas como guardado local e informa que están por sincronizar. 

FA-04.3. El Usuario puede consultar y modificar la información local. Una modificación posterior mantiene la misma Hora operativa. 

FA-04.4. La recuperación de conexión inicia sincronización automática. 

Resultado y retorno: Finaliza como guardado local; continúa en CU-BC06-02 y CU-CD-05. 

## FA-05 Consultar Resumen

Origen: paso 22. Condición: El Usuario abre Resumen del Día. 

FA-05.1. El sistema conserva el contexto y solicita la matriz de Preguntas y Horas reales. 

FA-05.2. El Usuario consulta sus registros o solicita editar una Hora autorizada. 

Resultado y retorno: Continúa en CU-BC03-02 y retorna al paso 11 para edición. 

## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 17. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Formulario inexistente o ambiguo

Origen: paso 8. Condición: Se obtienen cero o varios Formularios aplicables. 

FE-02.1. Con cero, la sección queda vacía y no permite registrar. Con varios, se informa inconsistencia y no se elige arbitrariamente ninguno. No se crea Inspección. 

FE-02.2. Retorna a selección de contexto o Tipo. 

## FE-03 Respuesta inválida

Origen: paso 18. Condición: Falta un obligatorio, sobran decimales, se incumple un rango o no corresponde el tipo de Respuesta. 

FE-03.1. El sistema muestra el error debajo del campo, identifica el problema y bloquea Guardado. Conserva las demás entradas. 

FE-03.2. Retorna al campo afectado; nuevo Guardado vuelve a validar. 

## FE-04 Pregunta u Opción incompatible

Origen: paso 18. Condición: La Pregunta no pertenece al Formulario o la Opción no corresponde a esa Pregunta.

<!-- pdf p.164 -->
FE-04.1. El sistema rechaza la Respuesta incompatible y no la guarda bajo otra Pregunta. 

FE-04.2. Permanece en captura para recuperar configuración válida. 

## FE-05 Identidad temporal existente

Origen: paso 19. Condición: Un intento de registro nuevo coincide con una Inspección ya guardada. 

FE-05.1. El sistema impide duplicarla y recupera la situación existente cuando corresponde, sin confirmar la captura nueva por el intento. 

FE-05.2. Continúa por edición autorizada de la misma Inspección. 

## FE-06 Fecha futura

Origen: paso 6. Condición: La Fecha seleccionada es posterior a hoy. 

FE-06.1. El sistema indica el error y no permite registrar ni editar una Inspección futura. 

FE-06.2. Retorna al paso 6. 

## FE-07 Operación no confirmada

Origen: paso 20. Condición: No se obtiene confirmación de guardar los Resultados. 

FE-07.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-07.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

En este ámbito se aplican Valor obligatorio, Especificación opcional y Unidad general común; RN-007, RN-008, RN-026 y RN-027 y la sección 7.3.4 precisan límites, contención, bloqueo y advertencia. 

Cero es válido si cumple los rangos. 

Preguntas ocultas, INACTIVAS o Título/División no participan en obligatoriedad. 

Navegar no crea, modifica, copia ni elimina Inspecciones. 

La edición de datos históricos se permite para cualquier Resultado registrado, con autorización y Formulario activo. 

El seguimiento presenta las Horas y los Resultados efectivamente registrados para el contexto y día consultados. 

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-017|FP-01, SF-03, RN-040, RS-001|
|MSG-018|SF-01, RN-011, RN-012, RS-<br>002|
|MSG-019|SF-05, FA-04|

<!-- pdf p.165 -->
|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-003|FE-01, RN-020, RS-003, RN-<br>SEG-001, RN-SEG-002, RNF-<br>004|
|MSG-020|FE-01, RN-020|
|MSG-021|FE-02, RN-FOR-001, RS-013|
|MSG-022|FE-02, RN-038, RN-039, RS-<br>013|
|MSG-023|SF-02, FE-03, RN-023, RN-<br>VAL-001, RN-VAL-002|
|MSG-024|FE-03, RN-DEC-001, RN-DEC-<br>002|
|MSG-025|FE-03, RN-026|
|MSG-026|FE-03, RN-027|
|MSG-027|FE-05, RN-010, RS-009|
|MSG-028|FE-06, 5.0.2|
|MSG-029|FE-07|
|MSG-030|RN-028|
|MSG-031|5.0.1|
|MSG-002|FA-02, RNF-001|
|MSG-078|Condiciones transversales;<br>criterios de aceptación|
|MSG-079|Condiciones transversales;<br>criterios de aceptación|

## 18. Postcondiciones

Exitosa: La Inspección y sus Respuestas válidas quedan confirmadas para la aplicación Formulario/Sede y Fecha/Hora. La modificación conserva identidad y Hora operativa; un guardado local se identifica separadamente de la confirmación online. 

No exitosa: Una validación fallida no crea una Inspección confirmada ni modifica parcialmente sus Respuestas. Se conservan los valores para corregir; un resultado no conocido se recupera antes de repetir el Guardado. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_inspecciones · BC03|Registrar o modificar<br>según intención|Conservar una única Inspección de<br>Formulario/Sede + Fecha/Hora; consulta<br>previa de existencia.|
|h_respuestas · BC03|Registrar / modificar /<br>retirar respuesta<br>opcional|Conservar valores de la Inspección sin filas<br>opcionales vacías.|
|config_formularios_sede<br>s · BC02|Consultar / validar|Identificar la aplicación concreta utilizada.|
|ms_formularios · BC02|Consultar / validar|Identificar el control del Equipo y Tipo, sin<br>modificarlo por capturar.|
|ms_preguntas · BC02|Consultar / validar|Comprobar pertenencia, tipo y<br>obligatoriedad.|

<!-- pdf p.166 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|config_preguntas_numeri<br>cas · BC02|Consultar / validar|Obtener Unidad y ambos rangos<br>generales.|
|config_preguntas_sedes<br>· BC02|Consultar / validar|Obtener ocultamiento y overrides<br>aplicables.|
|config_preguntas_opcion<br>es · BC02|Consultar / validar|Aceptar solo una alternativa de la misma<br>Pregunta.|
|cat_unidades_medida ·<br>BC01|Consultar|Interpretar el valor numérico con su Unidad<br>efectiva.|

## 20. Salidas

Inspección y Respuestas registradas o actualizadas en su contexto, con evidencia funcional del cambio. 

Indicador de Hora y Resumen actualizado después de confirmación; situación de guardado local cuando no hay conexión. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora en<br>America/Lima, normalizada al minuto con segundos y fracciones cero.|
|RN-011|Navegar entre Horas no crea ni modifica Inspecciones.|
|RN-017|En Ingreso de Resultados se selecciona Tipo de Formulario, no Nombre de<br>Formulario.|
|RN-022|El valor numérico 0 es válido.|
|RN-025|Preguntas ocultas, INACTIVAS o Título/División no participan en<br>obligatoriedad.|
|RN-027|Incumplir Especificación efectiva muestra advertencia y permite guardar si<br>Valor y las demás validaciones se cumplen. Incumplir Valor bloquea; si se<br>incumplen ambos se muestran ambos mensajes.|
|RN-038|Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como máximo<br>un Formulario ACTIVO aplicable para la captura.|
|RN-040|La Inspección debe continuar asociándose al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|
|RN-041|Aplicar la definición íntegra de RN-041 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-046|Aplicar la definición íntegra de RN-046 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|

## 22. Criterios de aceptación

Criterios compartidos definidos en el caso coordinador: CA-CD-03-001, CA-CD-03-002, CACD-03-003, CA-CD-03-004, CA-CD-03-005, CA-CD-03-006, CA-CD-04-001, CA-CD-03-007, CA-CD-03-008, CA-CD-03-009, CA-CD-03-010, CA-CD-03-011, CA-CD-03-012, CA-CD-03013, CA-CD-03-014, CA-CD-03-015, CA-CD-03-016, CA-CD-03-017, CA-CD-03-018, CACD-03-019, CA-CD-03-020, CA-CD-03-021, CA-CD-03-022, CA-CD-03-022-B, CA-CD-03023, CA-CD-03-024, CA-CD-03-025, CA-CD-04-002, CA-CD-03-026, CA-CD-03-027, CACD-04-003, CA-CD-03-028, CA-CD-03-029, CA-CD-03-030, CA-CD-03-031, CA-CD-03031-B, CA-CD-03-031-C, CA-CD-03-032, CA-CD-03-033, CA-CD-03-034, CA-CD-03-035, CA-CD-03-036, CA-CD-03-037. Se aplican a los flujos y reglas indicados en Cobertura; no se repite su definición en este caso de uso.

<!-- pdf p.167 -->
## Cobertura

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-CD-03-001|
|SF-01 — Seleccionar contexto, Fecha,<br>Equipo, Tipo y Hora|CA-CD-03-002; CA-CD-03-003|
|SF-02 — Capturar y validar<br>Respuestas|CA-CD-03-013|
|SF-03 — Registrar o modificar la<br>misma Inspección|CA-CD-03-001|
|SF-04 — Nueva Inspección y<br>navegación por Fecha/Hora|CA-CD-03-004|
|SF-05 — Guardado local y acceso al<br>Resumen|CA-CD-03-007|
|FA-01 — Nueva Inspección|CA-CD-03-004|
|FA-02 — Cambiar Hora o Fecha|CA-CD-03-005; CA-CD-03-006; CA-CD-03-036; CA-CD-03-037|
|FA-03 — Editar Inspección existente|CA-CD-04-001|
|FA-04 — Guardar sin conexión|CA-CD-03-007|
|FA-05 — Consultar Resumen|CA-CD-03-008|
|FE-01 — Autorización o alcance no<br>vigente|CA-CD-03-009; CA-CD-03-010|
|FE-02 — Formulario inexistente o<br>ambiguo|CA-CD-03-011; CA-CD-03-012|
|FE-03 — Respuesta inválida|CA-CD-03-013; CA-CD-03-014; CA-CD-03-015; CA-CD-03-016;<br>CA-CD-03-033|
|FE-04 — Pregunta u Opción<br>incompatible|CA-CD-03-022, CA-CD-03-022-B|
|FE-05 — Identidad temporal existente|CA-CD-03-023|
|FE-06 — Fecha futura|CA-CD-03-024|
|FE-07 — Operación no confirmada|CA-CD-03-025|
|5.0.1|CA-CD-03-028; CA-CD-03-029|
|5.0.2|CA-CD-03-024; CA-CD-03-026; CA-CD-03-027; CA-CD-04-003|
|5.0.6|CA-CD-03-021|
|6.2.2.4|CA-CD-03-031, CA-CD-03-031-B, CA-CD-03-031-C|
|6.2.3.2|CA-CD-03-030|
|RN-007|CA-CD-03-017; CA-CD-03-018|
|RN-008|CA-CD-03-018|
|RN-009|CA-CD-03-019|
|RN-010|CA-CD-03-001; CA-CD-03-004; CA-CD-03-023; CA-CD-03-026;<br>CA-CD-03-027; CA-CD-04-001|
|RN-011|CA-CD-03-003|
|RN-012|CA-CD-03-003|
|RN-013|CA-CD-03-005|
|RN-014|CA-CD-03-006|
|RN-015|CA-CD-03-004|
|RN-017|CA-CD-03-002|

<!-- pdf p.168 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RN-020|CA-CD-03-009; CA-CD-03-010|
|RN-022|CA-CD-03-017|
|RN-023|CA-CD-03-013|
|RN-024|CA-CD-03-020; CA-CD-03-021; CA-CD-03-021-B; CA-CD-03-<br>040|
|RN-025|CA-CD-03-019|
|RN-026|CA-CD-03-015; CA-CD-03-031-C; CA-CD-03-038|
|RN-027|CA-CD-03-016; CA-CD-03-031-B; CA-CD-03-031-C; CA-CD-03-<br>038-B|
|RN-028|CA-CD-04-002|
|RN-035|CA-CD-03-002|
|RN-037|CA-CD-03-002|
|RN-038|CA-CD-03-011; CA-CD-03-012|
|RN-039|CA-CD-03-011; CA-CD-03-012|
|RN-040|CA-CD-03-001|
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
|RS-003|CA-CD-03-009|
|RS-004|CA-CD-03-022; CA-CD-03-022-B|
|RS-005|CA-CD-03-022; CA-CD-03-022-B|
|RS-006|CA-CD-03-033|
|RS-009|CA-CD-03-023; CA-CD-03-026; CA-CD-03-027; CA-CD-04-001|
|RS-013|CA-CD-03-011; CA-CD-03-012|
|6.2.2.4, FE-03|CA-CD-03-038|
|RNF-003, RS-001, 5.0.7|CA-CD-03-034-B|
|RN-046|CA-BC05-02-011; CA-BC05-02-011-B|
|RN-042|<br>CA-CD-03-021; CA-CD-03-021-B; CA-CD-03-041;|
||CA-CD-04-001; CA-CD-04-007; CA-CD-04-007-B|
|RN-041|<br>CA-CD-03-042; CA-CD-04-001; CA-CD-04-003; CA-<br>CD-04-004|

<!-- pdf p.169 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RN-048|CA-CD-04-004|
|RS-015|CA-CD-03-001|

## 23. Referencias cruzadas

CU relacionados: CU-CD-03, CU-CD-04, CU-BC03-02, CU-BC06-02. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de Flujo: CU-BC03-01 — Gestionar Registro de Resultados 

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
