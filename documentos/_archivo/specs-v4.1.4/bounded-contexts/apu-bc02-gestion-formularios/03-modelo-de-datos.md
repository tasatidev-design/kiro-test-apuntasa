---
titulo: "APU-BC02 — Gestión Formularios — Modelo de datos"
tipo: modelo-datos
bc: APU-BC02
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 179-220
---
# APU-BC02 — Gestión Formularios — Modelo de datos

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.2. APU-BC02 — Gestión Formularios

Tablas representadas: ms_formularios, config_formularios_sedes, ms_preguntas, config_preguntas_numericas, config_preguntas_sedes, config_preguntas_opciones.
![Diagrama/mockup — pág. 179](../../assets/p179.png)


<!-- pdf p.180 -->
## Figura 6.2. Modelo de datos de APU-BC02 — Gestión Formularios.

Relaciones físicas internas mostradas: 6. Las dependencias con otros contextos se describen en 6.3.

## Parte B — Diccionario de datos (6.2)

## 6.2.2. APU-BC02 — Gestión Formularios

## 6.2.2.1. ms_formularios

Definición de Formulario asociada a Equipo y Tipo. 

Clave primaria: id (PK_ms_formularios). Campos documentados: 13. 

Unicidad e índices declarados: IX 

IX_ms_formularios_ms_equipos_id_cat_tipos_formulario_id_nombre_cat_estados_id (ms_equipos_id, cat_tipos_formulario_id, nombre, cat_estados_id). UQ_ms_formularios_ms_equipos_id_cat_tipos_formulario_id_nombre: unicidad de (ms_equipos_id, cat_tipos_formulario_id, nombre) únicamente para estado ACTIVO; resolver por catálogo, no asumir ID numérico. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_ms_formularios<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|nombre|Tipo: nvarchar(180)<br>Longitud/precisión: Longitud<br>180<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Nombre del formulario.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|

<!-- pdf p.206 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|ms_equipos_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_equipos.id;<br>FK_ms_formularios_ms_equip<br>os<br>UQ: No declarada|Descripción: Equipo al que pertenece;<br>deriva Proceso/Categoría/Negocio.<br>Dominio: Identificador existente en<br>ms_equipos.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_tipos_formulario_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_tipos_formulario.id;<br>FK_ms_formularios_cat_tipos_<br>formulario<br>UQ: No declarada|Descripción: Tipo de formulario.<br>Dominio: Identificador existente en<br>cat_tipos_formulario.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_formularios_cat_estad<br>os<br>UQ: No declarada|Descripción: Activo/Inactivo.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|codigo_formulario|Tipo: varchar(80)<br>Longitud/precisión: Longitud<br>80<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Código de negocio opcional<br>del Formulario. No sustituye su ID interno<br>ni determina la identidad de sus Preguntas.<br>Dominio: Opcional; admite NULL.<br>Observaciones: Sin unicidad adicional<br>declarada.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|

<!-- pdf p.207 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.2. config_formularios_sedes

## Aplicación concreta de un Formulario a Negocio/Sede.

Clave primaria: id (PK_config_formularios_sedes). Campos documentados: 11. 

Unicidad e índices declarados: UQ 

UQ_config_formularios_sedes_ms_formularios_id_config_negocios_sedes_id (ms_formularios_id, config_negocios_sedes_id)

<!-- pdf p.208 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_config_formularios_sedes<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de aplicación del<br>formulario.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|ms_formularios_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_formularios.id;<br>FK_config_formularios_sedes_<br>ms_formularios<br>UQ: Compuesta<br>(ms_formularios_id,<br>config_negocios_sedes_id);<br>UQ_config_formularios_sedes<br>_ms_formularios_id_config_ne<br>gocios_sedes_id|Descripción: Formulario.<br>Dominio: Identificador existente en<br>ms_formularios.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|config_negocios_sedes_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: config_negocios_sedes.id;<br>FK_config_formularios_sedes_<br>config_negocios_sedes<br>UQ: Compuesta<br>(ms_formularios_id,<br>config_negocios_sedes_id);<br>UQ_config_formularios_sedes<br>_ms_formularios_id_config_ne<br>gocios_sedes_id|Descripción: Par Negocio-Sede donde<br>aplica.<br>Dominio: Identificador existente en<br>config_negocios_sedes.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_config_formularios_sedes_<br>cat_estados<br>UQ: No declarada|Descripción: Estado vigente de la<br>aplicación.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|

<!-- pdf p.209 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.3. ms_preguntas

Identidad, naturaleza, texto y orden de Preguntas del Formulario. 

Clave primaria: id (PK_ms_preguntas). Campos documentados: 15.

<!-- pdf p.210 -->
Unicidad e índices declarados: UQ UQ_ms_preguntas_ms_formularios_id_orden (ms_formularios_id, orden). UQ_ms_preguntas_codigo_variable: UNIQUE(codigo_variable) WHERE codigo_variable IS NOT NULL; código estable y no reutilizable. Implementación DBA. 

codigo_variable utiliza varchar(80) NULL: es obligatorio para Preguntas que generan Respuesta y conserva NULL para Título/División. El ID interno de la Pregunta se mantiene independiente del código de negocio. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_ms_preguntas<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|ms_formularios_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_formularios.id;<br>FK_ms_preguntas_ms_formul<br>arios<br>UQ: Compuesta<br>(ms_formularios_id, orden);<br>UQ_ms_preguntas_ms_formul<br>arios_id_orden|Descripción: Formulario al que pertenece.<br>Dominio: Identificador existente en<br>ms_formularios.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_tipos_pregunta_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_tipos_pregunta.id;<br>FK_ms_preguntas_cat_tipos_<br>pregunta<br>UQ: No declarada|Descripción: Tipo de pregunta.<br>Dominio: Identificador existente en<br>cat_tipos_pregunta.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|enunciado|Tipo: nvarchar(500)<br>Longitud/precisión: Longitud<br>500<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Texto o título de la pregunta.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|orden|Tipo: int<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Compuesta<br>(ms_formularios_id, orden);<br>UQ_ms_preguntas_ms_formul<br>arios_id_orden|Descripción: Orden de presentación.<br>Dominio: Entero de orden de presentación.<br>Observaciones: La unicidad de su<br>combinación se detalla en la tabla; no se<br>inventa un valor inicial.|

<!-- pdf p.211 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|es_obligatoria|Tipo: bit<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Indica obligatoriedad.<br>Dominio: 0 o 1.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_preguntas_cat_estado<br>s<br>UQ: No declarada|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|codigo_variable|Tipo: varchar(80)<br>Longitud/precisión: Longitud<br>80<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: UQ* global cuando no es<br>NULL;<br>UQ_ms_preguntas_codigo_va<br>riable; no reutilizable|Descripción: Código de variable<br>proporcionado por negocio, independiente<br>del ID interno.Dominio: Obligatorio para<br>Preguntas que generan Respuesta; NULL<br>para Título/División. Código estable y no<br>reutilizable.Observaciones: Unicidad global<br>funcional cuando tiene valor y no<br>reutilización. La regla<br>UQ_ms_preguntas_codigo_variable es<br>condicional cuando el código no es NULL;<br>su implementación física corresponde a<br>Desarrollo y DBA. No se duplica<br>automáticamente el índice de búsqueda<br>anterior.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|

<!-- pdf p.212 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.4. config_preguntas_numericas

Parámetros numéricos generales de una Pregunta. 

Esta configuración corresponde únicamente a Preguntas numéricas. Unidad general es obligatoria. Valor y Especificación se informan en pares mínimo/máximo con mínimo no mayor que máximo; el Valor permanece general. 

Clave primaria: ms_preguntas_id (PK_config_preguntas_numericas). Campos documentados: 15. 

Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada.

<!-- pdf p.213 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|ms_preguntas_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_config_preguntas_numeric<br>as<br>FK: ms_preguntas.id;<br>FK_config_preguntas_numeric<br>as_ms_preguntas<br>UQ: No declarada|Descripción: Pregunta numérica<br>configurada.<br>Dominio: Identificador existente en<br>ms_preguntas.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|cat_unidades_medida_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_unidades_medida.id;<br>FK_config_preguntas_numeric<br>as_cat_unidades_medida<br>UQ: No declarada|Descripción: Unidad de medida general<br>obligatoria para pregunta numérica.<br>Dominio: Identificador existente en<br>cat_unidades_medida.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|decimales|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Configuración de precisión de<br>la variable numérica.<br>Dominio: Entero no negativo.<br>Observaciones: La configuración no<br>autoriza capturar más de dos decimales.<br>No se añade un CHECK físico no<br>declarado.|
|valor_minimo|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Rango de valor mínimo<br>general/bloqueante.<br>Dominio: Valor decimal representable con<br>precisión 18 y escala 6.<br>Observaciones: Rango de Valor general; el<br>par mínimo/máximo debe estar completo y<br>ordenado.|
|valor_maximo|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Rango de valor máximo<br>general/bloqueante.<br>Dominio: Valor decimal representable con<br>precisión 18 y escala 6.<br>Observaciones: Rango de Valor general; el<br>par mínimo/máximo debe estar completo y<br>ordenado.|
|especificacion_minima|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Rango de especificación<br>mínimo general.<br>Dominio: Valor decimal representable con<br>precisión 18 y escala 6.<br>Observaciones: Par de Especificación<br>completo y ordenado; puede ser particular<br>por Sede cuando aplica.|
|especificacion_maxima|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Rango de especificación<br>máximo general.<br>Dominio: Valor decimal representable con<br>precisión 18 y escala 6.<br>Observaciones: Par de Especificación<br>completo y ordenado; puede ser particular<br>por Sede cuando aplica.|

<!-- pdf p.214 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|mensaje_fuera_rango|Tipo: nvarchar(500)<br>Longitud/precisión: Longitud<br>500<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Mensaje funcional mostrado<br>cuando corresponda.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|

<!-- pdf p.215 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.|
||REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.5. config_preguntas_sedes

Particularidades de una Pregunta en una aplicación Formulario/Sede. 

La Pregunta debe pertenecer al Formulario de la aplicación indicada. Unidad y Especificación particular se utilizan para Preguntas numéricas; no se configura Rango de Valor por Sede. Ocultar conserva la definición y excluye su obligatoriedad durante captura en esa Sede. 

Clave primaria: id (PK_config_preguntas_sedes). Campos documentados: 14. 

## Unicidad e índices declarados: UQ

UQ_config_preguntas_sedes_ms_preguntas_id_config_formularios_sedes_id (ms_preguntas_id, config_formularios_sedes_id) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_config_preguntas_sedes<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de excepción por<br>sede.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|ms_preguntas_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_preguntas.id;<br>FK_config_preguntas_sedes_<br>ms_preguntas<br>UQ: Compuesta<br>(ms_preguntas_id,<br>config_formularios_sedes_id);<br>UQ_config_preguntas_sedes_<br>ms_preguntas_id_config_form<br>ularios_sedes_id|Descripción: Pregunta configurada.<br>Dominio: Identificador existente en<br>ms_preguntas.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|

<!-- pdf p.216 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|config_formularios_sedes_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK:<br>config_formularios_sedes.id;<br>FK_config_preguntas_sedes_c<br>onfig_formularios_sedes<br>UQ: Compuesta<br>(ms_preguntas_id,<br>config_formularios_sedes_id);<br>UQ_config_preguntas_sedes_<br>ms_preguntas_id_config_form<br>ularios_sedes_id|Descripción: Aplicación del formulario a la<br>sede.<br>Dominio: Identificador existente en<br>config_formularios_sedes.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|ind_ocultar_en_sede|Tipo: bit<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Oculta la pregunta<br>únicamente en esa sede.<br>Dominio: 0 o 1.<br>Observaciones: Ocultar conserva<br>parámetros; la Pregunta no participa en<br>obligatoriedad de captura en esa Sede.|
|cat_unidades_medida_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: cat_unidades_medida.id;<br>FK_config_preguntas_sedes_c<br>at_unidades_medida<br>UQ: No declarada|Descripción: Override de unidad de<br>medida.<br>Dominio: Identificador existente en<br>cat_unidades_medida.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|especificacion_minima|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Override de especificación<br>mínima.<br>Dominio: Valor decimal representable con<br>precisión 18 y escala 6.<br>Observaciones: Par de Especificación<br>completo y ordenado; puede ser particular<br>por Sede cuando aplica.|
|especificacion_maxima|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Override de especificación<br>máxima.<br>Dominio: Valor decimal representable con<br>precisión 18 y escala 6.<br>Observaciones: Par de Especificación<br>completo y ordenado; puede ser particular<br>por Sede cuando aplica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|

<!-- pdf p.217 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.6. config_preguntas_opciones

Alternativas de respuesta de una Pregunta.

<!-- pdf p.218 -->
Las alternativas corresponden a Preguntas de Opción múltiple. Orden y valor son únicos dentro de la misma Pregunta. La Respuesta selecciona una alternativa perteneciente a esa Pregunta. 

Clave primaria: id (PK_config_preguntas_opciones). Campos documentados: 12. 

## Unicidad e índices declarados: UQ

UQ_config_preguntas_opciones_ms_preguntas_id_orden (ms_preguntas_id, orden). UQ UQ_config_preguntas_opciones_ms_preguntas_id_valor (ms_preguntas_id, valor) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK:<br>PK_config_preguntas_opcione<br>s<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de opción.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|ms_preguntas_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_preguntas.id;<br>FK_config_preguntas_opcione<br>s_ms_preguntas<br>UQ: Compuesta<br>(ms_preguntas_id, orden);<br>UQ_config_preguntas_opcione<br>s_ms_preguntas_id_orden /<br>Compuesta (ms_preguntas_id,<br>valor);<br>UQ_config_preguntas_opcione<br>s_ms_preguntas_id_valor|Descripción: Pregunta de opción múltiple.<br>Dominio: Identificador existente en<br>ms_preguntas.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|valor|Tipo: nvarchar(250)<br>Longitud/precisión: Longitud<br>250<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Compuesta<br>(ms_preguntas_id, valor);<br>UQ_config_preguntas_opcione<br>s_ms_preguntas_id_valor|Descripción: Texto de la opción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|orden|Tipo: int<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Compuesta<br>(ms_preguntas_id, orden);<br>UQ_config_preguntas_opcione<br>s_ms_preguntas_id_orden|Descripción: Orden de presentación.<br>Dominio: Entero de orden de presentación.<br>Observaciones: La unicidad de su<br>combinación se detalla en la tabla; no se<br>inventa un valor inicial.|

<!-- pdf p.219 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_config_preguntas_opcione<br>s_cat_estados<br>UQ: No declarada|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Referencia lógica a<br>Seguridad.ms_usuario.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.220 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
