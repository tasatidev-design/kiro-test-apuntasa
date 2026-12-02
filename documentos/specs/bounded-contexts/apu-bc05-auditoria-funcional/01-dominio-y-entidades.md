---
titulo: "APU-BC05 — Auditoría Funcional — Dominio, límites y entidades (cap. 3)"
tipo: dominio
bc: APU-BC05
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 49-52
---
# APU-BC05 — Auditoría Funcional — Dominio, límites y entidades (cap. 3)

## 3.5. APU-BC05 — Auditoría Funcional

## 3.5.1. Descripción y límites del dominio

Auditoría Funcional conserva evidencia estructurada de cambios funcionales relevantes ejecutados dentro de APUNTASA. Registra hechos ocurridos, pero no autoriza operaciones ni mantiene el estado vigente de los objetos auditados. 

El contexto diferencia una Operación de Auditoría, que agrupa la acción funcional ejecutada, de los Eventos de Auditoría que detallan los objetos o campos afectados. No sustituye logging técnico, telemetría ni observabilidad de infraestructura. 

## 3.5.2. Interacción con otros Bounded Contexts

Recibe de BC01 cambios relevantes de estructura operativa. 

Recibe de BC02 cambios relevantes de Formularios, Preguntas y configuraciones. 

Recibe de BC03 creación de Inspecciones y modificaciones posteriores de Resultados. 

Recibe de BC04 asignaciones, modificaciones y retiros de alcance. 

Puede registrar el actor mediante referencia lógica a Seguridad NOVA. 

## 3.5.3. Entidades principales

## cat_acciones_auditoria

<!-- pdf p.50 -->
|**Propósito funcional**|Catálogo de acciones funcionales auditables.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; codigo; nombre; descripcion.|
|**Relaciones**<br>**principales**|Es referenciado por h_operaciones_auditoria.|
|**Invariantes / reglas**<br>**de coherencia**|Clasifica acciones auditables del contexto BC05. No debe<br>confundirse con Permisos ni con un catálogo de acciones de<br>Seguridad.|
|**Vigencia / ciclo de**<br>**vida**|No posee ciclo ACTIVO/INACTIVO funcional en el modelo de<br>datos.|

## cat_tipos_objeto_auditoria

|**Propósito funcional**|Catálogo que identifica la naturaleza del objeto funcional afectado<br>por un Evento de Auditoría.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; codigo; nombre; descripcion.|
|**Relaciones**<br>**principales**|Es referenciado por h_eventos_auditoria.|
|**Invariantes / reglas**<br>**de coherencia**|Permite interpretar objeto_id sin crear una FK opcional diferente<br>para cada entidad auditable.|
|**Vigencia / ciclo de**<br>**vida**|No posee ciclo ACTIVO/INACTIVO funcional en el modelo de<br>datos.|

## h_operaciones_auditoria

|**Propósito funcional**|Agrupa una operación funcional auditable ejecutada por un actor.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; usuario_actor_id; cat_acciones_auditoria_id; motivo opcional;<br>fecha_operacion.|
|**Relaciones**<br>**principales**|Referencia lógicamente al Usuario de Seguridad NOVA y se<br>relaciona con cat_acciones_auditoria. Agrupa uno o más<br>h_eventos_auditoria.|
|**Invariantes / reglas**<br>**de coherencia**|El motivo almacena contexto funcional cuando corresponda y no<br>errores técnicos. Una operación puede contener múltiples<br>eventos.|

<!-- pdf p.51 -->
|**Propósito funcional**|Agrupa una operación funcional auditable ejecutada por un actor.|
|---|---|
|**Vigencia / ciclo de**<br>**vida**|Histórico append-oriented de hechos auditables; no representa<br>estado operativa vigente.|
|**h_eventos_auditoria**||
|**Propósito funcional**|Representa el detalle de un objeto o campo afectado dentro de<br>una Operación de Auditoría.|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; h_operaciones_auditoria_id; cat_tipos_objeto_auditoria_id;<br>objeto_id; campo_modificado; valor_anterior; valor_nuevo; detalle.|
|**Relaciones**<br>**principales**|Pertenece a h_operaciones_auditoria y cat_tipos_objeto_auditoria.|
|**Invariantes / reglas**<br>**de coherencia**|Tipo de Objeto + objeto_id identifican el objeto auditado. Cuando<br>una operación modifica varios campos, cada campo puede<br>generar un evento propio. BC05 no replica el contenido operativa<br>completo.|
|**Vigencia / ciclo de**<br>**vida**|Histórico. No se utiliza como fuente del estado actual del objeto<br>auditado.|

## 3.5.4. Reglas de negocio consolidadas del dominio

Acciones base: CREAR, MODIFICAR, INACTIVAR, REACTIVAR, ASIGNAR y RETIRAR. 

Una Operación puede agrupar múltiples Eventos. 

Una modificación de varios campos puede producir un Evento por cada campo modificado. 

campo_modificado utiliza una denominación técnica estable. 

La creación de una Inspección no serializa todas sus Respuestas dentro de Auditoría. 

Abrir pantallas, navegar, filtrar, buscar o visualizar Reportes/Gráficos no son cambios funcionales auditables por sí mismos. 

Errores técnicos, timeouts, excepciones y telemetría pertenecen a logging/observabilidad técnica. 

Auditoría no constituye versionamiento completo de Formularios ni de maestros. 

## 3.5.5. Eventos funcionales relevantes

BC05 materializa los eventos de auditoría generados por hechos relevantes de otros contextos. Entre ellos pueden encontrarse: 

Creación, modificación, inactivación o reactivación de maestros administrables. 

Creación o modificación de Formularios, Preguntas y configuraciones. 

Asignación o retiro de relaciones funcionales. 

Creación de una Inspección. 

Modificación posterior de Respuestas.

<!-- pdf p.52 -->
Asignación, modificación o retiro de alcance de datos.
