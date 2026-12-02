---
titulo: "APU-BC04 — Alcance Datos — Modelo de datos"
tipo: modelo-datos
bc: APU-BC04
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 181-227
---
# APU-BC04 — Alcance Datos — Modelo de datos

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.4. APU-BC04 — Alcance Datos

Tablas representadas: config_usuarios_alcances.

<!-- pdf p.182 -->

![Diagrama/mockup — pág. 182](../../assets/p182.png)


<!-- pdf p.183 -->
## Figura 6.4. Modelo de datos de APU-BC04 — Alcance Datos.

Relaciones físicas internas mostradas: 0. Las dependencias con otros contextos se describen en 6.3.

## Parte B — Diccionario de datos (6.2)

## 6.2.4. APU-BC04 — Alcance Datos

## 6.2.4.1. config_usuarios_alcances

Asignación de alcance de datos con vigencia. 

Clave primaria: id (PK_config_usuarios_alcances). Campos documentados: 13. 

## Unicidad e índices declarados: IX

IX_config_usuarios_alcances_usuario_id_config_negocios_sedes_id_cat_tipos_formulario_i d_fecha_fin (usuario_id, config_negocios_sedes_id, cat_tipos_formulario_id, fecha_fin). IX IX_config_usuarios_alcances_usuario_id_fecha_inicio_fecha_fin (usuario_id, fecha_inicio, fecha_fin) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_config_usuarios_alcances<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador del alcance.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|

<!-- pdf p.226 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|usuario_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_inicio|Tipo: date<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Inicio de vigencia.<br>Dominio: Fecha inicial de vigencia,<br>inclusiva por día completo.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_fin|Tipo: date<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fin de vigencia.<br>Dominio: NULL o Fecha Fin inclusiva no<br>anterior a Fecha Inicio.<br>Observaciones: No permitir solapamiento<br>para la misma combinación Usuario,<br>Negocio/Sede y Tipo.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Actor que modificó.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|config_negocios_sedes_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: config_negocios_sedes.id;<br>FK_config_usuarios_alcances<br>_config_negocios_sedes<br>UQ: No declarada|Descripción: Unidad de Negocio + Sede<br>autorizada.<br>Dominio: Identificador existente en<br>config_negocios_sedes.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_tipos_formulario_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_tipos_formulario.id;<br>FK_config_usuarios_alcances<br>_cat_tipos_formulario<br>UQ: No declarada|Descripción: Tipo de formulario autorizado:<br>CTP, CTQ, Pruebas o Reg. PROD.<br>Dominio: Identificador existente en<br>cat_tipos_formulario.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|

<!-- pdf p.227 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
