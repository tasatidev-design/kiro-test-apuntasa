---
titulo: "7.3 Reglas de coherencia"
tipo: reglas
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 261-265
---
# 7.3 Reglas de coherencia

## 7.3. Reglas de Coherencia

## 7.3.1. Resolución unívoca del Formulario

La resolución parte del Equipo seleccionado, de la relación Negocio/Sede efectiva y del Tipo de Formulario autorizado. El Equipo determina Proceso, Categoría y Negocio. El Tipo se

<!-- pdf p.262 -->
mantiene como catálogo transversal y no como hijo estructural del Proceso. La captura utiliza la aplicación concreta config_formularios_sedes del único Formulario que satisface el contexto. 

|**Resultado de**<br>**resolución**|**Condición**|**Consecuencia**|
|---|---|---|
|Cero|No existe Formulario ACTIVO<br>aplicable.|La sección queda vacía y no se registran<br>Resultados.|
|Uno|Existe una única aplicación válida.|Se utiliza su estructura y su configuración<br>efectiva por Sede.|
|Múltiples|Dos o más Formularios ACTIVOS<br>resultan aplicables a la misma<br>combinación.|Se bloquea la captura sin seleccionar<br>arbitrariamente y sin crear Inspección.|

Un mismo Formulario puede reutilizarse en varias Sedes. Formularios diferentes del mismo Tipo pueden aplicarse en Sedes distintas cuando no se superponen de forma activa en la combinación Equipo + Negocio/Sede + Tipo. La unicidad física Formulario + Negocio/Sede no acredita por sí sola la unicidad funcional entre Formularios distintos. 

## 7.3.2. Capacidad autorizada y alcance vigente

El acceso efectivo exige conjuntamente una capacidad autorizada por Seguridad NOVA, alcance vigente de APUNTASA y estructura operativa efectiva. Seguridad NOVA conserva identidad, Roles, Perfiles y Permisos. APUNTASA delimita los datos mediante config_usuarios_alcances y las relaciones operativas; una referencia lógica a Usuario no crea un Usuario local ni una FK física a Seguridad NOVA. 

La configuración vigente se aplica a captura, modificación, consulta, exportación y revalidación de acciones offline. La posibilidad de consultar o editar datos históricos no exime de autorización actual. El catálogo de Tipo de Formulario no se amplía ni se restringe estructuralmente por configurar el alcance de un Usuario. 

## 7.3.3. Vigencia y unicidad temporal de Inspección

La Fecha/Hora operativa identifica el momento del control y admite minutos reales. Es distinta de la fecha técnica de creación, recepción o actualización. Para Formulario/Sede + Fecha/Hora existe como máximo una Inspección. Una Respuesta pertenece a esa Inspección y a una Pregunta del Formulario concreto; una Opción seleccionada pertenece a esa Pregunta. 

La navegación y la preparación de una Hora nueva no son operaciones de persistencia. El Guardado válido registra la nueva Inspección o actualiza la existente, conservando valores independientes por Fecha y Hora. El Resumen muestra las Horas reales; no sustituye sus identidades por rótulos artificiales. La unicidad debe mantenerse ante solicitudes concurrentes y reintentos. 

## 7.3.4. Configuración numérica y obligatoriedad

Se distinguen tres comprobaciones acumulativas: naturaleza del dato y precisión admitida, obligatoriedad de la Pregunta efectiva y cumplimiento de los rangos configurados. Una captura dentro del Rango de Valor que incumple la Especificación efectiva sigue siendo inválida. Una captura igual a cero no se interpreta como vacía, pero tampoco elude los

<!-- pdf p.263 -->
límites configurados. Cuando ambos rangos están configurados, la Especificación efectiva debe estar contenida en el Rango de Valor general. Los límites son inclusivos: Rango mínimo ≤ Especificación mínima ≤ Valor ≤ Especificación máxima ≤ Rango máximo. Cada par de límites es opcional, se informa completo y cumple mínimo ≤ máximo; los límites ausentes no se presuponen. La configuración particular por Sede reemplaza la Especificación general, mantiene la contención y no modifica el Rango de Valor general. 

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

Sin registros se presenta un estado sin datos. Con un único registro se muestra el valor y el promedio, sin desviación ni segmentos. No se asigna una cifra ficticia al coeficiente de variación cuando no puede calcularse. El cruce de segmentos estadísticos no genera diagnóstico operativo automático ni sustituye la validación bloqueante de rangos de captura; la interpretación corresponde al Usuario. 

La descarga de Resultados respeta filtros y alcance. La exportación de Formularios incluye todas las coincidencias de sus filtros, no solo la página visible. Cuando no existen coincidencias, la exportación de Formularios permanece deshabilitada y se conservan los filtros.

<!-- pdf p.264 -->
## 7.3.6. Sincronización y prevalencia de modificaciones

El Usuario puede registrar, consultar y modificar información disponible localmente sin conexión. El Guardado local y la confirmación del servidor son situaciones diferentes. La recuperación de conectividad inicia la sincronización automática; Sincronizar ahora permite el reintento manual previsto. La misma acción conserva su identidad a través de los reintentos. 

Antes de aplicar la acción se revalidan autorización, alcance, estructura, Formulario y datos. Para la misma Inspección prevalece la última modificación realizada, aunque haya ocurrido offline; se conservan la Fecha/Hora operativa original y la trazabilidad del Usuario y de la modificación. El orden de recepción no sustituye el momento funcional de modificación. 

APLICADA confirma la aplicación válida, RECHAZADA identifica la acción que no puede aplicarse y DUPLICADA identifica la acción ya procesada sin volver a ejecutarla. Los estados locales de presentación —Por sincronizar, Sincronizando, Sincronizado y Requiere revisión— no son nuevos resultados físicos. La Auditoría conserva las operaciones relevantes sin sustituir Inspecciones, Respuestas o el registro de sincronización.

<!-- pdf p.265 -->
