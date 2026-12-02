---
titulo: "APU-BC03 — Registro Resultados — Modelo de datos"
tipo: modelo-datos
bc: APU-BC03
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 180-225
---
# APU-BC03 — Registro Resultados — Modelo de datos

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.3. APU-BC03 — Registro Resultados

Tablas representadas: h_inspecciones, h_respuestas. 

Figura 6.3. Modelo de datos de APU-BC03 — Registro Resultados.
![Diagrama/mockup — pág. 180](../../assets/p180.png)


<!-- pdf p.181 -->
Relaciones físicas internas mostradas: 1. Las dependencias con otros contextos se describen en 6.3.

## Parte B — Diccionario de datos (6.2)

## 6.2.3. APU-BC03 — Registro Resultados

## 6.2.3.1. h_inspecciones

Registro operacional por aplicación Formulario/Sede y Fecha/Hora. 

La creación ocurre solo después de Guardado válido. Navegar entre Fecha/Hora no crea filas. La fecha técnica de creación o modificación no sustituye fecha_hora_inspeccion. 

Clave primaria: id (PK_h_inspecciones). Campos documentados: 12. 

Unicidad e índices declarados: UQ 

UQ_h_inspecciones_config_formularios_sedes_id_fecha_hora_inspeccion (config_formularios_sedes_id, fecha_hora_inspeccion) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_h_inspecciones<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de inspección.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|

<!-- pdf p.221 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|config_formularios_sedes_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK:<br>config_formularios_sedes.id;<br>FK_h_inspecciones_config_for<br>mularios_sedes<br>UQ: Compuesta<br>(config_formularios_sedes_id,<br>fecha_hora_inspeccion);<br>UQ_h_inspecciones_config_fo<br>rmularios_sedes_id_fecha_hor<br>a_inspeccion|Descripción: Formulario y sede aplicables.<br>Dominio: Identificador existente en<br>config_formularios_sedes.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|fecha_hora_inspeccion|Tipo: datetime2<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: Compuesta<br>(config_formularios_sedes_id,<br>fecha_hora_inspeccion);<br>UQ_h_inspecciones_config_fo<br>rmularios_sedes_id_fecha_hor<br>a_inspeccion|Descripción: Fecha/hora operativa de la<br>inspección.<br>Dominio: Fecha u hora representable por el<br>tipo declarado.<br>Observaciones: Fecha/Hora operativa;<br>admite minutos reales y no se reemplaza<br>por fecha técnica. No registrar ni editar<br>fecha futura.|
|usuario_registro_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Usuario que registró la<br>inspección.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion_servidor|Tipo: datetime2<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Momento de persistencia en<br>servidor.<br>Dominio: Fecha u hora representable por el<br>tipo declarado.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Usuario que realizó la última<br>modificación.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|

<!-- pdf p.222 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|

## 6.2.3.2. h_respuestas

Valor de una Pregunta dentro de una Inspección.

<!-- pdf p.223 -->
Se conserva una Respuesta por Pregunta e Inspección y solo la columna de valor de su naturaleza. Una Pregunta opcional sin dato no genera fila vacía; Título/División no genera Respuesta. 

Clave primaria: id (PK_h_respuestas). Campos documentados: 13. 

Unicidad e índices declarados: UQ UQ_h_respuestas_h_inspecciones_id_ms_preguntas_id (h_inspecciones_id, ms_preguntas_id). IX 

IX_h_respuestas_ms_preguntas_id_h_inspecciones_id (ms_preguntas_id, h_inspecciones_id) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: PK_h_respuestas<br>FK: No declarada<br>UQ: No declarada|Descripción: Identificador de respuesta.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: No se declara IDENTITY ni<br>estrategia física de generación en esta<br>columna.|
|h_inspecciones_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: h_inspecciones.id;<br>FK_h_respuestas_h_inspeccio<br>nes<br>UQ: Compuesta<br>(h_inspecciones_id,<br>ms_preguntas_id);<br>UQ_h_respuestas_h_inspecci<br>ones_id_ms_preguntas_id|Descripción: Inspección.<br>Dominio: Identificador existente en<br>h_inspecciones.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|ms_preguntas_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: ms_preguntas.id;<br>FK_h_respuestas_ms_pregunt<br>as<br>UQ: Compuesta<br>(h_inspecciones_id,<br>ms_preguntas_id);<br>UQ_h_respuestas_h_inspecci<br>ones_id_ms_preguntas_id|Descripción: Pregunta respondida.<br>Dominio: Identificador existente en<br>ms_preguntas.id.<br>Observaciones: No se declaran<br>condiciones adicionales para esta columna.|
|valor_numerico|Tipo: decimal(18,6)<br>Longitud/precisión: Precisión<br>18; escala 6<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Valor para pregunta numérica.<br>Dominio: Valor decimal representable con<br>precisión 18 y escala 6.<br>Observaciones: Solo para Pregunta<br>numérica; captura hasta dos decimales y<br>ambos rangos efectivos bloqueantes. Cero<br>válido si cumple rangos. Se informa solo el<br>valor correspondiente al tipo de Pregunta.<br>Opcional sin dato no genera Respuesta<br>vacía.|

<!-- pdf p.224 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|valor_texto|Tipo: nvarchar(1000)<br>Longitud/precisión: Longitud<br>1000<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Valor para pregunta de texto.<br>Dominio: Texto dentro de la longitud<br>declarada.<br>Observaciones: Solo para Pregunta de<br>Texto; obligatorio vacío o solo con<br>espacios es inválido. Se informa solo el<br>valor correspondiente al tipo de Pregunta.<br>Opcional sin dato no genera Respuesta<br>vacía.|
|config_preguntas_opciones_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK:<br>config_preguntas_opciones.id;<br>FK_h_respuestas_config_preg<br>untas_opciones<br>UQ: No declarada|Descripción: Opción seleccionada.<br>Dominio: Identificador existente en<br>config_preguntas_opciones.id.<br>Observaciones: Se informa solo el valor<br>correspondiente al tipo de Pregunta.<br>Opcional sin dato no genera Respuesta<br>vacía.|
|usuario_actualizo_id|Tipo: bigint<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No declarada|Descripción: Usuario que editó por última<br>vez.<br>Dominio: Identificador lógico de Usuario en<br>Seguridad NOVA.<br>Observaciones: Sin FK física hacia<br>Seguridad NOVA; no crea una cuenta ni<br>concede permisos.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: Sí<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: Sin<br>parámetro declarado<br>Obligatorio: No<br>PK: No<br>FK: No declarada<br>UQ: No declarada|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por igual a creado_por no<br>prueba una aprobación.|

<!-- pdf p.225 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No declarada|Descripción: ID del Usuario autorizador<br>efectivo; si no aplica autorización, copia<br>creado_por.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NOT NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
