---
titulo: "APU-BC05 — Auditoría Funcional — Modelo de datos"
tipo: modelo-datos
bc: APU-BC05
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 210-255
---
# APU-BC05 — Auditoría Funcional — Modelo de datos

> **Fuente normativa:** este diccionario proviene del Documento Funcional V4.2.0, que es la fuente que define los campos. El MER del draw.io es solo informativo. La versión consolidada para DDL, con las correcciones aplicadas, está en [../../modelo-de-datos/00-modelo-fisico-vigente.md](../../modelo-de-datos/00-modelo-fisico-vigente.md).
> Correcciones que aplican a este BC: C-01 (`autorizado_por` es NULL), C-02 (`creado_por` es NOT NULL).

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.5. APU-BC05 — Auditoría Funcional

Tablas representadas: cat_acciones_auditoria, cat_tipos_objeto_auditoria, h_operaciones_auditoria, h_eventos_auditoria. 

|**Entidad**|**Campos propios y de coordinación**|
|---|---|
|cat_acciones_auditoria|id, codigo, nombre, descripcion|
|cat_tipos_objeto_auditoria|id, codigo, nombre, descripcion|
|h_operaciones_auditoria|id, usuario_actor_id, cat_acciones_auditoria_id, motivo, fecha_operacion|
|h_eventos_auditoria|id, h_operaciones_auditoria_id, cat_tipos_objeto_auditoria_id, objeto_id,<br>valor_anterior, valor_nuevo, detalle, campo_modificado|

Cada entidad incluye además fecha_creacion, fecha_actualizacion, fecha_autorizo, creado_por, actualizado_por y autorizado_por con los dominios definidos en su entrada del diccionario. Las PK identifican la entidad y las FK conservan las relaciones enumeradas en 6.3. 

Figura 6.5. Modelo de datos de APU-BC05 — Auditoría Funcional. 

Relaciones físicas internas mostradas: 3. Las dependencias con otros contextos se describen en 6.3.

<!-- pdf p.211 -->

## Parte B — Diccionario de datos (6.2)

## 6.2.5. APU-BC05 — Auditoría Funcional

## 6.2.5.1. cat_acciones_auditoria

Clasificación de acciones funcionales auditables. 

Clave primaria: id (PK_cat_acciones_auditoria). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_acciones_auditoria_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_cat_acciones_auditoria<br>FK: No<br>UQ: No|Descripción: Identificador de acción<br>auditable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|codigo|Tipo: varchar(50)<br>Longitud/precisión: Longitud<br>50<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Individual;<br>UQ_cat_acciones_auditoria_c<br>odigo|Descripción: Código funcional.<br>Dominio: CREAR, MODIFICAR,<br>INACTIVAR, REACTIVAR, ASIGNAR y<br>RETIRAR.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Nombre de acción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.249 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.5.2. cat_tipos_objeto_auditoria

Clasificación del objeto funcional auditado.

<!-- pdf p.250 -->
Clave primaria: id (PK_cat_tipos_objeto_auditoria). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_tipos_objeto_auditoria_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_cat_tipos_objeto_auditoria<br>FK: No<br>UQ: No|Descripción: Identificador de tipo de objeto.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|codigo|Tipo: varchar(50)<br>Longitud/precisión: Longitud<br>50<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Individual;<br>UQ_cat_tipos_objeto_auditoria<br>_codigo|Descripción: Código del tipo de objeto.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Nombre.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|

<!-- pdf p.251 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.5.3. h_operaciones_auditoria

Cabecera de operación funcional ejecutada. 

Clave primaria: id (PK_h_operaciones_auditoria). Campos documentados: 11. 

Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_h_operaciones_auditoria<br>FK: No<br>UQ: No|Descripción: Operación funcional auditada.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|usuario_actor_id|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No|Descripción: Identificador de Usuario<br>de Seguridad NOVA para el hecho<br>funcional indicado.<br>Dominio: ID externo opaco<br>varchar(100); comparación exacta y<br>estable.<br>Observaciones: REF lógica sin FK<br>física externa; no concede permisos ni<br>crea identidad local.|

<!-- pdf p.252 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|cat_acciones_auditoria_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_acciones_auditoria.id;<br>FK_h_operaciones_auditoria_<br>cat_acciones_auditoria<br>UQ: No|Descripción: Acción ejecutada.<br>Dominio: Identificador existente en<br>cat_acciones_auditoria.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|motivo|Tipo: nvarchar(500)<br>Longitud/precisión: Longitud<br>500<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Motivo funcional de la<br>modificación cuando corresponda; no<br>almacena errores técnicos.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_operacion|Tipo: datetime2<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha/hora de la operación.<br>Dominio: Fecha u hora representable por el<br>tipo declarado.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.253 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.5.4. h_eventos_auditoria

Detalle de los objetos y atributos afectados en una operación. 

Clave primaria: id (PK_h_eventos_auditoria). Campos documentados: 14. 

Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_h_eventos_auditoria<br>FK: No<br>UQ: No|Descripción: Evento detallado.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|h_operaciones_auditoria_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK:<br>h_operaciones_auditoria.id;<br>FK_h_eventos_auditoria_h_op<br>eraciones_auditoria<br>UQ: No|Descripción: Operación que agrupa el<br>evento.<br>Dominio: Identificador existente en<br>h_operaciones_auditoria.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_tipos_objeto_auditoria_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK:<br>cat_tipos_objeto_auditoria.id;<br>FK_h_eventos_auditoria_cat_ti<br>pos_objeto_auditoria<br>UQ: No|Descripción: Tipo de objeto afectado.<br>Dominio: Identificador existente en<br>cat_tipos_objeto_auditoria.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.254 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|objeto_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Identificador del objeto<br>funcional afectado.<br>Dominio: Identificador del objeto auditado<br>junto con cat_tipos_objeto_auditoria_id.<br>Observaciones: Referencia polimórfica; no<br>es una FK física a todas las entidades del<br>módulo.|
|valor_anterior|Tipo: nvarchar(2000)<br>Longitud/precisión: Longitud<br>2000<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Representación anterior.<br>Dominio: Representación textual del valor<br>anterior o nuevo.<br>Observaciones: No transforma la Auditoría<br>en una copia completa de los datos<br>operativos.|
|valor_nuevo|Tipo: nvarchar(2000)<br>Longitud/precisión: Longitud<br>2000<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Representación nueva.<br>Dominio: Representación textual del valor<br>anterior o nuevo.<br>Observaciones: No transforma la Auditoría<br>en una copia completa de los datos<br>operativos.|
|detalle|Tipo: nvarchar(2000)<br>Longitud/precisión: Longitud<br>2000<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Contexto funcional adicional.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|campo_modificado|Tipo: varchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Nombre técnico del atributo<br>modificado cuando el evento corresponde<br>a un cambio de campo.<br>Dominio: Nombre técnico estable del<br>atributo modificado, cuando corresponda.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|

<!-- pdf p.255 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
