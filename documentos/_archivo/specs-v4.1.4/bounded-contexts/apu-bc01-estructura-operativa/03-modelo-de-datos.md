---
titulo: "APU-BC01 — Estructura Operativa — Modelo de datos"
tipo: modelo-datos
bc: APU-BC01
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 177-205
---
# APU-BC01 — Estructura Operativa — Modelo de datos

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.1. APU-BC01 — Estructura Operativa

Tablas representadas: cat_estados, ms_negocios, ms_sedes, config_negocios_sedes, ms_categorias_proceso, ms_procesos, ms_equipos, cat_tipos_formulario, cat_tipos_pregunta, cat_unidades_medida.

<!-- pdf p.178 -->
Figura 6.1. Modelo de datos de APU-BC01 — Estructura Operativa.
![Diagrama/mockup — pág. 178](../../assets/p178.png)


<!-- pdf p.179 -->
Relaciones físicas internas mostradas: 12. Las dependencias con otros contextos se describen en 6.3.

## Parte B — Diccionario de datos (6.2)

## 6.2.1. APU-BC01 — Estructura Operativa

## 6.2.1.1. cat_estados

Catálogo compartido de estados de maestros y configuraciones. 

Clave primaria: id (PK_cat_estados). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_estados_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_cat_estados<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador del estado.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|codigo|Tipo: varchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Individual;<br>UQ_cat_estados_codigo|Descripción: Código estable del estado.<br>Dominio: Código estable de estado;<br>ACTIVO e INACTIVO para disponibilidad<br>funcional.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|nombre|Tipo: varchar(60)<br>Longitud/precisión: Longitud<br>60<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre del estado.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|

<!-- pdf p.186 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|descripcion|Tipo: varchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción funcional.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

<!-- pdf p.187 -->
## 6.2.1.2. ms_negocios

Identidad y estado de las unidades de negocio. 

Clave primaria: id (PK_ms_negocios). Campos documentados: 13. 

Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_ms_negocios<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre de la Unidad de<br>Negocio.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|codigo_origen_sap|Tipo: varchar(80)<br>Longitud/precisión: Longitud<br>80<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Código de correspondencia<br>del registro en SAP. No sustituye el ID<br>interno de NOVA.<br>Dominio: Opcional; admite NULL cuando el<br>registro no tiene correspondencia SAP.<br>Observaciones: Sin unicidad adicional<br>declarada.|
|fecha_sincronizacion|Tipo: datetime2<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha de la última<br>sincronización exitosa; NULL si no existe<br>sincronización.<br>Dominio: Opcional; admite NULL.<br>Observaciones: Sin unicidad adicional<br>declarada.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_negocios_cat_estados<br>UQ: No declarada|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|

<!-- pdf p.188 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|

<!-- pdf p.189 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.|
||REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.3. ms_sedes

Identidad y estado de las Plantas/Sedes. 

Clave primaria: id (PK_ms_sedes). Campos documentados: 13. 

Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_ms_sedes<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre de<br>Sede/Planta/Centro.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|codigo_origen_sap|Tipo: varchar(80)<br>Longitud/precisión: Longitud<br>80<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Código de correspondencia<br>del registro en SAP. No sustituye el ID<br>interno de NOVA.<br>Dominio: Opcional; admite NULL cuando el<br>registro no tiene correspondencia SAP.<br>Observaciones: Sin unicidad adicional<br>declarada.|
|fecha_sincronizacion|Tipo: datetime2<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha de la última<br>sincronización exitosa; NULL si no existe<br>sincronización.<br>Dominio: Opcional; admite NULL.<br>Observaciones: Sin unicidad adicional<br>declarada.|

<!-- pdf p.190 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_sedes_cat_estados<br>UQ: No declarada|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|

<!-- pdf p.191 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.|
||REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.4. config_negocios_sedes

Relación identificada entre Negocio y Sede. 

Clave primaria: id (PK_config_negocios_sedes). Campos documentados: 11. 

## Unicidad e índices declarados: UQ

UQ_config_negocios_sedes_ms_negocios_id_ms_sedes_id (ms_negocios_id, ms_sedes_id) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_config_negocios_sedes<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de la relación.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|ms_negocios_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_negocios.id;<br>FK_config_negocios_sedes_m<br>s_negocios<br>UQ: Compuesta<br>(ms_negocios_id,<br>ms_sedes_id);<br>UQ_config_negocios_sedes_<br>ms_negocios_id_ms_sedes_id|Descripción: Negocio relacionado.<br>Dominio: Identificador existente en<br>ms_negocios.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|ms_sedes_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_sedes.id;<br>FK_config_negocios_sedes_m<br>s_sedes<br>UQ: Compuesta<br>(ms_negocios_id,<br>ms_sedes_id);<br>UQ_config_negocios_sedes_<br>ms_negocios_id_ms_sedes_id|Descripción: Sede relacionada.<br>Dominio: Identificador existente en<br>ms_sedes.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|

<!-- pdf p.192 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_config_negocios_sedes_c<br>at_estados<br>UQ: No declarada|Descripción: Estado vigente de la relación.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.193 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.5. ms_categorias_proceso

Categorías dentro de un Negocio. 

Clave primaria: id (PK_ms_categorias_proceso). Campos documentados: 12. 

Unicidad e índices declarados: UQ UQ_ms_categorias_proceso_ms_negocios_id_nombre (ms_negocios_id, nombre) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_ms_categorias_proceso<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|ms_negocios_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_negocios.id;<br>FK_ms_categorias_proceso_<br>ms_negocios<br>UQ: Compuesta<br>(ms_negocios_id, nombre);<br>UQ_ms_categorias_proceso_<br>ms_negocios_id_nombre|Descripción: Negocio al que pertenece.<br>Dominio: Identificador existente en<br>ms_negocios.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|

<!-- pdf p.194 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Compuesta<br>(ms_negocios_id, nombre);<br>UQ_ms_categorias_proceso_<br>ms_negocios_id_nombre|Descripción: Nombre de la categoría de<br>proceso.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_categorias_proceso_c<br>at_estados<br>UQ: No declarada|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|

<!-- pdf p.195 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.6. ms_procesos

Procesos pertenecientes a una Categoría. 

Clave primaria: id (PK_ms_procesos). Campos documentados: 12. 

Unicidad e índices declarados: UQ UQ_ms_procesos_ms_categorias_proceso_id_nombre (ms_categorias_proceso_id, nombre) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_ms_procesos<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|

<!-- pdf p.196 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|ms_categorias_proceso_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_categorias_proceso.id;<br>FK_ms_procesos_ms_categori<br>as_proceso<br>UQ: Compuesta<br>(ms_categorias_proceso_id,<br>nombre);<br>UQ_ms_procesos_ms_categor<br>ias_proceso_id_nombre|Descripción: Categoría a la que pertenece.<br>Dominio: Identificador existente en<br>ms_categorias_proceso.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Compuesta<br>(ms_categorias_proceso_id,<br>nombre);<br>UQ_ms_procesos_ms_categor<br>ias_proceso_id_nombre|Descripción: Nombre del proceso.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_procesos_cat_estados<br>UQ: No declarada|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|

<!-- pdf p.197 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.7. ms_equipos

Equipos pertenecientes a un Proceso. 

Clave primaria: id (PK_ms_equipos). Campos documentados: 13. 

Unicidad e índices declarados: UQ UQ_ms_equipos_ms_procesos_id_nombre (ms_procesos_id, nombre)

<!-- pdf p.198 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_ms_equipos<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|ms_procesos_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_procesos.id;<br>FK_ms_equipos_ms_procesos<br>UQ: Compuesta<br>(ms_procesos_id, nombre);<br>UQ_ms_equipos_ms_proceso<br>s_id_nombre|Descripción: Proceso al que pertenece.<br>Dominio: Identificador existente en<br>ms_procesos.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Compuesta<br>(ms_procesos_id, nombre);<br>UQ_ms_equipos_ms_proceso<br>s_id_nombre|Descripción: Nombre del equipo.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|codigo_origen_sap|Tipo: varchar(80)<br>Longitud/precisión: Longitud<br>80<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Código de correspondencia<br>del registro en SAP. No sustituye el ID<br>interno de NOVA.<br>Dominio: Opcional; admite NULL cuando el<br>registro no tiene correspondencia SAP.<br>Observaciones: Sin unicidad adicional<br>declarada.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_equipos_cat_estados<br>UQ: No declarada|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|

<!-- pdf p.199 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|

<!-- pdf p.200 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.|
||REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.8. cat_tipos_formulario

## Clasificación transversal de Formularios.

Clave primaria: id (PK_cat_tipos_formulario). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_tipos_formulario_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_cat_tipos_formulario<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador del tipo de<br>formulario.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|codigo|Tipo: varchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Individual;<br>UQ_cat_tipos_formulario_codi<br>go|Descripción: Código: CTP, CTQ,<br>PRUEBAS, REG_PROD.<br>Dominio: CTP, CTQ, PRUEBAS y<br>REG_PROD.<br>Observaciones: Etiquetas funcionales:<br>CTP, CTQ, Pruebas y Reg. PROD.;<br>catálogo transversal.|
|nombre|Tipo: nvarchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre visible.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción funcional.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|

<!-- pdf p.201 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.9. cat_tipos_pregunta

Naturaleza de las Preguntas. 

Clave primaria: id (PK_cat_tipos_pregunta). Campos documentados: 10.

<!-- pdf p.202 -->
Unicidad e índices declarados: UQ UQ_cat_tipos_pregunta_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_cat_tipos_pregunta<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador del tipo de<br>pregunta.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|codigo|Tipo: varchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Individual;<br>UQ_cat_tipos_pregunta_codig<br>o|Descripción: NUMERICO, TEXTO,<br>OPCION_MULTIPLE, TITULO.<br>Dominio: NUMERICO, TEXTO,<br>OPCION_MULTIPLE y TITULO_DIVISION.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Descripción funcional.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|nombre|Tipo: nvarchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre visible.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|

<!-- pdf p.203 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.10. cat_unidades_medida

Unidades y nomenclaturas para configuración numérica. 

Clave primaria: id (PK_cat_unidades_medida). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_unidades_medida_nomenclatura (nomenclatura). UQ UQ_cat_unidades_medida_nombre (nombre) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_cat_unidades_medida<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de unidad.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Individual;<br>UQ_cat_unidades_medida_no<br>mbre|Descripción: Nombre de la unidad.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Unicidad individual; la<br>comparación depende de la normalización<br>y collation aplicadas, no de una regla<br>nueva de este capítulo.|

<!-- pdf p.204 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|nomenclatura|Tipo: nvarchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Individual;<br>UQ_cat_unidades_medida_no<br>menclatura|Descripción: Símbolo/nomenclatura.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Unicidad individual; la<br>comparación depende de la normalización<br>y collation aplicadas, no de una regla<br>nueva de este capítulo.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_cat_unidades_medida_cat<br>_estados<br>UQ: No declarada|Descripción: Estado ACTIVO/INACTIVO de<br>la unidad.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.205 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
