---
titulo: "APU-BC06 — Sincronización Offline — Modelo de datos"
tipo: modelo-datos
bc: APU-BC06
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 184-237
---
# APU-BC06 — Sincronización Offline — Modelo de datos

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.6. APU-BC06 — Sincronización Offline

Tablas representadas: h_acciones_sincronizacion. 

Figura 6.6. Modelo de datos de APU-BC06 — Sincronización Offline. 

Relaciones físicas internas mostradas: 0. Las dependencias con otros contextos se describen en 6.3.
![Diagrama/mockup — pág. 184](../../assets/p184.png)


<!-- pdf p.185 -->

## Parte B — Diccionario de datos (6.2)

## 6.2.6. APU-BC06 — Sincronización Offline

## 6.2.6.1. h_acciones_sincronizacion

Identificación, recepción y resultado de una acción originada offline. 

Clave primaria: id (PK_h_acciones_sincronizacion). Campos documentados: 15. 

Unicidad e índices declarados: UQ UQ_h_acciones_sincronizacion_accion_id (accion_id). IX IX_h_acciones_sincronizacion_usuario_id_fecha_recepcion_servidor (usuario_id, fecha_recepcion_servidor) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|accion_id|Tipo: uniqueidentifier<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Individual;<br>UQ_h_acciones_sincronizacio<br>n_accion_id|Descripción: Identificador generado en<br>cliente para idempotencia.<br>Dominio: Identificador de acción único.<br>Observaciones: Se reutiliza en todos los<br>reintentos de la misma acción lógica para<br>idempotencia.|
|usuario_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|

<!-- pdf p.236 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|tipo_accion|Tipo: varchar(50)<br>Longitud/precisión: Longitud<br>50<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Acción enviada por el cliente.<br>Dominio: Código de la acción originada en<br>el cliente.<br>Observaciones: Valor controlado<br>funcionalmente; no se añade un catálogo<br>físico ni literales no definidos.|
|fecha_dispositivo|Tipo: datetime2<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Momento real registrado en<br>dispositivo.<br>Dominio: Fecha u hora representable por el<br>tipo declarado.<br>Observaciones: Momento registrado en el<br>dispositivo; no sustituye Hora operativa ni<br>define por sí solo todo el mecanismo de<br>precedencia.|
|fecha_recepcion_servidor|Tipo: datetime2<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Momento de<br>recepción/procesamiento.<br>Dominio: Fecha u hora representable por el<br>tipo declarado.<br>Observaciones: Recepción/procesamiento;<br>no usar orden de recepción como sustituto<br>de la última modificación realizada.|
|resultado|Tipo: varchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: APLICADA, RECHAZADA o<br>DUPLICADA.<br>Dominio: APLICADA, RECHAZADA o<br>DUPLICADA.<br>Observaciones: No admite estados locales<br>de presentación como Sincronizando o<br>Requiere revisión.|
|motivo_rechazo|Tipo: nvarchar(500)<br>Longitud/precisión: Longitud<br>500<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Causa cuando no se aplica.<br>Dominio: Causa funcional de rechazo<br>cuando corresponda.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|h_inspecciones_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: h_inspecciones.id;<br>FK_h_acciones_sincronizacion<br>_h_inspecciones<br>UQ: No declarada|Descripción: Inspección<br>resultante/relacionada cuando<br>corresponda.<br>Dominio: Identificador existente en<br>h_inspecciones.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_h_acciones_sincronizacio<br>n<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador interno eficiente.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|

<!-- pdf p.237 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
