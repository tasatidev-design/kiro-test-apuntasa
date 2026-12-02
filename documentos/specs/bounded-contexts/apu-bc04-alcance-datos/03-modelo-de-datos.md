---
titulo: "APU-BC04 — Alcance Datos — Modelo de datos"
tipo: modelo-datos
bc: APU-BC04
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 210-248
---
# APU-BC04 — Alcance Datos — Modelo de datos

> **Fuente normativa:** este diccionario proviene del Documento Funcional V4.2.0, que es la fuente que define los campos. El MER del draw.io es solo informativo. La versión consolidada para DDL, con las correcciones aplicadas, está en [../../modelo-de-datos/00-modelo-fisico-vigente.md](../../modelo-de-datos/00-modelo-fisico-vigente.md).
> Correcciones que aplican a este BC: C-01 (`autorizado_por` es NULL), C-02 (`creado_por` es NOT NULL).

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.4. APU-BC04 — Alcance Datos

Tablas representadas: config_usuarios_alcances. 

|**Entidad**|**Campos propios y de coordinación**|
|---|---|
|config_usuarios_alcances|id, usuario_id, fecha_inicio, fecha_fin, config_negocios_sedes_id,<br>cat_tipos_formulario_id|

Cada entidad incluye además fecha_creacion, fecha_actualizacion, fecha_autorizo, creado_por, actualizado_por y autorizado_por con los dominios definidos en su entrada del diccionario. Las PK identifican la entidad y las FK conservan las relaciones enumeradas en 6.3. 

Figura 6.4. Modelo de datos de APU-BC04 — Alcance Datos. 

Relaciones físicas internas mostradas: 0. Las dependencias con otros contextos se describen en 6.3.

## Parte B — Diccionario de datos (6.2)

## 6.2.4. APU-BC04 — Alcance Datos

## 6.2.4.1. config_usuarios_alcances

Asignación de alcance de datos con vigencia. 

Clave primaria: id (PK_config_usuarios_alcances). Campos documentados: 12. 

## Unicidad e índices declarados: IX

IX_config_usuarios_alcances_usuario_id_config_negocios_sedes_id_cat_tipos_formulario_i d_fecha_fin (usuario_id, config_negocios_sedes_id, cat_tipos_formulario_id, fecha_fin). IX IX_config_usuarios_alcances_usuario_id_fecha_inicio_fecha_fin (usuario_id, fecha_inicio, fecha_fin) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_config_usuarios_alcances<br>FK: No<br>UQ: No|Descripción: Identificador del alcance.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|usuario_id|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No|Descripción: Identificador de Usuario<br>de Seguridad NOVA para el hecho<br>funcional indicado.<br>Dominio: ID externo opaco<br>varchar(100); comparación exacta y<br>estable.<br>Observaciones: REF lógica sin FK<br>física externa; no concede permisos ni<br>crea identidad local.|
|fecha_inicio|Tipo: date<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Inicio de vigencia.<br>Dominio: Fecha inicial de vigencia,<br>inclusiva por día completo.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.247 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_fin|Tipo: date<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fin de vigencia.<br>Dominio: NULL o Fecha Fin inclusiva no<br>anterior a Fecha Inicio.<br>Observaciones: No permitir solapamiento<br>para la misma combinación Usuario,<br>Negocio/Sede y Tipo.|
|config_negocios_sedes_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: config_negocios_sedes.id;<br>FK_config_usuarios_alcances<br>_config_negocios_sedes<br>UQ: No|Descripción: Unidad de Negocio + Sede<br>autorizada.<br>Dominio: Identificador existente en<br>config_negocios_sedes.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_tipos_formulario_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_tipos_formulario.id;<br>FK_config_usuarios_alcances<br>_cat_tipos_formulario<br>UQ: No|Descripción: Tipo de formulario autorizado:<br>CTP, CTQ, Pruebas o Reg. PROD.<br>Dominio: Identificador existente en<br>cat_tipos_formulario.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.248 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
