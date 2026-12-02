---
titulo: "APU-BC06 — Sincronización Offline — Modelo de datos"
tipo: modelo-datos
bc: APU-BC06
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 211-259
---
# APU-BC06 — Sincronización Offline — Modelo de datos

> **Fuente normativa:** este diccionario proviene del Documento Funcional V4.2.0, que es la fuente que define los campos. El MER del draw.io es solo informativo. La versión consolidada para DDL, con las correcciones aplicadas, está en [../../modelo-de-datos/00-modelo-fisico-vigente.md](../../modelo-de-datos/00-modelo-fisico-vigente.md).
> Correcciones que aplican a este BC: C-01 (`autorizado_por` es NULL), C-02 (`creado_por` es NOT NULL), C-04 (`motivo_rechazo` obligatorio cuando `resultado = 'RECHAZADA'`).

## Parte A — Diagrama Entidad-Relación (6.1)

## 6.1.6. APU-BC06 — Sincronización Offline

Tablas representadas: h_acciones_sincronizacion. 

|**Entidad**|**Campos propios y de coordinación**|
|---|---|
|h_acciones_sincronizacion|accion_id, usuario_id, tipo_accion, fecha_dispositivo,<br>fecha_recepcion_servidor, resultado, motivo_rechazo, h_inspecciones_id, id,<br>dispositivo_id, secuencia_dispositivo, version_base,<br>fecha_modificacion_ajustada, accion_origen_id, contenido_accion,<br>version_aplicada|

Cada entidad incluye además fecha_creacion, fecha_actualizacion, fecha_autorizo, creado_por, actualizado_por y autorizado_por con los dominios definidos en su entrada del diccionario. Las PK identifican la entidad y las FK conservan las relaciones enumeradas en 6.3. 

Figura 6.6. Modelo de datos de APU-BC06 — Sincronización Offline. 

Relaciones físicas internas mostradas: 0. Las dependencias con otros contextos se describen en 6.3.

<!-- pdf p.212 -->

## Parte B — Diccionario de datos (6.2)

## 6.2.6. APU-BC06 — Sincronización Offline

## 6.2.6.1. h_acciones_sincronizacion

Identificación, recepción y resultado de una acción originada offline. 

Clave primaria: id (PK_h_acciones_sincronizacion). Campos documentados: 22. 

Unicidad e índices declarados: UQ UQ_h_acciones_sincronizacion_accion_id (accion_id). IX IX_h_acciones_sincronizacion_usuario_id_fecha_recepcion_servidor (usuario_id, fecha_recepcion_servidor) 

|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|accion_id|Tipo: uniqueidentifier<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: Individual;<br>UQ_h_acciones_sincronizacio<br>n_accion_id|Descripción: Identificador generado en<br>cliente para idempotencia.<br>Dominio: Identificador de acción único.<br>Observaciones: Se reutiliza en todos los<br>reintentos de la misma acción lógica para<br>idempotencia.|

<!-- pdf p.256 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|usuario_id|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: REF lógica a Seguridad<br>NOVA; sin FK física<br>UQ: No|Descripción: Identificador de Usuario<br>de Seguridad NOVA para el hecho<br>funcional indicado.<br>Dominio: ID externo opaco<br>varchar(100); comparación exacta y<br>estable.<br>Observaciones: REF lógica sin FK<br>física externa; no concede permisos ni<br>crea identidad local.|
|tipo_accion|Tipo: varchar(50)<br>Longitud/precisión: Longitud<br>50<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Operación lógica<br>solicitada.<br>Dominio: CREAR_INSPECCION,<br>MODIFICAR_INSPECCION,<br>RETIRAR_RESPUESTA o<br>DESCARTAR_CAPTURA.<br>Observaciones: CHECK de lista<br>cerrada; contenido_accion conserva la<br>imagen y la disposición solicitada.|
|fecha_dispositivo|Tipo: datetime2<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|<br>Descripción: Lectura del reloj civil del<br>dispositivo al originar la acción.<br>Dominio: Marca técnica de origen.<br>Observaciones: No concede prioridad.<br>fecha_modificacion_ajustada es el<br>instante confiable calculado con ancla<br>de servidor y tiempo monótono.|
|fecha_recepcion_servidor|Tipo: datetime2<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|<br>Descripción: Instante UTC de primera<br>recepción de la acción.<br>Dominio: Fecha/hora del servidor.<br>Observaciones: Distingue recepción de<br>persistencia confirmada en<br>fecha_creacion; no concede prioridad<br>ni cambia en un reintento.|
|resultado|Tipo: varchar(30)<br>Longitud/precisión: Longitud<br>30<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Resultado original<br>confirmado del procesamiento.<br>Dominio: APLICADA o RECHAZADA.<br>Observaciones: DUPLICADA es una<br>respuesta de reintento de la misma<br>accion_id; devuelve el resultado<br>original sin actualizar esta fila ni volver<br>a ejecutar la acción.|
|motivo_rechazo|Tipo: nvarchar(500)<br>Longitud/precisión: Longitud<br>500<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|<br>Descripción: Causa visible del rechazo.<br>Dominio: Obligatorio si<br>resultado=RECHAZADA y NULL si<br>APLICADA.<br>Observaciones: Identifica validación de<br>datos, autorización, alcance,<br>Formulario inactivo, tiempo no<br>verificable o conflicto temporal; texto<br>máximo 500.|

<!-- pdf p.257 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|h_inspecciones_id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: h_inspecciones.id;<br>FK_h_acciones_sincronizacion<br>_h_inspecciones<br>UQ: No|Descripción: Inspección<br>resultante/relacionada cuando<br>corresponda.<br>Dominio: Identificador existente en<br>h_inspecciones.id.<br>Observaciones: Se aplica el dominio, la<br>nulabilidad y las restricciones indicadas<br>para el campo y la entidad.|
|id|Tipo: bigint<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK:<br>PK_h_acciones_sincronizacio<br>n<br>FK: No<br>UQ: No|Descripción: Identificador interno.<br>Dominio: Identificador único de la fila; no<br>admite NULL.<br>Observaciones: Identificador asignado en<br>servidor de forma atómica, único e<br>inmutable; no se reutiliza.|
|dispositivo_id|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Identificador estable de<br>instalación; no sustituye al Usuario.<br>Dominio: Valor informado y válido.<br>Observaciones: Se conserva en la<br>transacción del procesamiento; no crea<br>un catálogo adicional.|
|secuencia_dispositivo|Tipo: bigint<br>Longitud/precisión: No<br>aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Secuencia positiva y<br>creciente por dispositivo; se conserva<br>en reintentos.<br>Dominio: Valor informado y válido.<br>Observaciones: Se conserva en la<br>transacción del procesamiento; no crea<br>un catálogo adicional.|
|version_base|Tipo: bigint<br>Longitud/precisión: No<br>aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Versión de la Inspección<br>utilizada al editar. En una confirmación<br>de revisión temporal es la versión<br>mostrada al Usuario y debe seguir<br>vigente al aplicar; si cambió, se<br>rechaza y se repite la comparación.<br>Dominio: bigint; cero cuando no existía<br>Inspección. No concede prioridad por<br>orden de recepción.|
|fecha_modificacion_ajustada|Tipo: datetime2<br>Longitud/precisión: No<br>aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|<br>Descripción: Instante UTC confiable<br>por ancla de servidor y tiempo<br>monótono; NULL si no se puede<br>acreditar y la acción se rechaza.<br>Dominio: NULL únicamente en la<br>condición descrita.<br>Observaciones: Se conserva en la<br>transacción del procesamiento; no crea<br>un catálogo adicional.|

<!-- pdf p.258 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|accion_origen_id|Tipo: uniqueidentifier<br>Longitud/precisión: No<br>aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Identificador de la captura<br>original corregida, revisada<br>temporalmente o descartada. La nueva<br>confirmación utiliza otro accion_id y<br>conserva esta relación. Dominio:<br>uniqueidentifier NULL si no existe<br>acción de origen; referencia lógica, sin<br>FK física. No modifica ni reutiliza la<br>identidad del origen.|
|contenido_accion|Tipo: nvarchar(max)<br>Longitud/precisión: Máximo<br>del tipo<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|<br>Descripción: Imagen de captura y<br>retiros, contexto, referencia de ancla,<br>versión, motivo de disposición y datos<br>necesarios para revalidar; conservar<br>también en rechazo.<br>Dominio: Valor informado y válido.<br>Observaciones: Se conserva en la<br>transacción del procesamiento; no crea<br>un catálogo adicional.|
|version_aplicada|Tipo: bigint<br>Longitud/precisión: No<br>aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|<br>Descripción: Versión de Inspección<br>confirmada si aplica a Resultados;<br>NULL en rechazo o disposición sin<br>cambio de mediciones.<br>Dominio: NULL únicamente en la<br>condición descrita.<br>Observaciones: Se conserva en la<br>transacción del procesamiento; no crea<br>un catálogo adicional.|
|fecha_creacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: Sí<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de creación del<br>registro.<br>Dominio: Auditoría estándar; datetime NOT<br>NULL.<br>Observaciones: No sustituye fechas<br>operativas o técnicas con finalidad propia.|
|fecha_actualizacion|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de la última<br>actualización posterior a la creación.<br>Dominio: datetime NULL antes de la<br>primera actualización.<br>Observaciones: Representa la misma<br>operación que actualizado_por.|
|fecha_autorizo|Tipo: datetime<br>Longitud/precisión: No aplica<br>Obligatorio: No<br>PK: No<br>FK: No<br>UQ: No|Descripción: Fecha y hora de autorización<br>efectiva.<br>Dominio: datetime NULL si no hubo<br>autorización efectiva.<br>Observaciones: Registrar solo el evento<br>real; autorizado_por NULL indica ausencia<br>de aprobación.|

<!-- pdf p.259 -->
|**Campo**|**Definición técnica**|**Descripción dominio y observaciones**|
|---|---|---|
|creado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario que creó el<br>registro.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa; sin FK<br>física.|
|actualizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: No<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario de la última<br>actualización posterior a la creación.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL antes de la primera<br>actualización.<br>Observaciones: REF lógica externa;<br>coherente con fecha_actualizacion; sin FK<br>física.|
|autorizado_por|Tipo: varchar(100)<br>Longitud/precisión: Longitud<br>100<br>Obligatorio: Sí<br>PK: No<br>FK: No física<br>REF: Usuario de Seguridad<br>NOVA<br>UQ: No|Descripción: ID del Usuario autorizador<br>efectivo; NULL si no hubo autorización<br>efectiva.<br>Dominio: ID de Seguridad NOVA como<br>varchar(100) NULL; no nombre de<br>persona.<br>Observaciones: REF lógica externa;<br>fecha_autorizo NULL cuando no hubo<br>autorización efectiva; sin FK física.|
