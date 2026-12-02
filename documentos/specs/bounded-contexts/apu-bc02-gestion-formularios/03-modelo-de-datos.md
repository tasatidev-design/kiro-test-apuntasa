---
titulo: "APU-BC02 — Gestión Formularios — Modelo de datos"
tipo: modelo-datos
bc: APU-BC02
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 208-240
---
# APU-BC02 — Gestión Formularios — Modelo de datos

> **Fuente normativa:** este diccionario proviene del Documento Funcional V4.2.0, que es la fuente que define los campos. El MER del draw.io es solo informativo. La versión consolidada para DDL, con las correcciones aplicadas, está en [../../modelo-de-datos/00-modelo-fisico-vigente.md](../../modelo-de-datos/00-modelo-fisico-vigente.md).
> Correcciones que aplican a este BC: C-01 (`autorizado_por` es NULL), C-02 (`creado_por` es NOT NULL).

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.2. APU-BC02 — Gestión Formularios

Tablas representadas: ms_formularios, config_formularios_sedes, ms_preguntas, config_preguntas_numericas, config_preguntas_sedes, config_preguntas_opciones. 

|**Entidad**<br>ms_formularios|**Campos propios y de coordinación**<br>id, nombre, ms_equipos_id, cat_tipos_formulario_id, cat_estados_id,<br>codigo_formulario|
|---|---|

<!-- pdf p.209 -->
|**Entidad**|**Campos propios y de coordinación**|
|---|---|
|config_formularios_sedes|id, ms_formularios_id, config_negocios_sedes_id, cat_estados_id|
|ms_preguntas|id, ms_formularios_id, cat_tipos_pregunta_id, enunciado, orden, es_obligatoria,<br>cat_estados_id, codigo_variable|
|config_preguntas_numericas|ms_preguntas_id, cat_unidades_medida_id, decimales, valor_minimo,<br>valor_maximo, especificacion_minima, especificacion_maxima,<br>mensaje_fuera_rango|
|config_preguntas_sedes|id, ms_preguntas_id, config_formularios_sedes_id, ind_ocultar_en_sede,<br>especificacion_minima, especificacion_maxima|
|config_preguntas_opciones|id, ms_preguntas_id, valor, orden, cat_estados_id|

Cada entidad incluye además fecha_creacion, fecha_actualizacion, fecha_autorizo, creado_por, actualizado_por y autorizado_por con los dominios definidos en su entrada del diccionario. Las PK identifican la entidad y las FK conservan las relaciones enumeradas en 6.3. 

## Figura 6.2. Modelo de datos de APU-BC02 — Gestión Formularios.

Relaciones físicas internas mostradas: 6. Las dependencias con otros contextos se describen en 6.3.

## Parte B — Diccionario de datos (6.2)

## 6.2.2. APU-BC02 — Gestión Formularios

## 6.2.2.1. ms_formularios

Definición de Formulario asociada a Equipo y Tipo. 

Clave primaria: id (PK_ms_formularios). Campos documentados: 12. 

Unicidad e índices declarados: IX 

IX_ms_formularios_ms_equipos_id_cat_tipos_formulario_id_nombre_cat_estados_id (ms_equipos_id, cat_tipos_formulario_id, nombre, cat_estados_id). UQ_ms_formularios_ms_equipos_id_cat_tipos_formulario_id_nombre: unicidad de (ms_equipos_id, cat_tipos_formulario_id, nombre) únicamente para estado ACTIVO; resolver por catálogo, no asumir ID numérico. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_ms_formularios<br>FK: No<br>UQ: No|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|nombre|Tipo: nvarchar(180)<br>Longitud/precisión: Longitud<br>180<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Nombre del formulario.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|ms_equipos_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: ms_equipos.id;<br>FK_ms_formularios_ms_equip<br>os<br>UQ: No|Descripción: Equipo al que pertenece;<br>deriva Proceso/Categoría/Negocio.<br>Dominio: Identificador existente en<br>ms_equipos.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_tipos_formulario_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_tipos_formulario.id;<br>FK_ms_formularios_cat_tipos_<br>formulario<br>UQ: No|Descripción: Tipo de formulario.<br>Dominio: Identificador existente en<br>cat_tipos_formulario.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.229 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_formularios_cat_estad<br>os<br>UQ: No|Descripción: Activo/Inactivo.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|codigo_formulario|Tipo: varchar(80)<br>Longitud/precisión: Longitud<br>80<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Referencia externa opcional, inicialmente<br>NULL, completada posteriormente por SQL<br>autorizado. No se muestra ni edita en las<br>interfaces. No sustituye el ID interno y no<br>impone una nueva regla de unicidad ni<br>habilita importación de Resultados legados.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|

<!-- pdf p.230 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.2. config_formularios_sedes

Aplicación concreta de un Formulario a Negocio/Sede. 

Clave primaria: id (PK_config_formularios_sedes). Campos documentados: 10. 

## Unicidad e índices declarados: UQ

UQ_config_formularios_sedes_ms_formularios_id_config_negocios_sedes_id (ms_formularios_id, config_negocios_sedes_id) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_config_formularios_sedes<br>FK: No<br>UQ: No|Descripción: Identificador de aplicación del<br>formulario.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|ms_formularios_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: ms_formularios.id;<br>FK_config_formularios_sedes_<br>ms_formularios<br>UQ: Compuesta<br>(ms_formularios_id,<br>config_negocios_sedes_id);<br>UQ_config_formularios_sedes<br>_ms_formularios_id_config_ne<br>gocios_sedes_id|Descripción: Formulario.<br>Dominio: Identificador existente en<br>ms_formularios.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|config_negocios_sedes_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: config_negocios_sedes.id;<br>FK_config_formularios_sedes_<br>config_negocios_sedes<br>UQ: Compuesta<br>(ms_formularios_id,<br>config_negocios_sedes_id);<br>UQ_config_formularios_sedes<br>_ms_formularios_id_config_ne<br>gocios_sedes_id|Descripción: Par Negocio-Sede donde<br>aplica.<br>Dominio: Identificador existente en<br>config_negocios_sedes.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.231 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_config_formularios_sedes_<br>cat_estados<br>UQ: No|Descripción: Estado vigente de la<br>aplicación.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

<!-- pdf p.232 -->
## 6.2.2.3. ms_preguntas

Identidad, naturaleza, texto y orden de Preguntas del Formulario. 

Clave primaria: id (PK_ms_preguntas). Campos documentados: 14. 

Unicidad e índices declarados: UQ global de codigo_variable cuando no es NULL; código estable y no reutilizable; se admiten múltiples NULL. Desarrollo y DBA implementan esa restricción global. 

codigo_variable utiliza varchar(80) NULL y es opcional para Preguntas que generan Respuesta. Título/División conserva NULL. El ID interno es obligatorio y lo genera NOVA como identidad propia. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_ms_preguntas<br>FK: No<br>UQ: No|Descripción: Identificador interno<br>inmutable.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|ms_formularios_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: ms_formularios.id;<br>FK_ms_preguntas_ms_formul<br>arios<br>UQ: Compuesta<br>(ms_formularios_id, orden);<br>UQ_ms_preguntas_ms_formul<br>arios_id_orden|Descripción: Formulario al que pertenece.<br>Dominio: Identificador existente en<br>ms_formularios.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_tipos_pregunta_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_tipos_pregunta.id;<br>FK_ms_preguntas_cat_tipos_<br>pregunta<br>UQ: No|Descripción: Tipo de pregunta.<br>Dominio: Identificador existente en<br>cat_tipos_pregunta.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|enunciado|Tipo: nvarchar(500)<br>Longitud/precisión: Longitud<br>500<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Texto o título de la pregunta.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|orden|Tipo: int<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Compuesta<br>(ms_formularios_id, orden);<br>UQ_ms_preguntas_ms_formul<br>arios_id_orden|Descripción: Orden de presentación.<br>Dominio: Entero de orden de presentación.<br>Observaciones: La unicidad de su<br>combinación se detalla en la tabla; no se<br>inventa un valor inicial.|

<!-- pdf p.233 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|es_obligatoria|Tipo: bit<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Indica obligatoriedad.<br>Dominio: 0 o 1.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_ms_preguntas_cat_estado<br>s<br>UQ: No|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|
|codigo_variable|Tipo: varchar(80)<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: Individual global<br>cuando no es NULL|Referencia externa opcional<br>varchar(80), NULL inicialmente y para<br>Título/División; globalmente única<br>cuando se informa, estable y no<br>reutilizable. Se completa por SQL<br>autorizado identificando la Pregunta<br>por su ID interno. No aparece en<br>interfaces ni vincula o importa<br>Resultados legados. Copiar la<br>Pregunta deja el nuevo código vacío.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|<br>Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.234 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.4. config_preguntas_numericas

Parámetros numéricos generales de una Pregunta. 

Esta configuración corresponde únicamente a Preguntas numéricas. Unidad general es obligatoria. Valor y Especificación se informan en pares mínimo/máximo con mínimo no mayor que máximo; el Valor permanece general. 

Clave primaria: ms_preguntas_id (PK_config_preguntas_numericas). Campos documentados: 14. 

Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada. 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|ms_preguntas_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_config_preguntas_numeric<br>as<br>FK: ms_preguntas.id;<br>FK_config_preguntas_numeric<br>as_ms_preguntas<br>UQ: No|Descripción: Pregunta numérica<br>configurada.<br>Dominio: Identificador existente en<br>ms_preguntas.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|cat_unidades_medida_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_unidades_medida.id;<br>FK_config_preguntas_numeric<br>as_cat_unidades_medida<br>UQ: No|Unidad general obligatoria de la Pregunta<br>numérica, común a todas las Sedes. Puede<br>modificarse con auditoría antes de<br>cualquier Respuesta de la Pregunta;<br>después de la primera queda inmutable.<br>No existen conversiones implícitas ni<br>particularidades por Sede.|

<!-- pdf p.235 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|decimales|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Máximo de decimales de<br>captura de la Pregunta.<br>Dominio: 0, 1 o 2. Cero corresponde a<br>Entero; 1 o 2 a Decimal.<br>Observaciones: CHECK decimales IN<br>(0,1,2); rechazar precisión mayor, sin<br>redondeo silencioso. La presentación<br>gráfica no cambia este valor.|
|valor_minimo|Tipo: decimal(18,6)<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Límite general inclusivo de Valor,<br>obligatorio para Preguntas numéricas.<br>mínimo ≤ máximo. Se aplica a nuevas<br>Respuestas; las existentes conservan el<br>límite aplicado en su primer registro.|
|valor_maximo|Tipo: decimal(18,6)<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Límite general inclusivo de Valor,<br>obligatorio para Preguntas numéricas.<br>mínimo ≤ máximo. Se aplica a nuevas<br>Respuestas; las existentes conservan el<br>límite aplicado en su primer registro.|
|especificacion_minima|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Límite general opcional de Especificación:<br>se informan ambos extremos o ninguno;<br>mínimo ≤ máximo, contenido en Valor. Una<br>particularidad completa de Sede sustituye<br>este par. Incumplirlo advierte sin bloquear<br>por sí solo. Cambiarlo no altera límites<br>aplicados de Respuestas existentes.|
|especificacion_maxima|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Límite general opcional de Especificación:<br>se informan ambos extremos o ninguno;<br>mínimo ≤ máximo, contenido en Valor. Una<br>particularidad completa de Sede sustituye<br>este par. Incumplirlo advierte sin bloquear<br>por sí solo. Cambiarlo no altera límites<br>aplicados de Respuestas existentes.|
|mensaje_fuera_rango|Tipo: nvarchar(500)<br>Longitud/precisión: Longitud<br>500<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Texto opcional que<br>complementa los mensajes estándar al<br>incumplir Rango de Valor o<br>Especificación efectiva.<br>Dominio: Texto de hasta 500<br>caracteres; NULL, vacío o solo<br>espacios equivale a ausencia de<br>complemento.<br>Observaciones: El estándar siempre<br>muestra el rango incumplido y sus<br>límites efectivos. El complemento<br>aparece debajo; no sustituye límites ni<br>habilita Guardar. Si se incumplen<br>ambos rangos se muestran ambos<br>estándares y el complemento una sola<br>vez por Pregunta.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|<br>Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|

<!-- pdf p.236 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.5. config_preguntas_sedes

Particularidades de una Pregunta en una aplicación Formulario/Sede. 

La Pregunta pertenece al Formulario aplicado. La Especificación particular solo se utiliza en Preguntas numéricas; Valor y Unidad son generales. Ocultar conserva definición e histórico y excluye la obligatoriedad futura en esa Sede. 

Clave primaria: id (PK_config_preguntas_sedes). Campos documentados: 12. 

Unicidad e índices declarados: UQ 

UQ_config_preguntas_sedes_ms_preguntas_id_config_formularios_sedes_id (ms_preguntas_id, config_formularios_sedes_id)

<!-- pdf p.237 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_config_preguntas_sedes<br>FK: No<br>UQ: No|Descripción: Identificador de excepción por<br>sede.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|ms_preguntas_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: ms_preguntas.id;<br>FK_config_preguntas_sedes_<br>ms_preguntas<br>UQ: Compuesta<br>(ms_preguntas_id,<br>config_formularios_sedes_id);<br>UQ_config_preguntas_sedes_<br>ms_preguntas_id_config_form<br>ularios_sedes_id|Descripción: Pregunta configurada.<br>Dominio: Identificador existente en<br>ms_preguntas.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|config_formularios_sedes_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK:<br>config_formularios_sedes.id;<br>FK_config_preguntas_sedes_c<br>onfig_formularios_sedes<br>UQ: Compuesta<br>(ms_preguntas_id,<br>config_formularios_sedes_id);<br>UQ_config_preguntas_sedes_<br>ms_preguntas_id_config_form<br>ularios_sedes_id|Descripción: Aplicación del formulario a la<br>sede.<br>Dominio: Identificador existente en<br>config_formularios_sedes.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|ind_ocultar_en_sede|Tipo: bit<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Oculta la pregunta<br>únicamente en esa sede.<br>Dominio: 0 o 1.<br>Observaciones: Ocultar conserva<br>parámetros; la Pregunta no participa en<br>obligatoriedad de captura en esa Sede.|
|especificacion_minima|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Límite particular opcional de Especificación<br>para esta Sede: ambos extremos o<br>ninguno; par inclusivo contenido en Valor<br>general y expresado en la Unidad general<br>de la Pregunta. Si no existe, se aplica el<br>par general. No modifica límites aplicados<br>de Respuestas existentes.|
|especificacion_maxima|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Límite particular opcional de Especificación<br>para esta Sede: ambos extremos o<br>ninguno; par inclusivo contenido en Valor<br>general y expresado en la Unidad general<br>de la Pregunta. Si no existe, se aplica el<br>par general. No modifica límites aplicados<br>de Respuestas existentes.|

<!-- pdf p.238 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.2.6. config_preguntas_opciones

Alternativas de respuesta de una Pregunta. 

Las alternativas corresponden a Preguntas de Opción múltiple. Orden y valor son únicos dentro de la misma Pregunta. La Respuesta selecciona una alternativa perteneciente a esa Pregunta. 

Clave primaria: id (PK_config_preguntas_opciones). Campos documentados: 11.

<!-- pdf p.239 -->
## Unicidad e índices declarados: UQ

UQ_config_preguntas_opciones_ms_preguntas_id_orden (ms_preguntas_id, orden). UQ UQ_config_preguntas_opciones_ms_preguntas_id_valor (ms_preguntas_id, valor) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_config_preguntas_opcione<br>s<br>FK: No<br>UQ: No|Descripción: Identificador de opción.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|ms_preguntas_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: ms_preguntas.id;<br>FK_config_preguntas_opcione<br>s_ms_preguntas<br>UQ: Compuesta<br>(ms_preguntas_id, orden);<br>UQ_config_preguntas_opcione<br>s_ms_preguntas_id_orden /<br>Compuesta (ms_preguntas_id,<br>valor);<br>UQ_config_preguntas_opcione<br>s_ms_preguntas_id_valor|Descripción: Pregunta de opción múltiple.<br>Dominio: Identificador existente en<br>ms_preguntas.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|valor|Tipo: nvarchar(250)<br>Longitud/precisión: Longitud<br>250<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Compuesta<br>(ms_preguntas_id, valor);<br>UQ_config_preguntas_opcione<br>s_ms_preguntas_id_valor|Descripción: Texto de la opción.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|orden|Tipo: int<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Compuesta<br>(ms_preguntas_id, orden);<br>UQ_config_preguntas_opcione<br>s_ms_preguntas_id_orden|Descripción: Orden de presentación.<br>Dominio: Entero de orden de presentación.<br>Observaciones: La unicidad de su<br>combinación se detalla en la tabla; no se<br>inventa un valor inicial.|
|cat_estados_id|Tipo: smallint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: cat_estados.id;<br>FK_config_preguntas_opcione<br>s_cat_estados<br>UQ: No|Descripción: Estado funcional<br>ACTIVO/INACTIVO.<br>Dominio: Identificador existente en<br>cat_estados.id.<br>Observaciones: ACTIVO/INACTIVO<br>cuando aplique; preservar interpretación<br>histórica.|

<!-- pdf p.240 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
