---
titulo: "7.3 Reglas de coherencia (incluye 7.3.7 integridad transaccional)"
tipo: reglas
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 290-294
---
# 7.3 Reglas de coherencia (incluye 7.3.7 integridad transaccional)

## 7.3. Reglas de Coherencia

## 7.3.1. Resolución unívoca del Formulario

La resolución parte del Equipo seleccionado, de la relación Negocio/Sede efectiva y del Tipo de Formulario autorizado. El Equipo determina Proceso, Categoría y Negocio. El Tipo se mantiene como catálogo transversal y no como hijo estructural del Proceso. La captura utiliza la aplicación concreta config_formularios_sedes del único Formulario que satisface el contexto. 

|**Resultado de**<br>**resolución**|**Condición**|**Consecuencia**|
|---|---|---|
|Cero|No existe Formulario ACTIVO<br>aplicable.|La sección queda vacía y no se registran<br>Resultados.|
|Uno|Existe una única aplicación válida.|Se utiliza su estructura y su configuración<br>efectiva por Sede.|
|Múltiples|Dos o más Formularios ACTIVOS<br>resultan aplicables a la misma<br>combinación.|Se bloquea la captura sin seleccionar<br>arbitrariamente y sin crear Inspección.|

<!-- pdf p.291 -->
Un mismo Formulario puede reutilizarse en varias Sedes. Formularios diferentes del mismo Tipo pueden aplicarse en Sedes distintas cuando no se superponen de forma activa en la combinación Equipo + Negocio/Sede + Tipo. La unicidad física Formulario + Negocio/Sede no sustituye por sí sola la unicidad funcional entre Formularios distintos. 

## 7.3.2. Capacidad autorizada y alcance vigente

El acceso efectivo exige conjuntamente una capacidad autorizada por Seguridad NOVA, alcance vigente de APUNTASA y estructura operativa efectiva. Seguridad NOVA conserva identidad, Roles, Perfiles y Permisos. APUNTASA delimita los datos mediante config_usuarios_alcances y las relaciones operativas; una referencia lógica a Usuario no crea un Usuario local ni una FK física a Seguridad NOVA. 

La autorización y el alcance vigentes se revalidan en captura, corrección del día actual, consulta, exportación y sincronización. Consultar histórico exige autorización actual y Sede disponible en el contexto del módulo; no habilita editar un día cerrado. Tipo de Formulario sigue siendo catálogo transversal. 

## 7.3.3. Vigencia y unicidad temporal de Inspección

La Fecha/Hora operativa identifica el momento del control y admite minutos reales. Es distinta de la fecha técnica de creación, recepción o actualización. Para Formulario/Sede + Fecha/Hora existe como máximo una Inspección. Una Respuesta pertenece a esa Inspección y a una Pregunta del Formulario concreto; una Opción seleccionada pertenece a esa Pregunta. 

La navegación y la preparación de una Hora nueva no son operaciones de persistencia. El Guardado válido registra la nueva Inspección o actualiza la existente, conservando los valores de cada Fecha y Hora. El Resumen muestra las Horas reales; no sustituye sus identidades por rótulos artificiales. La unicidad debe mantenerse ante solicitudes concurrentes y reintentos. 

## 7.3.4. Configuración numérica y obligatoriedad

El Rango de Valor es obligatorio y general para cada Pregunta numérica; mínimo y máximo son inclusivos y cumplen mínimo ≤ máximo. La Especificación es opcional como par completo, general o particular por Sede, contenido en el Rango de Valor. Incumplir Valor bloquea el Guardado; incumplir solo Especificación muestra advertencia y permite guardar si las demás validaciones se cumplen. La Unidad es única y general para la Pregunta, común a todas las Sedes; no existe Unidad particular por Sede. 

Rango mínimo ≤ Especificación mínima ≤ Especificación máxima ≤ Rango máximo. Valor es obligatorio; Especificación es opcional y, si se informa, se completa el par. Mínimo ≤ máximo, con igualdad permitida. Una captura puede estar fuera de Especificación y dentro de Valor: se advierte y permite guardar. La particularidad por Sede sustituye solo la Especificación, no Valor ni Unidad.

<!-- pdf p.292 -->
El máximo de dos decimales corresponde a captura. El almacenamiento decimal(18,6) del Capítulo 6 conserva su estructura física y no autoriza ingresar seis decimales. Las gráficas muestran un decimal y los Reportes y exportaciones conservan la precisión registrada. La presentación no modifica el valor persistido ni obliga a redondear cada operación intermedia. 

## 7.3.5. Derivación de Reportes y Gráficos de Control

Los Reportes y Gráficos se derivan de las Inspecciones y Respuestas autorizadas; no constituyen otra fuente de Resultados. Los filtros de Gráficos son de selección única. Cada gráfica corresponde a una Pregunta numérica del contexto seleccionado, con una Sede, un Equipo y un Formulario. Las Horas sin registros se omiten y no se transforman en valores cero. 

El promedio y la desviación se recalculan con los valores del período filtrado. Se utiliza el comportamiento de AVERAGE para la media y STDEVA para la desviación estándar muestral; no se sustituye por desviación poblacional. Para valores numéricos x ₁ …x ₙ , la media es la suma de los valores dividida por n y la desviación muestral es la raíz cuadrada de la suma de sus diferencias cuadráticas respecto de la media dividida por n−1, cuando n es al menos dos. 

|**Elemento**<br>**calculado**|**Definición**|**Condición**|
|---|---|---|
|Promedio|μ = promedio del conjunto filtrado.|Con al menos un valor.|
|Desviación<br>muestral|s = STDEVA del conjunto filtrado.|Con al menos dos valores.|
|Segmentos A|Inferior μ−s; superior μ+s.|Con desviación calculable.|
|Segmentos B|Inferior μ−2s; superior μ+2s.|Con desviación calculable.|
|Segmentos C|Inferior μ−3s; superior μ+3s.|Con desviación calculable.|
|Coeficiente de<br>variación|CV = s / μ × 100.|Con desviación calculable y<br>promedio distinto de cero.|

Sin registros se presenta un estado sin datos. Con un registro se muestran valor y promedio, sin desviación ni segmentos. No se inventa coeficiente de variación. Cruzar un segmento estadístico no genera diagnóstico automático ni cambia las validaciones de captura: Valor bloquea y Especificación advierte. La interpretación de la gráfica corresponde al Usuario. 

La descarga de Resultados respeta filtros y alcance. La exportación de Formularios incluye todas las coincidencias de sus filtros, no solo la página visible. Cuando no existen coincidencias, la exportación de Formularios permanece deshabilitada y se conservan los filtros.

<!-- pdf p.293 -->
## 7.3.6. Sincronización y prevalencia de modificaciones

Cada acción transporta la imagen completa de Respuestas de la Inspección que el Usuario confirma, junto con accion_id, dispositivo_id, secuencia_dispositivo, version_base, instante de modificación y contexto Formulario/Sede + Fecha/Hora. Las opcionales que el Usuario deja vacías se identifican como retiros; no se confunden con campos omitidos por un error de transporte. El servidor valida la imagen completa antes de aplicar una sustitución. No combina silenciosamente campos de dos imágenes concurrentes. 

El instante de modificación se obtiene de un ancla de tiempo del servidor y del tiempo monótono transcurrido desde esa ancla. El reloj civil del dispositivo no concede prioridad. Al guardar localmente se conserva el instante calculado y sus referencias junto con la acción; una acción ya confirmada localmente con referencia confiable conserva su instante e identidad después de un reinicio. Si el reinicio invalida la continuidad temporal, las nuevas capturas sin referencia verificable se conservan como Requiere revisión temporal, conforme a la Política de Sesiones de Seguridad NOVA. Obtener otra ancla no asigna retroactivamente un instante confiable a esas capturas. Su recuperación requiere comparación y nueva confirmación según 5.0.5. 

Para la misma Inspección prevalece el instante de modificación confiable más reciente. Entre acciones del mismo dispositivo con instante igual prevalece la secuencia mayor. Un empate entre dispositivos distintos no sustituye datos: devuelve RECHAZADA con motivo «Conflicto de modificación simultánea». Una acción anterior a la versión vigente devuelve RECHAZADA con motivo «Existe una modificación posterior» y conserva su contenido. version_base detecta que el Usuario editó una base anterior, pero no transforma por sí sola el orden de recepción en prioridad. 

La aplicación incrementa version_registro de la Inspección, conserva fecha_ultima_modificacion y version_aplicada de la acción y registra los valores anterior y nuevo de los campos que cambian. El dispositivo muestra si la acción quedó vigente o fue sustituida por otra versión posterior. Mostrar «Sincronizado» acredita procesamiento confirmado, no que una edición nunca pueda ser reemplazada posteriormente. El Usuario puede consultar qué Inspección y versión resultaron y la causa de cualquier rechazo. 

Reenviar una accion_id ya procesada no modifica la Inspección ni crea otra fila de recepción: responde DUPLICADA y entrega el resultado original y su versión. Un timeout mantiene la misma accion_id y recupera su resultado antes de repetir. Cada accion_id se procesa una sola vez con escritura de Inspección, Respuestas y evidencia del cambio dentro de la misma transacción. 

Una acción RECHAZADA se conserva con motivo y contenido y se presenta como Requiere revisión. Corregir genera una nueva accion_id vinculada mediante accion_origen_id y vuelve a validar permiso, alcance, Formulario y datos. Si el Formulario está inactivo o el alcance fue revocado, el reenvío no evita esa restricción. El Usuario puede descartar explícitamente su captura con confirmación y motivo; la disposición se conserva en el historial de la acción y no elimina una medición ya aplicada en servidor.

<!-- pdf p.294 -->
Los tipos de acción son CREAR_INSPECCION, MODIFICAR_INSPECCION, RETIRAR_RESPUESTA y DESCARTAR_CAPTURA. RETIRAR_RESPUESTA conserva el resto de la imagen válida y audita anterior a NULL. DESCARTAR_CAPTURA confirma la disposición de una captura no aplicada y su vínculo; no crea ni elimina resultados operativos. Los resultados de la respuesta son APLICADA, RECHAZADA y DUPLICADA. El registro original de procesamiento conserva APLICADA o RECHAZADA; DUPLICADA describe el reintento y no sustituye el resultado original. 

## 7.3.7. Integridad transaccional y dominios cerrados

Crear, editar, activar un Formulario o asociarle Sedes debe conservar una sola aplicación activa para Equipo + Negocio/Sede + Tipo, incluso si varias operaciones se solicitan simultáneamente. Solo se confirma una operación compatible con el estado resultante; una operación que produciría superposición se rechaza y conserva la edición para corregirla. La unicidad nominal de Nombre por Equipo/Tipo/estado activo se comprueba además y no sustituye la aplicabilidad. Dos Formularios del mismo Tipo se permiten en Sedes disjuntas. 

Asignar o modificar alcance debe conservar períodos inclusivos sin solapamiento para Usuario + Negocio/Sede + Tipo, incluso ante solicitudes simultáneas. Inicio de un período usado se conserva. Si dos solicitudes introducirían períodos incompatibles, solo una se confirma; la otra informa el solapamiento y conserva los datos ingresados. 

La captura utiliza UQ Formulario/Sede + Fecha/Hora normalizada y UQ Inspección/Pregunta. Toda Respuesta vigente informa exactamente uno entre valor_numerico, valor_texto o config_preguntas_opciones_id; el dato corresponde al tipo de Pregunta y la opción pertenece a esa Pregunta. Título/División no genera fila. El retiro de una opcional elimina su valor operativo y conserva el evento RETIRAR; no se deja una fila vacía operativa. 

Los pares de límites cumplen ambas columnas NULL o ambas informadas y mínimo≤máximo. codigo_variable es opcional y usa unicidad global cuando está informado; se permiten múltiples NULL. Los códigos SAP informados son únicos dentro del tipo de maestro y origen SAP; NULL expresa ausencia de correspondencia. Nombre de Negocio y Nombre de Sede no tienen regla de unicidad. 

Las acciones de auditoría son CREAR, MODIFICAR, INACTIVAR, REACTIVAR, ASIGNAR y RETIRAR. Cada tipo de objeto utiliza como código estable el nombre técnico de la tabla de dominio a la que corresponde. CREAR/MODIFICAR se aplica a cambios de datos; ASIGNAR/RETIRAR a relaciones, alcances o retiro de Respuesta; la consulta y el error no se registran como modificación.
