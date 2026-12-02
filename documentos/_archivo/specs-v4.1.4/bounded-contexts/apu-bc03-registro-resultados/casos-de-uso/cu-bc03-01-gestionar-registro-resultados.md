---
titulo: "CU-BC03-01 — Gestionar registro resultados"
tipo: caso-de-uso
bc: APU-BC03
cu: CU-BC03-01
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 128-139
---
# CU-BC03-01 — Gestionar registro resultados

## 5.3.1. CU-BC03-01 — Gestionar Registro de Resultados

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC03-01|
|2. Nombre|Gestionar Registro de Resultados|
|3. BC responsable|APU-BC03 — Registro Resultados|
|4. Objetivo|Seleccionar el control y su Fecha/Hora, ingresar valores válidos y<br>recuperar los de una Inspección existente, manteniendo independencia<br>temporal y diferenciando confirmación de guardado local.|
|5. Actor principal|Administrador o Editor para registrar y modificar; Visualizador únicamente<br>para las consultas autorizadas.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC02 — Gestión Formularios; APU-BC04 — Alcance<br>Datos; APU-BC05 — Auditoría Funcional; APU-BC06 — Sincronización<br>Offline|
|7. Vista o proceso|Ingreso de Resultados / selector de contexto / área de captura / Nueva<br>Inspección / Guardar.|
|8. Disparador|El Usuario accede a Ingreso de Resultados y solicita gestionar registro de<br>resultados.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Negocio, Planta/Sede, Categoría opcional como filtro, Proceso y Equipo.<br>Fecha operacional, Tipo, Hora real y cantidad de Horas a mostrar. Valores<br>Numérico, Texto o una opción, de acuerdo con la Pregunta; datos<br>existentes recuperados cuando corresponda.|

## 12. Flujo principal

1. El Usuario abre Ingreso de Resultados. El sistema muestra las vistas y acciones autorizadas y recupera los Negocios disponibles por alcance vigente.

<!-- pdf p.129 -->
2. El Usuario selecciona Negocio. El sistema recupera sus Sedes efectivas y autorizadas, limpia selecciones dependientes incompatibles y habilita Sede. 

3. El Usuario selecciona Sede. El sistema obtiene Categorías y Procesos disponibles para ese Negocio y dimensión territorial, sin convertir Sede en padre lógico de Categoría. 

4. El Usuario selecciona Proceso. El sistema presenta los Equipos efectivos de la cadena y no muestra combinaciones de otro Negocio. 

5. El Usuario selecciona Equipo. El sistema muestra los Tipos disponibles por alcance y configuración aplicable. 

6. El Usuario selecciona la Fecha de Inspección. El sistema admite hoy o días anteriores y rechaza Fecha futura. 

7. El Usuario selecciona Tipo de Formulario. El sistema obtiene los Formularios ACTIVOS aplicables a Equipo, Negocio/Sede y Tipo. 

8. Si existe un único Formulario aplicable, el sistema conserva su aplicación Formulario/Sede. Con cero deja vacía la captura; con varios impide continuar por inconsistencia. 

9. El sistema carga la estructura y el orden de Preguntas del Formulario. Aplica Unidad y Especificación de la Sede cuando existen, y configuración general en su ausencia. 

10. El sistema presenta las Horas operativas del contexto y sus indicadores de registro. No crea Inspecciones por mostrar Horas. 

11. El Usuario selecciona una Hora real. El sistema busca una Inspección de esa aplicación Formulario/Sede y Fecha/Hora. 

12. Si existe, el sistema recupera sus Respuestas; si no existe, presenta campos vacíos. No copia los valores de otra Hora o Fecha. 

13. El sistema presenta únicamente las Preguntas de captura efectivas. Título/División organiza la vista y una Pregunta oculta no exige Respuesta. 

14. El Usuario informa cada Respuesta conforme al tipo. El sistema admite números enteros o con uno o dos decimales, usando punto como separador. 

15. Si se ingresan más de dos decimales, el sistema muestra el error debajo del campo y no acepta el valor para guardar. Conserva la captura para corrección. 

16. El Usuario completa las Preguntas obligatorias y selecciona las opciones propias de cada Pregunta. El sistema no considera válido un texto obligatorio vacío o solo con espacios. 

17. El Usuario selecciona Guardar. El sistema comprueba autorización de registro o edición, alcance vigente y efectividad del contexto. 

18. El sistema valida obligatoriedad, tipo de dato, pertenencia de Preguntas y opciones, máximo de dos decimales, Rango de Valor y Rango de Especificación efectivos. Cualquier incumplimiento bloquea el Guardado.

<!-- pdf p.130 -->
19. El sistema comprueba la identidad Formulario/Sede + Fecha/Hora. Para registro nuevo no crea una segunda Inspección; para edición conserva la identidad de la existente. 

20. Con conexión y validación correcta, BC03 confirma la Inspección y sus Respuestas. Una Pregunta opcional vacía no genera una Respuesta vacía. 

21. BC05 conserva la evidencia funcional del registro o modificación. El sistema informa el guardado confirmado y actualiza el indicador de Hora y el Resumen. 

22. El Usuario puede continuar con otra Hora, consultar el Resumen o cambiar contexto. El sistema recupera siempre los valores propios de la selección y confirma el descarte si hay cambios sin guardar. 

## 13. Subflujos

SF-01. Seleccionar contexto, Fecha, Equipo, Tipo y Hora. 

SF-02. Capturar y validar Respuestas. 

SF-03. Registrar o modificar la misma Inspección. 

SF-04. Nueva Inspección y navegación independiente por Fecha/Hora. 

SF-05. Guardado local y acceso al Resumen. 

## 14. Flujos alternos

## FA-01 Nueva Inspección

Origen: paso 10. Condición: El Usuario agrega otra Fecha/Hora operacional dentro del contexto. 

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

<!-- pdf p.131 -->
## FA-03 Editar Inspección existente

Origen: paso 19. Condición: La Fecha/Hora seleccionada ya tiene Inspección. 

FA-03.1. El sistema recupera la misma identidad y sus Respuestas. 

FA-03.2. Si el Formulario está actualmente INACTIVO impide editar. 

FA-03.3. El Usuario autorizado modifica las Respuestas. El sistema conserva Hora operativa original y valida antes de confirmar. 

Resultado y retorno: Retorna al paso 17; coordinación en CU-CD-04. 

## FA-04 Guardar sin conexión

Origen: paso 20. Condición: El dispositivo está sin conexión y dispone de contexto y configuración necesarios localmente. 

FA-04.1. El sistema ejecuta las validaciones funcionales disponibles localmente. 

FA-04.2. Conserva la acción y las Respuestas válidas como guardado local e informa que aún no están sincronizadas. 

FA-04.3. El Usuario puede consultar y modificar la información local. Una modificación posterior mantiene la misma Hora operativa. 

FA-04.4. La recuperación de conexión inicia sincronización automática; Sincronizar ahora permite reintentar con conexión. 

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

<!-- pdf p.132 -->
## FE-03 Respuesta inválida

Origen: paso 18. Condición: Falta un obligatorio, sobran decimales, se incumple un rango o no corresponde el tipo de Respuesta. 

FE-03.1. El sistema muestra el error debajo del campo, identifica el problema y bloquea Guardado. Conserva las demás entradas. 

FE-03.2. Retorna al campo afectado; nuevo Guardado vuelve a validar. 

## FE-04 Pregunta u Opción incompatible

Origen: paso 18. Condición: La Pregunta no pertenece al Formulario o la Opción no corresponde a esa Pregunta. 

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

Ambos rangos numéricos configurados son bloqueantes. Cuando ambos rangos están configurados, la Especificación efectiva debe estar contenida en el Rango de Valor general. Los límites son inclusivos: Rango mínimo ≤ Especificación mínima ≤ Valor ≤ Especificación máxima ≤ Rango máximo. Cada par de límites es opcional, se informa completo y cumple mínimo ≤ máximo; los límites ausentes no se presuponen. La configuración particular por Sede reemplaza la Especificación general, mantiene la contención y no modifica el Rango de Valor general. 

Cero es válido si cumple los rangos. 

Preguntas ocultas, INACTIVAS o Título/División no participan en obligatoriedad.

<!-- pdf p.133 -->
Navegar no crea, modifica, copia ni elimina Inspecciones. 

No hay límite de edición de 30 días. 

No se muestra porcentaje de completitud. 

## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Éxito — Cambio<br>confirmado<br>correctamente|Informar el registro o actualización<br>completados y actualizar la información<br>visible del contexto.|Mantener el contexto y<br>permitir continuar con las<br>acciones autorizadas.|
|Error o bloqueo — La<br>acción o los datos<br>solicitados ya no están<br>autorizados.|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al<br>alcance y comunica la restricción<br>funcional.|Finaliza la acción<br>intentada; permite<br>seleccionar un contexto<br>autorizado.|
|Error o bloqueo — Se<br>obtienen cero o varios<br>Formularios aplicables.|Con cero, la sección queda vacía y no<br>permite registrar. Con varios, se informa<br>inconsistencia y no se elige<br>arbitrariamente ninguno. No se crea<br>Inspección.|Retorna a selección de<br>contexto o Tipo.|
|Error o bloqueo — Falta<br>un obligatorio, sobran<br>decimales, se incumple<br>un rango o no<br>corresponde el tipo de<br>Respuesta.|El sistema muestra el error debajo del<br>campo, identifica el problema y bloquea<br>Guardado. Conserva las demás entradas.|Retorna al campo<br>afectado; nuevo Guardado<br>vuelve a validar.|
|Error o bloqueo — La<br>Pregunta no pertenece<br>al Formulario o la<br>Opción no corresponde<br>a esa Pregunta.|El sistema rechaza la Respuesta<br>incompatible y no la guarda bajo otra<br>Pregunta.|Permanece en captura<br>para recuperar<br>configuración válida.|
|Error o bloqueo — Un<br>intento de registro<br>nuevo coincide con una<br>Inspección ya<br>guardada.|El sistema impide duplicarla y recupera la<br>situación existente cuando corresponde,<br>sin confirmar la captura nueva por el<br>intento.|Continúa por edición<br>autorizada de la misma<br>Inspección.|
|Error o bloqueo — La<br>Fecha seleccionada es<br>posterior a hoy.|El sistema indica el error y no permite<br>registrar ni editar una Inspección futura.|Retorna al paso 6.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de guardar los<br>Resultados.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

## 18. Postcondiciones

Exitosa: La Inspección y sus Respuestas válidas quedan confirmadas para la aplicación Formulario/Sede y Fecha/Hora. La modificación conserva identidad y Hora operativa; un guardado local se identifica separadamente de la confirmación online.

<!-- pdf p.134 -->
No exitosa: Una validación fallida no crea una Inspección confirmada ni modifica parcialmente sus Respuestas. Se conservan los valores para corregir; un resultado no conocido se recupera antes de repetir el Guardado. 

## 19. Entidades involucradas y operaciones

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

## 20. Salidas

Inspección y Respuestas registradas o actualizadas en su contexto, con evidencia funcional del cambio. 

Indicador de Hora y Resumen actualizado después de confirmación; situación de guardado local cuando no hay conexión. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora.|
|RN-011|Navegar entre Horas no crea ni modifica Inspecciones.|
|RN-017|En Ingreso de Resultados se selecciona Tipo de Formulario, no Nombre de<br>Formulario.|
|RN-022|El valor numérico 0 es válido.|
|RN-025|Preguntas ocultas, INACTIVAS o Título/División no participan en<br>obligatoriedad.|
|RN-027|Rango de Valor y Rango de Especificación tienen significado distinto; ambos<br>son bloqueantes cuando están configurados y se incumplen.|
|RN-038|Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como máximo<br>un Formulario ACTIVO aplicable para la captura.|

<!-- pdf p.135 -->
|**ID**|**Aplicación**|
|---|---|
|RN-040|La Inspección debe continuar asociándose al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|

## 22. Criterios de aceptación

CA-01. Dado Pregunta 1 guardada a las 03:00 con 15, cuando se guarda 16 a las 05:08 y se vuelve a 03:00, entonces se recupera 15 sin copiar 16. 

CA-02. Dado una Pregunta numérica, cuando se ingresa un valor con tres decimales, entonces se muestra error bajo campo y se impide Guardado. 

CA-03. Dado un valor fuera de Especificación efectiva, cuando se intenta guardar, entonces se bloquea el Guardado aunque cumpla Rango de Valor. 

CA-04. Dado una Hora sin registro, cuando se navega hacia ella, entonces se muestran campos vacíos sin crear Inspección. 

CA-05. Dado una Fecha de hace más de 30 días, cuando se edita con autorización y Formulario ACTIVO, entonces la antigüedad por sí misma no impide la edición. 

CA-06. Dado cambios sin guardar, cuando se intenta abandonar, entonces se solicita confirmación antes de descartarlos. 

CA-07. Dado un Formulario INACTIVO, cuando se solicita editar su Inspección, entonces la edición no está disponible. 

## 23. Referencias cruzadas

CU relacionados: CU-CD-03, CU-CD-04, CU-BC03-02, CU-BC06-02. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC03-01.puml, carpeta Capitulo_5.

<!-- pdf p.136 -->

![Diagrama/mockup — pág. 136](../../../assets/p136.png)


<!-- pdf p.137 -->

![Diagrama/mockup — pág. 137](../../../assets/p137.png)


<!-- pdf p.138 -->
## Diagrama de Flujo: CU-BC03-01 — Gestionar Registro de Resultados
![Diagrama/mockup — pág. 138](../../../assets/p138.png)


<!-- pdf p.139 -->
