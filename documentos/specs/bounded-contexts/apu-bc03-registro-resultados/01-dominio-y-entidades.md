---
titulo: "APU-BC03 — Registro Resultados — Dominio, límites y entidades (cap. 3)"
tipo: dominio
bc: APU-BC03
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 46-48
---
# APU-BC03 — Registro Resultados — Dominio, límites y entidades (cap. 3)

## 3.3. APU-BC03 — Registro Resultados

## 3.3.1. Descripción y límites del dominio

Registro Resultados conserva la ejecución operativa de los Formularios. El contexto administra las Inspecciones confirmadas y las Respuestas registradas, manteniendo la independencia entre Fechas y Horas y preservando la referencia al Formulario/Sede concreto que dio origen a la captura. 

La navegación de la interfaz no produce persistencia por sí misma. Una Inspección se crea únicamente cuando el Guardado es válido. El contexto no modifica la definición de Formularios, no administra alcance de datos y no redefine permisos de Seguridad. 

## 3.3.2. Interacción con otros Bounded Contexts

Consume BC01 para verificar la efectividad del contexto operativo. 

Consume BC02 para resolver el Formulario/Sede y la configuración de Preguntas. 

Consume BC04 para validar que el Usuario posea alcance vigente sobre Negocio/Sede y Tipo de Formulario. 

Entrega a BC05 hechos auditables de creación de Inspecciones y modificaciones posteriores de Respuestas. 

Recibe desde BC06 acciones offline validadas que deben aplicarse sobre el mismo modelo operativa. 

## 3.3.3. Entidades principales h_inspecciones

|**Propósito funcional**|Representa un Guardado efectivo de resultados para un<br>Formulario/Sede en una Fecha y Hora operativas determinadas.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; config_formularios_sedes_id; fecha_hora_inspeccion;<br>usuario_registro_id; version_registro; fecha_ultima_modificacion;<br>los seis atributos de auditoría.|
|**Relaciones**<br>**principales**|Pertenece a config_formularios_sedes y agrupa h_respuestas.<br>Puede ser referenciada por h_acciones_sincronizacion.|
|**Invariantes / reglas**<br>**de coherencia**|Debe existir como máximo una Inspección por Formulario/Sede +<br>Fecha/Hora. Cambiar de Fecha u Hora no crea una Inspección. La<br>Hora operativa y la fecha técnica de servidor son conceptos<br>diferentes.|

<!-- pdf p.47 -->
|**Propósito funcional**|Representa un Guardado efectivo de resultados para un<br>Formulario/Sede en una Fecha y Hora operativas determinadas.|
|---|---|
|**Vigencia / ciclo de**|Se crea al Guardar válidamente. La edición actualiza la misma|
|**vida**|Inspección; no se crea una segunda para la misma combinación.|

## h_respuestas

|**Propósito funcional**|Representa el valor efectivamente registrado para una Pregunta<br>dentro de una Inspección.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; h_inspecciones_id; ms_preguntas_id; valor_numerico;<br>valor_texto; config_preguntas_opciones_id; referencias de<br>creación y actualización.|
|**Relaciones**<br>**principales**|Pertenece a h_inspecciones y ms_preguntas.<br>config_preguntas_opciones_id, cuando existe, debe pertenecer a<br>una opción de la misma Pregunta.|
|**Invariantes / reglas**<br>**de coherencia**|Existe como máximo una Respuesta por Inspección + Pregunta.<br>Solo se informa el tipo de valor compatible con la naturaleza de la<br>Pregunta. Título/División no genera Respuesta. Una opcional<br>nunca respondida no genera fila; retirar una existente conserva su<br>identidad con valor NULL.|
|**Vigencia / ciclo de**<br>**vida**|Una Respuesta existente puede modificarse. Si una respuesta<br>opcional previamente informada se limpia, deja de existir como<br>respuesta operativa vigente y el cambio se audita.|

## 3.3.4. Reglas de negocio consolidadas del dominio

La identidad funcional de una Inspección es Formulario/Sede + Fecha/Hora. 

La misma estructura de Formulario se mantiene al navegar entre Horas del mismo contexto y Tipo de Formulario; los valores son propios de cada Hora. 

Al regresar a una Hora guardada se recuperan sus valores. 

Una Hora sin Inspección presenta la misma estructura sin copiar valores de otra Hora. 

Nueva Inspección agrega una nueva Hora y utiliza el mismo Formulario/Sede resuelto. 

Los minutos son válidos; no se restringe la Hora a :00 o :30. 

El Resumen debe mostrar la Hora real de la Inspección. 

0 es un valor numérico válido. 

Texto obligatorio vacío o compuesto solo por espacios no constituye una respuesta válida. 

Preguntas ocultas, INACTIVAS o de tipo Título/División no participan en obligatoriedad. 

## 3.3.5. Eventos funcionales relevantes

Creación confirmada de una Inspección. 

Modificación posterior de una Inspección existente. 

Modificación de una Respuesta.

<!-- pdf p.48 -->
Eliminación operativa de una Respuesta opcional previamente registrada, auditada como valor anterior → NULL. 

Aplicación confirmada de una modificación originada mediante sincronización. Los rechazos se conservan en su historial y trazabilidad técnica sin registrarlos como cambios funcionales aplicados.
