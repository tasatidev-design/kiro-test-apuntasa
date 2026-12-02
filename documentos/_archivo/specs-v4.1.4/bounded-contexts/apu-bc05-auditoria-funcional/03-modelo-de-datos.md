---
titulo: "APU-BC05 — Auditoría Funcional — Modelo de datos"
tipo: modelo-datos
bc: APU-BC05
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 183-235
---
# APU-BC05 — Auditoría Funcional — Modelo de datos

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.5. APU-BC05 — Auditoría Funcional

Tablas representadas: cat_acciones_auditoria, cat_tipos_objeto_auditoria, h_operaciones_auditoria, h_eventos_auditoria. 

Figura 6.5. Modelo de datos de APU-BC05 — Auditoría Funcional. 

Relaciones físicas internas mostradas: 3. Las dependencias con otros contextos se describen en 6.3.
![Diagrama/mockup — pág. 183](../../assets/p183.png)


<!-- pdf p.184 -->

## Parte B — Diccionario de datos (6.2)

## 6.2.5. APU-BC05 — Auditoría Funcional

## 6.2.5.1. cat_acciones_auditoria

Clasificación de acciones funcionales auditables. 

Clave primaria: id (PK_cat_acciones_auditoria). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_acciones_auditoria_codigo (codigo)

<!-- pdf p.228 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_cat_acciones_auditoria<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de acción<br>auditable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|codigo|Tipo: varchar(50)<br>Longitud/precisión: Longitud<br>50<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Individual;<br>UQ_cat_acciones_auditoria_c<br>odigo|Descripción: Código funcional.<br>Dominio: CREAR, MODIFICAR,<br>INACTIVAR, REACTIVAR, ASIGNAR y<br>RETIRAR.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre de acción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|

<!-- pdf p.229 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.5.2. cat_tipos_objeto_auditoria

Clasificación del objeto funcional auditado. 

Clave primaria: id (PK_cat_tipos_objeto_auditoria). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_tipos_objeto_auditoria_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_cat_tipos_objeto_auditoria<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de tipo de objeto.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|codigo|Tipo: varchar(50)<br>Longitud/precisión: Longitud<br>50<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Individual;<br>UQ_cat_tipos_objeto_auditoria<br>_codigo|Descripción: Código del tipo de objeto.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|

<!-- pdf p.230 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|

<!-- pdf p.231 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.|
||REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.5.3. h_operaciones_auditoria

Cabecera de operación funcional ejecutada. 

Clave primaria: id (PK_h_operaciones_auditoria). Campos documentados: 11. 

Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_h_operaciones_auditoria<br>FK: No declarada<br>UQ: No declarada|Descripción: Operación funcional auditada.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|usuario_actor_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|cat_acciones_auditoria_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_acciones_auditoria.id;<br>FK_h_operaciones_auditoria_<br>cat_acciones_auditoria<br>UQ: No declarada|Descripción: Acción ejecutada.<br>Dominio: Identificador existente en<br>cat_acciones_auditoria.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|motivo|Tipo: nvarchar(500)<br>Longitud/precisión: Longitud<br>500<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Motivo funcional de la<br>modificación cuando corresponda; no<br>almacena errores técnicos.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|

<!-- pdf p.232 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_operacion|Tipo: datetime2<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha/hora de la operación.<br>Dominio: Fecha u hora representable por el<br>tipo declarado.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

<!-- pdf p.233 -->
## 6.2.5.4. h_eventos_auditoria

Detalle de los objetos y atributos afectados en una operación. 

Clave primaria: id (PK_h_eventos_auditoria). Campos documentados: 14. 

Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_h_eventos_auditoria<br>FK: No declarada<br>UQ: No declarada|Descripción: Evento detallado.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|h_operaciones_auditoria_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK:<br>h_operaciones_auditoria.id;<br>FK_h_eventos_auditoria_h_op<br>eraciones_auditoria<br>UQ: No declarada|Descripción: Operación que agrupa el<br>evento.<br>Dominio: Identificador existente en<br>h_operaciones_auditoria.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_tipos_objeto_auditoria_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK:<br>cat_tipos_objeto_auditoria.id;<br>FK_h_eventos_auditoria_cat_ti<br>pos_objeto_auditoria<br>UQ: No declarada|Descripción: Tipo de objeto afectado.<br>Dominio: Identificador existente en<br>cat_tipos_objeto_auditoria.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|objeto_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador del objeto<br>funcional afectado.<br>Dominio: Identificador del objeto auditado<br>junto con cat_tipos_objeto_auditoria_id.<br>Observaciones: Referencia polimórfica; no<br>es una FK física a todas las entidades del<br>módulo.|
|valor_anterior|Tipo: nvarchar(2000)<br>Longitud/precisión: Longitud<br>2000<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Representación anterior.<br>Dominio: Representación textual del valor<br>anterior o nuevo.<br>Observaciones: No transforma la Auditoría<br>en una copia completa de los datos<br>operativos.|

<!-- pdf p.234 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|valor_nuevo|Tipo: nvarchar(2000)<br>Longitud/precisión: Longitud<br>2000<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Representación nueva.<br>Dominio: Representación textual del valor<br>anterior o nuevo.<br>Observaciones: No transforma la Auditoría<br>en una copia completa de los datos<br>operativos.|
|detalle|Tipo: nvarchar(2000)<br>Longitud/precisión: Longitud<br>2000<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Contexto funcional adicional.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|campo_modificado|Tipo: varchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre técnico del atributo<br>modificado cuando el evento corresponde<br>a un cambio de campo.<br>Dominio: Nombre técnico estable del<br>atributo modificado, cuando corresponda.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.235 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
