---
titulo: "APU-BC01 — Estructura Operativa — Modelo de datos"
tipo: modelo-datos
bc: APU-BC01
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 208-228
---
# APU-BC01 — Estructura Operativa — Modelo de datos

> **Fuente normativa:** este diccionario proviene del Documento Funcional V4.2.0, que es la fuente que define los campos. El MER del draw.io es solo informativo. La versión consolidada para DDL, con las correcciones aplicadas, está en [../../modelo-de-datos/00-modelo-fisico-vigente.md](../../modelo-de-datos/00-modelo-fisico-vigente.md).
> Correcciones que aplican a este BC: C-01 (`autorizado_por` es NULL), C-02 (`creado_por` es NOT NULL), C-03 (`cat_negocios.negocio_origen_id` admite NULL). Pendientes: P-01 (tipo de `negocio_origen_id` / `sede_origen_id`), P-03 (unicidad de `cat_negocios.nombre`).

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.1. APU-BC01 — Estructura Operativa

Tablas representadas: cat_estados, cat_negocios, config_negocios_sedes, ms_categorias_proceso, ms_procesos, ms_equipos, cat_tipos_formulario, cat_tipos_pregunta, cat_unidades_medida. Sedes es una referencia externa consumida por API. 

|**Entidad**|**Campos propios y de coordinación**|
|---|---|
|cat_estados|id, codigo, nombre, descripcion|
|cat_negocios|id, negocio_origen_id, nombre, cat_estados_id|
|config_negocios_sedes|id, cat_negocios_id, sede_origen_id, cat_estados_id|
|ms_categorias_proceso|id, cat_negocios_id, nombre, descripcion, cat_estados_id|
|ms_procesos|id, ms_categorias_proceso_id, nombre, descripcion, cat_estados_id|
|ms_equipos|id, ms_procesos_id, nombre, descripcion, cat_estados_id|
|cat_tipos_formulario|id, codigo, nombre, descripcion|
|cat_tipos_pregunta|id, codigo, descripcion, nombre|
|cat_unidades_medida|id, nombre, nomenclatura, cat_estados_id|

Cada entidad incluye además fecha_creacion, fecha_actualizacion, fecha_autorizo, creado_por, actualizado_por y autorizado_por con los dominios definidos en su entrada del diccionario. Las PK identifican la entidad y las FK conservan las relaciones enumeradas en 6.3. 

Figura 6.1. Modelo de datos de APU-BC01 — Estructura Operativa. 

Relaciones físicas internas mostradas: 12. Las dependencias con otros contextos se describen en 6.3.

## Parte B — Diccionario de datos (6.2)

## 6.2.1. APU-BC01 — Estructura Operativa

## 6.2.1.1. cat_estados

Catálogo compartido de estados de maestros y configuraciones. 

Clave primaria: id (PK_cat_estados). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_estados_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_cat_estados<br>FK: No<br>UQ: No|Descripción: Identificador del estado.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|codigo|Tipo: varchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Individual;<br>UQ_cat_estados_codigo|Descripción: Código estable del estado.<br>Dominio: Código estable de estado;<br>ACTIVO e INACTIVO para disponibilidad<br>funcional.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|nombre|Tipo: varchar(60)<br>Longitud/precisión: Longitud<br>60<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Nombre del estado.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.213 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|descripcion|Tipo: varchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Descripción funcional.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.2. cat_negocios

Identidad y estado de las unidades de negocio.

<!-- pdf p.214 -->
Clave primaria: id (PK_cat_negocios). Campos documentados: 10. Unicidad: negocio_origen_id individual estable y nombre local normalizado. 

Unicidad: negocio_origen_id individual estable y nombre local normalizado. El nombre se edita localmente sin modificar la identidad corporativa. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_cat_negocios<br>FK: No<br>UQ: No|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|nombre|Tipo: nvarchar(120)<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Nombre normalizado|Nombre local inicializado con el<br>nombre corporativo, editable con<br>permiso y auditoría. Las consultas,<br>incluidas las históricas, muestran su<br>valor vigente; editarlo no actualiza el<br>origen.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_cat_negocios_cat_estados<br>UQ: No|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|negocio_origen_id|Tipo: referencia externa opaca<br>estable<br>Obligatorio: Sí<br>FK: No física; referencia lógica<br>al origen corporativo<br>UQ: Individual|Identificador corporativo inmutable. Un<br>mismo origen no se incorpora dos veces.<br>El contrato de integración determina<br>representación y longitud sin convertirlo en<br>PK local.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|

<!-- pdf p.215 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.3. Referencia externa de Sedes

Identidad y estado de las Plantas/Sedes. 

Referencia externa de Sedes: no existe PK local ni diccionario de persistencia de Sedes; se consume el identificador estable de origen. 

La identidad de Sede procede del origen corporativo. APUNTASA exige unicidad de la asociación cat_negocios_id + sede_origen_id, sin definir unicidad local por nombre corporativo. 

|**Dato requerido**|**Contrato de consumo**|**Uso funcional**|
|---|---|---|
|**sede_origen_id**|**Referencia externa estable;**<br>**sin PK ni FK local de Sedes**|**Identifica la Sede en**<br>**config_negocios_sedes; no se utiliza el**<br>**nombre como clave.**|
|**codigo**|**Código del catálogo**<br>**corporativo**|**Solo lectura.**|
|**codigo_sap**|**Código SAP suministrado**<br>**por el origen**|**Solo lectura; no equivale a**<br>**mantenimiento local de Sedes.**|
|**nombre**|**Denominación del catálogo**<br>**corporativo**|**Solo lectura, usada en filtros y contexto**<br>**autorizado.**|

## 6.2.1.4. config_negocios_sedes

Relación identificada entre Negocio y Sede. 

Clave primaria: id (PK_config_negocios_sedes). Campos documentados: 10.

<!-- pdf p.216 -->
## Unicidad e índices declarados: UQ

UQ_config_negocios_sedes_cat_negocios_id_sede_origen_id (cat_negocios_id, sede_origen_id) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_config_negocios_sedes<br>FK: No<br>UQ: No|Descripción: Identificador de la relación.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|cat_negocios_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_negocios.id;<br>FK_config_negocios_sedes_c<br>at_negocios<br>UQ: Compuesta<br>(cat_negocios_id,<br>sede_origen_id);<br>UQ_config_negocios_sedes_c<br>at_negocios_id_sede_origen_i<br>d|Descripción: Negocio relacionado.<br>Dominio: Identificador existente en<br>cat_negocios.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|sede_origen_id|Tipo: referencia externa opaca<br>estable<br>Obligatorio: Sí<br>FK: No física; referencia lógica<br>a API de Sedes<br>UQ: Compuesta con<br>cat_negocios_id|Sede corporativa de solo lectura. La<br>asociación mantiene identidad local, estado<br>y auditoría; no crea una tabla local de<br>Sedes.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_config_negocios_sedes_c<br>at_estados<br>UQ: No|Descripción: Estado vigente de la relación.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|

<!-- pdf p.217 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.5. ms_categorias_proceso

Categorías dentro de un Negocio. 

Clave primaria: id (PK_ms_categorias_proceso). Campos documentados: 11. 

Unicidad e índices declarados: UQ UQ_ms_categorias_proceso_cat_negocios_id_nombre (cat_negocios_id, nombre) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_ms_categorias_proceso<br>FK: No<br>UQ: No|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|

<!-- pdf p.218 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|cat_negocios_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_negocios.id;<br>FK_ms_categorias_proceso_c<br>at_negocios<br>UQ: Compuesta<br>(cat_negocios_id, nombre);<br>UQ_ms_categorias_proceso_c<br>at_negocios_id_nombre|Descripción: Negocio al que pertenece.<br>Dominio: Identificador existente en<br>cat_negocios.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Compuesta<br>(cat_negocios_id, nombre);<br>UQ_ms_categorias_proceso_c<br>at_negocios_id_nombre|Descripción: Nombre de la categoría de<br>proceso.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_categorias_proceso_c<br>at_estados<br>UQ: No|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|

<!-- pdf p.219 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.6. ms_procesos

Procesos pertenecientes a una Categoría. 

Clave primaria: id (PK_ms_procesos). Campos documentados: 11. 

Unicidad e índices declarados: UQ UQ_ms_procesos_ms_categorias_proceso_id_nombre (ms_categorias_proceso_id, nombre) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_ms_procesos<br>FK: No<br>UQ: No|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|ms_categorias_proceso_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: ms_categorias_proceso.id;<br>FK_ms_procesos_ms_categori<br>as_proceso<br>UQ: Compuesta<br>(ms_categorias_proceso_id,<br>nombre);<br>UQ_ms_procesos_ms_categor<br>ias_proceso_id_nombre|Descripción: Categoría a la que pertenece.<br>Dominio: Identificador existente en<br>ms_categorias_proceso.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.220 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Compuesta<br>(ms_categorias_proceso_id,<br>nombre);<br>UQ_ms_procesos_ms_categor<br>ias_proceso_id_nombre|Descripción: Nombre del proceso.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_procesos_cat_estados<br>UQ: No|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.221 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.7. ms_equipos

Equipos pertenecientes a un Proceso. 

Clave primaria: id (PK_ms_equipos). Campos documentados: 11. Unicidad de nombre normalizado por Proceso. Equipo no conserva codigo_origen_sap. 

Unicidad e índices declarados: UQ UQ_ms_equipos_ms_procesos_id_nombre (ms_procesos_id, nombre) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_ms_equipos<br>FK: No<br>UQ: No|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|ms_procesos_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: ms_procesos.id;<br>FK_ms_equipos_ms_procesos<br>UQ: Compuesta<br>(ms_procesos_id, nombre);<br>UQ_ms_equipos_ms_proceso<br>s_id_nombre|Descripción: Proceso al que pertenece.<br>Dominio: Identificador existente en<br>ms_procesos.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Compuesta<br>(ms_procesos_id, nombre);<br>UQ_ms_equipos_ms_proceso<br>s_id_nombre|Descripción: Nombre del equipo.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.222 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Descripción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_equipos_cat_estados<br>UQ: No|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|

<!-- pdf p.223 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.8. cat_tipos_formulario

Clasificación transversal de Formularios. 

Clave primaria: id (PK_cat_tipos_formulario). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_tipos_formulario_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_cat_tipos_formulario<br>FK: No<br>UQ: No|Descripción: Identificador del tipo de<br>formulario.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|codigo|Tipo: varchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Individual;<br>UQ_cat_tipos_formulario_codi<br>go|Descripción: Código: CTP, CTQ,<br>PRUEBAS, REG_PROD.<br>Dominio: CTP, CTQ, PRUEBAS y<br>REG_PROD.<br>Observaciones: Etiquetas funcionales:<br>CTP, CTQ, Pruebas y Reg. PROD.;<br>catálogo transversal.|
|nombre|Tipo: nvarchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Nombre visible.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Descripción funcional.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|

<!-- pdf p.224 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.9. cat_tipos_pregunta

Naturaleza de las Preguntas. 

Clave primaria: id (PK_cat_tipos_pregunta). Campos documentados: 10. 

Unicidad e índices declarados: UQ UQ_cat_tipos_pregunta_codigo (codigo) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_cat_tipos_pregunta<br>FK: No<br>UQ: No|Descripción: Identificador del tipo de<br>pregunta.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|

<!-- pdf p.225 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|codigo|Tipo: varchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Individual;<br>UQ_cat_tipos_pregunta_codig<br>o|Descripción: NUMERICO, TEXTO,<br>OPCION_MULTIPLE, TITULO.<br>Dominio: NUMERICO, TEXTO,<br>OPCION_MULTIPLE y TITULO_DIVISION.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|descripcion|Tipo: nvarchar(255)<br>Longitud/precisión: Longitud<br>255<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Descripción funcional.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|nombre|Tipo: nvarchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Nombre visible.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.226 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.1.10. cat_unidades_medida

Unidades y nomenclaturas para configuración numérica. 

Clave primaria: id (PK_cat_unidades_medida). Campos documentados: 10.Unicidad e índices: UQ_cat_unidades_medida_nombre (nombre normalizado); UQ de nomenclatura. 

Unicidad e índices declarados: UQ UQ_cat_unidades_medida_nomenclatura (nomenclatura). UQ UQ_cat_unidades_medida_nombre (nombre) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_cat_unidades_medida<br>FK: No<br>UQ: No|Descripción: Identificador de unidad.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|nombre|Tipo: nvarchar(120)<br>Longitud/precisión: Longitud<br>120<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ:<br>UQ_cat_unidades_medida_<br>nombre|Descripción: Nombre de la unidad.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Unicidad individual; la<br>comparación depende de la<br>normalización y collation aplicadas, no<br>de una regla nueva de este capítulo.<br>Unicidad: nombre único al retirar<br>espacios exteriores y comparar sin<br>diferencias de mayúsculas; la<br>normalización se aplica antes del<br>Guardado.|

<!-- pdf p.227 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|nomenclatura|Tipo: nvarchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Individual;<br>UQ_cat_unidades_medida_no<br>menclatura|Descripción: Símbolo/nomenclatura.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Unicidad individual; la<br>comparación depende de la normalización<br>y collation aplicadas, no de una regla<br>nueva de este capítulo.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_cat_unidades_medida_cat<br>_estados<br>UQ: No|Descripción: Estado ACTIVO/INACTIVO de<br>la unidad.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|

<!-- pdf p.228 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
