---
titulo: "APU-BC03 — Registro Resultados — Modelo de datos"
tipo: modelo-datos
bc: APU-BC03
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 209-246
---
# APU-BC03 — Registro Resultados — Modelo de datos

> **Fuente normativa:** este diccionario proviene del Documento Funcional V4.2.0, que es la fuente que define los campos. El MER del draw.io es solo informativo. La versión consolidada para DDL, con las correcciones aplicadas, está en [../../modelo-de-datos/00-modelo-fisico-vigente.md](../../modelo-de-datos/00-modelo-fisico-vigente.md).
> Correcciones que aplican a este BC: C-01 (`autorizado_por` es NULL), C-02 (`creado_por` es NOT NULL). Pendiente: P-02 (representación de una Respuesta opcional retirada).

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.3. APU-BC03 — Registro Resultados

Tablas representadas: h_inspecciones, h_respuestas. 

|**Entidad**|**Campos propios y de coordinación**|
|---|---|
|h_inspecciones|id, config_formularios_sedes_id, fecha_hora_inspeccion, usuario_registro_id,<br>version_registro, fecha_ultima_modificacion|
|h_respuestas|id, h_inspecciones_id, ms_preguntas_id, valor_numerico, valor_texto,<br>config_preguntas_opciones_id, valor_minimo_aplicado,<br>valor_maximo_aplicado, especificacion_minima_aplicada,<br>especificacion_maxima_aplicada|

Cada entidad incluye además fecha_creacion, fecha_actualizacion, fecha_autorizo, creado_por, actualizado_por y autorizado_por con los dominios definidos en su entrada del diccionario. Las PK identifican la entidad y las FK conservan las relaciones enumeradas en 6.3. 

## Figura 6.3. Modelo de datos de APU-BC03 — Registro Resultados.

<!-- pdf p.210 -->
Relaciones físicas internas mostradas: 1. Las dependencias con otros contextos se describen en 6.3.

## Parte B — Diccionario de datos (6.2)

## 6.2.3. APU-BC03 — Registro Resultados

## 6.2.3.1. h_inspecciones

Registro operativa por aplicación Formulario/Sede y Fecha/Hora. 

La creación ocurre solo después de Guardado válido. Navegar entre Fecha/Hora no crea filas. La fecha técnica de creación o modificación no sustituye fecha_hora_inspeccion. 

Clave primaria: id (PK_h_inspecciones). Campos documentados: 12.

<!-- pdf p.241 -->
## Unicidad e índices declarados: UQ

UQ_h_inspecciones_config_formularios_sedes_id_fecha_hora_inspeccion (config_formularios_sedes_id, fecha_hora_inspeccion) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_h_inspecciones<br>FK: No<br>UQ: No|Descripción: Identificador de inspección.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|config_formularios_sedes_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK:<br>config_formularios_sedes.id;<br>FK_h_inspecciones_config_for<br>mularios_sedes<br>UQ: Compuesta<br>(config_formularios_sedes_id,<br>fecha_hora_inspeccion);<br>UQ_h_inspecciones_config_fo<br>rmularios_sedes_id_fecha_hor<br>a_inspeccion|Descripción: Formulario y sede aplicables.<br>Dominio: Identificador existente en<br>config_formularios_sedes.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|fecha_hora_inspeccion|Tipo: datetime2<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Compuesta<br>(config_formularios_sedes_id,<br>fecha_hora_inspeccion);<br>UQ_h_inspecciones_config_fo<br>rmularios_sedes_id_fecha_hor<br>a_inspeccion|Descripción: Fecha/Hora local de<br>medición en America/Lima.<br>Dominio: Precisión al minuto; segundos<br>y fracciones en cero.<br>Observaciones: No futura; UQ<br>Formulario/Sede + Fecha/Hora.<br>Navegar no crea la fila y la creación<br>efectiva queda en fecha_creacion.|
|usuario_registro_id|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No|Descripción: Identificador de Usuario<br>de Seguridad NOVA para el hecho<br>funcional indicado.<br>Dominio: ID externo opaco<br>varchar(100); comparación exacta y<br>estable.<br>Observaciones: REF lógica sin FK<br>física externa; no concede permisos ni<br>crea identidad local.|
|version_registro|Tipo: bigint<br>Longitud/precisión: No<br>aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Versión operativa<br>creciente desde 1; incrementa en cada<br>modificación aplicada.<br>Dominio: Valor informado y válido.<br>Observaciones: Se conserva en la<br>transacción del procesamiento; no crea<br>un catálogo adicional.|

<!-- pdf p.242 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_ultima_modificacion|Tipo: datetime2<br>Longitud/precisión: No<br>aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Instante UTC confiable de<br>la última edición aplicada; prioridad<br>funcional de modificación.<br>Dominio: Valor informado y válido.<br>Observaciones: Se conserva en la<br>transacción del procesamiento; no crea<br>un catálogo adicional.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.3.2. h_respuestas

Valor de una Pregunta dentro de una Inspección.

<!-- pdf p.243 -->
Se conserva una Respuesta por Pregunta e Inspección y solo la columna de valor de su naturaleza. Una Pregunta opcional sin dato no genera fila vacía; Título/División no genera Respuesta. 

Clave primaria: id (PK_h_respuestas). Campos documentados: 16. 

Unicidad e índices declarados: UQ UQ_h_respuestas_h_inspecciones_id_ms_preguntas_id (h_inspecciones_id, ms_preguntas_id). IX 

IX_h_respuestas_ms_preguntas_id_h_inspecciones_id (ms_preguntas_id, h_inspecciones_id) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: PK_h_respuestas<br>FK: No<br>UQ: No|Descripción: Identificador de respuesta.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|h_inspecciones_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: h_inspecciones.id;<br>FK_h_respuestas_h_inspeccio<br>nes<br>UQ: Compuesta<br>(h_inspecciones_id,<br>ms_preguntas_id);<br>UQ_h_respuestas_h_inspecci<br>ones_id_ms_preguntas_id|Descripción: Inspección.<br>Dominio: Identificador existente en<br>h_inspecciones.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|ms_preguntas_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: ms_preguntas.id;<br>FK_h_respuestas_ms_pregunt<br>as<br>UQ: Compuesta<br>(h_inspecciones_id,<br>ms_preguntas_id);<br>UQ_h_respuestas_h_inspecci<br>ones_id_ms_preguntas_id|Descripción: Pregunta respondida.<br>Dominio: Identificador existente en<br>ms_preguntas.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|

<!-- pdf p.244 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|valor_numerico|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Valor para pregunta numérica.<br>Dominio: Valor decimal representable con<br>precisión 18 y escala 6.<br>Observaciones: Solo para Pregunta<br>numérica; captura hasta dos decimales;<br>Valor incumplido bloquea y Especificación<br>incumplida advierte sin bloquear por sí<br>sola. Cero es válido si cumple Valor y las<br>demás validaciones. Se informa solo el<br>valor correspondiente al tipo de Pregunta.<br>Opcional nunca respondida no genera fila;<br>el retiro de una Respuesta existente<br>conserva la fila con valor NULL. El retiro<br>explícito de una opcional conserva esta fila<br>y su identidad con valor NULL, los cuatro<br>límites aplicados y auditoría anterior/nuevo;<br>nunca convierte NULL en cero.|
|valor_texto|Tipo: nvarchar(1000)<br>Longitud/precisión: Longitud<br>1000<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Valor para pregunta de texto.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Solo para Pregunta de<br>Texto; obligatorio vacío o solo con<br>espacios es inválido. Se informa solo el<br>valor correspondiente al tipo de Pregunta.<br>Opcional nunca respondida no genera fila;<br>el retiro de una Respuesta existente<br>conserva la fila con valor NULL. El retiro<br>explícito de una opcional conserva esta fila<br>y su identidad con valor NULL, los cuatro<br>límites aplicados y auditoría anterior/nuevo;<br>nunca convierte NULL en cero.|
|config_preguntas_opciones_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK:<br>config_preguntas_opciones.id;<br>FK_h_respuestas_config_preg<br>untas_opciones<br>UQ: No|Descripción: Opción seleccionada.<br>Dominio: Identificador existente en<br>config_preguntas_opciones.id.<br>Observaciones: Se informa solo el valor<br>correspondiente al tipo de Pregunta.<br>Opcional nunca respondida no genera fila;<br>el retiro de una Respuesta existente<br>conserva la fila con valor NULL. El retiro<br>explícito de una opcional conserva esta fila<br>y su identidad con valor NULL, los cuatro<br>límites aplicados y auditoría anterior/nuevo;<br>nunca convierte NULL en cero.|
|valor_minimo_aplicado|Tipo: decimal(18,6)<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Límite efectivo conservado en el primer<br>registro de la Respuesta. No se recalcula al<br>editar configuración, corregir, retirar o<br>recapturar. Valor se informa para nuevas<br>Respuestas numéricas; Especificación es<br>NULL en ambos extremos cuando no<br>existe. No aplica a tipos no numéricos; una<br>configuración original desconocida no se<br>trata como ausencia conocida.|

<!-- pdf p.245 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|valor_maximo_aplicado|Tipo: decimal(18,6)<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Límite efectivo conservado en el primer<br>registro de la Respuesta. No se recalcula al<br>editar configuración, corregir, retirar o<br>recapturar. Valor se informa para nuevas<br>Respuestas numéricas; Especificación es<br>NULL en ambos extremos cuando no<br>existe. No aplica a tipos no numéricos; una<br>configuración original desconocida no se<br>trata como ausencia conocida.|
|especificacion_minima_aplicada|Tipo: decimal(18,6)<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Límite efectivo conservado en el primer<br>registro de la Respuesta. No se recalcula al<br>editar configuración, corregir, retirar o<br>recapturar. Valor se informa para nuevas<br>Respuestas numéricas; Especificación es<br>NULL en ambos extremos cuando no<br>existe. No aplica a tipos no numéricos; una<br>configuración original desconocida no se<br>trata como ausencia conocida.|
|especificacion_maxima_aplicada|Tipo: decimal(18,6)<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Límite efectivo conservado en el primer<br>registro de la Respuesta. No se recalcula al<br>editar configuración, corregir, retirar o<br>recapturar. Valor se informa para nuevas<br>Respuestas numéricas; Especificación es<br>NULL en ambos extremos cuando no<br>existe. No aplica a tipos no numéricos; una<br>configuración original desconocida no se<br>trata como ausencia conocida.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|

<!-- pdf p.246 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
