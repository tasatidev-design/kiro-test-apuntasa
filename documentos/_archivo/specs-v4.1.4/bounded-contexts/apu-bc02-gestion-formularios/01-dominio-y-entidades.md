---
titulo: "APU-BC02 — Gestión Formularios — Dominio, límites y entidades (cap. 3)"
tipo: dominio
bc: APU-BC02
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 44-48
---
# APU-BC02 — Gestión Formularios — Dominio, límites y entidades (cap. 3)

## 3.2. APU-BC02 — Gestión Formularios

## 3.2.1. Descripción y límites del dominio

Gestión Formularios administra la definición de los controles que posteriormente serán utilizados por Registro Resultados. El contexto determina qué Formulario existe, a qué Equipo pertenece, qué Tipo de Formulario lo clasifica, en qué Plantas/Sedes puede utilizarse, qué Preguntas contiene y qué configuraciones generales o específicas aplican a dichas Preguntas. 

El dominio no registra resultados operativos ni administra permisos de Usuario. Tampoco duplica Negocio, Categoría o Proceso dentro del Formulario cuando dichos valores son derivables desde el Equipo. 

## 3.2.2. Interacción con otros Bounded Contexts

Consume BC01 para obtener Equipo, Negocio/Sede, Tipo de Formulario, Tipo de Pregunta y Unidad de Medida. 

Proporciona a BC03 el Formulario/Sede, Preguntas, opciones, obligatoriedad y configuraciones efectivas para la captura. 

Proporciona a BC04 la clasificación por Tipo de Formulario necesaria para filtrar alcance. 

Entrega a BC05 los cambios funcionales relevantes de Formularios y Preguntas. 

No administra identidades ni permisos de Seguridad NOVA. 

## 3.2.3. Entidades principales ms_formularios

|**Propósito funcional**|Representa la definición concreta de un control operativo. Cada<br>Formulario pertenece a un Equipo y un Tipo de Formulario. Una<br>misma definición de Formulario puede aplicarse a varias<br>Plantas/Sedes mediante config_formularios_sedes, sin crear<br>copias del Formulario por cada Sede.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; codigo_formulario opcional; nombre; ms_equipos_id;<br>cat_tipos_formulario_id; estado; referencias de creación y<br>actualización.|
|**Relaciones**<br>**principales**|Pertenece a ms_equipos y cat_tipos_formulario. Se aplica a<br>Plantas/Sedes mediante config_formularios_sedes y contiene<br>ms_preguntas.|
|**Invariantes / reglas**<br>**de coherencia**|Solo puede existir un Formulario ACTIVO para la misma<br>combinación Equipo + Tipo de Formulario + Nombre. Para<br>captura, Equipo + Negocio/Sede + Tipo de Formulario debe<br>resolver como máximo un Formulario ACTIVO aplicable.|
|**Vigencia / ciclo de**<br>**vida**|ACTIVO/INACTIVO. Un Formulario INACTIVO no se utiliza para<br>nuevas capturas, pero conserva históricos.|

## config_formularios_sedes

<!-- pdf p.45 -->
|**Propósito funcional**|Representa la aplicación de un Formulario en una combinación<br>Negocio/Sede específica. Representa la aplicación de un<br>Formulario ya existente en una combinación Negocio/Sede. No<br>constituye una nueva definición de Formulario.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; ms_formularios_id; config_negocios_sedes_id; estado;<br>referencias de creación y actualización.|
|**Relaciones**<br>**principales**|Relaciona ms_formularios con config_negocios_sedes. Es<br>referenciada por h_inspecciones y config_preguntas_sedes.|
|**Invariantes / reglas**<br>**de coherencia**|La combinación Formulario + Negocio/Sede es única. El Negocio<br>de la Sede debe coincidir con el Negocio derivado del Equipo del<br>Formulario. Para captura no debe generar ambigüedad de<br>Formulario aplicable.|
|**Vigencia / ciclo de**<br>**vida**|ACTIVO/INACTIVO. La inactivación impide nuevas capturas en<br>esa combinación sin eliminar históricos.|

## ms_preguntas

|**Propósito funcional**|Representa un elemento funcional dentro de un Formulario.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; ms_formularios_id; cat_tipos_pregunta_id; enunciado;<br>codigo_variable; orden; es_obligatoria; estado; referencias de<br>creación y actualización.|
|**Relaciones**<br>**principales**|Pertenece a ms_formularios y cat_tipos_pregunta. Puede<br>relacionarse con configuración numérica, configuración por Sede,<br>opciones y Respuestas.|
|**Invariantes / reglas**<br>**de coherencia**|El orden es único dentro del Formulario. codigo_variable es<br>obligatorio para Preguntas que generan Respuesta, NULL para<br>Título/División, único globalmente cuando existe, estable y no<br>reutilizable.|
|**Vigencia / ciclo de**<br>**vida**|ACTIVO/INACTIVO. Una Pregunta INACTIVA no aparece en<br>nuevas capturas, pero mantiene identidad y continuidad histórica.|

## config_preguntas_numericas

|**Propósito funcional**|Extiende una Pregunta Numérica con su configuración general.|
|---|---|
|**Atributos**|ms_preguntas_id; cat_unidades_medida_id; decimales; Rango de|
|**funcionalmente**|Valor mínimo/máximo; Rango de Especificación mínimo/máximo;|
|**relevantes**|mensaje fuera de rango; referencias de creación y actualización.|

<!-- pdf p.46 -->
|**Relaciones**<br>**principales**|Tiene relación uno a uno con una Pregunta Numérica y referencia<br>cat_unidades_medida.|
|---|---|
|**Invariantes / reglas**<br>**de coherencia**|Solo aplica a Preguntas Numéricas. La Unidad general es<br>obligatoria. Los rangos mínimo/máximo se informan en pares y<br>mínimo no puede superar máximo. Rango de Valor es general;<br>Rango de Especificación puede actuar como fallback.|
|**Vigencia / ciclo de**<br>**vida**|No posee estado propio; su vigencia depende de la Pregunta y del<br>Formulario.|

## config_preguntas_sedes

|**Propósito funcional**|Representa la configuración específica de una Pregunta para una<br>aplicación concreta Formulario/Sede.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; ms_preguntas_id; config_formularios_sedes_id;<br>ind_ocultar_en_sede; cat_unidades_medida_id opcional;<br>especificacion_minima/maxima opcionales; referencias de<br>creación y actualización.|
|**Relaciones**<br>**principales**|Relaciona ms_preguntas con config_formularios_sedes y,<br>opcionalmente, cat_unidades_medida.|
|**Invariantes / reglas**<br>**de coherencia**|Pregunta y Formulario/Sede deben pertenecer al mismo<br>Formulario. Solo se configuran Plantas/Sedes agregadas<br>explícitamente. Rango de Valor no se configura por Sede. Unidad<br>y Rango de Especificación pueden actuar como override.|
|**Vigencia / ciclo de**<br>**vida**|No posee estado propio. Si la Pregunta se oculta, los overrides<br>pueden conservarse pero dejan de aplicarse mientras permanezca<br>oculta.|

## config_preguntas_opciones

|**Propósito funcional**|Representa una alternativa configurable para una Pregunta de<br>Opción múltiple.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; ms_preguntas_id; valor; orden; estado; referencias de creación<br>y actualización.|
|**Relaciones**<br>**principales**|Pertenece a una Pregunta de Opción múltiple y puede ser<br>referenciada por h_respuestas.|
|**Invariantes / reglas**<br>**de coherencia**|Orden y valor son únicos dentro de la Pregunta. Aunque existan<br>múltiples opciones configuradas, una Respuesta selecciona una<br>sola.|

<!-- pdf p.47 -->
**Vigencia / ciclo de** ACTIVO/INACTIVO. Una opción INACTIVA no aparece en nuevas **vida** capturas, pero sigue resolviendo históricos. 

## 3.2.4. Reglas de negocio consolidadas del dominio

Todo Formulario se crea asociado a un Equipo y un Tipo de Formulario. 

Negocio, Categoría y Proceso del Formulario se derivan desde el Equipo. 

Tipo de Formulario no depende estructuralmente de Proceso. 

En Ingreso de Resultados se selecciona Tipo de Formulario, no Nombre de Formulario. 

Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como máximo un Formulario ACTIVO aplicable. 

Rango de Valor es general y no se configura por Sede. Cuando ambos rangos están configurados, la Especificación efectiva debe estar contenida en el Rango de Valor general. Los límites son inclusivos: Rango mínimo ≤ Especificación mínima ≤ Valor ≤ Especificación máxima ≤ Rango máximo. Cada par de límites es opcional, se informa completo y cumple mínimo ≤ máximo; los límites ausentes no se presuponen. La configuración particular por Sede reemplaza la Especificación general, mantiene la contención y no modifica el Rango de Valor general. 

Unidad de Medida y Rango de Especificación pueden tener override por Sede. 

Título/División no genera Respuesta ni requiere codigo_variable. 

No existe versionamiento automático ni snapshot de configuración dentro del alcance vigente. 

## 3.2.5. Eventos funcionales relevantes

Hechos funcionales relevantes para trazabilidad: 

Creación o modificación de un Formulario. 

Inactivación o reactivación de un Formulario. 

Asignación, inactivación o reactivación de la aplicación Formulario/Sede. 

Creación o modificación de Preguntas. 

Inactivación o reactivación de Preguntas u opciones. 

Cambios de Unidad de Medida, rangos, obligatoriedad, orden, código de variable o configuración por Planta/Sede. 

Ocultamiento o reexposición de una Pregunta en una Planta/Sede.

<!-- pdf p.48 -->
