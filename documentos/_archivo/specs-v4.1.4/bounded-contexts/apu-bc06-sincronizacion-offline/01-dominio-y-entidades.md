---
titulo: "APU-BC06 — Sincronización Offline — Dominio, límites y entidades (cap. 3)"
tipo: dominio
bc: APU-BC06
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 54-55
---
# APU-BC06 — Sincronización Offline — Dominio, límites y entidades (cap. 3)

## 3.6. APU-BC06 — Sincronización Offline

## 3.6.1. Descripción y límites del dominio

Sincronización Offline controla la recepción de acciones originadas en un cliente o dispositivo cuando la conectividad no es continua. Su responsabilidad es identificar cada acción, impedir reprocesamientos, registrar el resultado de procesamiento y coordinar la aplicación de cambios sobre Registro Resultados. 

El contexto no reemplaza las reglas de negocio de BC03. Toda acción debe ser revalidada en servidor antes de modificar información operacional. El servidor constituye la fuente de verdad. 

## 3.6.2. Interacción con otros Bounded Contexts

Consume identidad y capacidad desde Seguridad NOVA. 

Consulta BC04 para verificar alcance vigente. 

Consume BC02 para validar Formulario/Sede y configuración aplicable. 

Delega a BC03 la creación o actualización operacional de Inspecciones y Respuestas. 

Los cambios funcionales aplicados pueden producir trazabilidad en BC05. 

## 3.6.3. Entidad principal

## h_acciones_sincronizacion

|**Propósito funcional**|Representa una acción originada en cliente/dispositivo y su<br>resultado de procesamiento en servidor.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; accion_id; usuario_id; tipo_accion; fecha_dispositivo;<br>fecha_recepcion_servidor; resultado; motivo_rechazo;<br>h_inspecciones_id opcional.|
|**Relaciones**<br>**principales**|Referencia lógicamente a Seguridad NOVA para Usuario y puede<br>relacionarse con h_inspecciones cuando la acción produce o<br>afecta una Inspección.|
|**Invariantes / reglas**<br>**de coherencia**|accion_id es único para idempotencia. resultado utiliza valores<br>controlados como APLICADA, RECHAZADA o DUPLICADA.<br>fecha_dispositivo no sustituye fecha_hora_inspeccion. Una acción<br>no puede crear una segunda Inspección para el mismo<br>Formulario/Sede + Fecha/Hora.|
|**Vigencia / ciclo de**<br>**vida**|Histórico de procesamiento de acciones. Un reenvío con el mismo<br>accion_id no vuelve a ejecutar la operación.|

## 3.6.4. Reglas de negocio consolidadas del dominio

El servidor es la fuente de verdad. 

Una acción con accion_id repetido se clasifica como DUPLICADA y no se reprocesa. 

Una acción offline debe volver a validar Usuario, Permiso, Alcance, Formulario/Sede y reglas de captura.

<!-- pdf p.55 -->
fecha_dispositivo representa el momento técnico de origen y no determina automáticamente la Fecha/Hora funcional de Inspección. 

No se aplica una política automática de último valor recibido gana. 

Dos acciones diferentes sobre la misma Inspección no son duplicadas por idempotencia; pueden requerir resolución de conflicto. 

## 3.6.5. Eventos funcionales relevantes

Recepción de una acción offline. 

Aplicación válida de una acción. 

Rechazo de una acción y registro del motivo. 

Detección de una acción duplicada. 

Asociación de la acción procesada con la Inspección resultante cuando corresponda.
