---
titulo: "MER NOVA APUNTASA V1.34 (draw.io) — transcripción (informativa)"
normativo: false
tipo: modelo-datos
fuente: NOVA_APUNTASA_MER_V1.34.drawio
---
# MER NOVA APUNTASA V1.34 — transcripción del draw.io

Transcripción automática de [NOVA_APUNTASA_MER_V1.34.drawio](NOVA_APUNTASA_MER_V1.34.drawio). Columnas: clave (PK/FK/UK/REF), campo, tipo, nulabilidad.

> **Informativo, no normativo.** El documento funcional define los campos y este MER puede estar desactualizado. Diferencias conocidas con la V4.2.0: faltan `version_registro` y `fecha_ultima_modificacion` en h_inspecciones (y sobra `fecha_creacion_servidor`); faltan 7 campos en h_acciones_sincronizacion; los IDs de usuario figuran como `bigint` (el documento define `varchar(100)`). Para desarrollar, usar [00-modelo-fisico-vigente.md](00-modelo-fisico-vigente.md).


## APU-BC01 — Estructura Operativa


### EXT_maestra_negocios

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
|  | `nombre` | nvarchar(120) | NO |

### config_negocios_sedes

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `cat_negocios_id` | bigint | NO |
| REF | `sede_origen_id` | bigint | NO |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### EXT_maestra_sedes

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
|  | `codigo` | varchar(80) | NO |
|  | `codigo_sap` | varchar(80) | NO |
|  | `nombre` | nvarchar(120) | NO |

### cat_negocios

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| REF | `negocio_origen_id` | bigint | SÍ |
|  | `nombre` | nvarchar(120) | NO |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### cat_unidades_medida

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | smallint | NO |
|  | `nombre` | nvarchar(120) | NO |
| UK | `nomenclatura` | nvarchar(30) | NO |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### cat_tipos_pregunta

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | smallint | NO |
| UK | `codigo` | varchar(30) | NO |
|  | `descripcion` | nvarchar(255) | SÍ |
|  | `nombre` | nvarchar(100) | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### ms_procesos

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `ms_categorias_proceso_id` | bigint | NO |
|  | `nombre` | nvarchar(120) | NO |
|  | `descripcion` | nvarchar(255) | SÍ |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### cat_estados

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | smallint | NO |
| UK | `codigo` | varchar(30) | NO |
|  | `nombre` | varchar(60) | NO |
|  | `descripcion` | varchar(255) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### ms_categorias_proceso

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `cat_negocios_id` | bigint | NO |
|  | `nombre` | nvarchar(120) | NO |
|  | `descripcion` | nvarchar(255) | SÍ |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### ms_equipos

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `ms_procesos_id` | bigint | NO |
|  | `nombre` | nvarchar(120) | NO |
|  | `descripcion` | nvarchar(255) | SÍ |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### cat_tipos_formulario

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | smallint | NO |
| UK | `codigo` | varchar(30) | NO |
|  | `nombre` | nvarchar(100) | NO |
|  | `descripcion` | nvarchar(255) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

## APU-BC02 — Gestión Formularios


### config_formularios_sedes

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `ms_formularios_id` | bigint | NO |
| FK | `config_negocios_sedes_id` | bigint | NO |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### config_preguntas_numericas

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK/FK | `ms_preguntas_id` | bigint | NO |
| FK | `cat_unidades_medida_id` | smallint | NO |
|  | `decimales` | smallint | NO |
|  | `valor_minimo` | decimal(18,6) | NO |
|  | `valor_maximo` | decimal(18,6) | NO |
|  | `especificacion_minima` | decimal(18,6) | SÍ |
|  | `especificacion_maxima` | decimal(18,6) | SÍ |
|  | `mensaje_fuera_rango` | nvarchar(500) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### config_preguntas_sedes

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `ms_preguntas_id` | bigint | NO |
| FK | `config_formularios_sedes_id` | bigint | NO |
|  | `ind_ocultar_en_sede` | bit | NO |
|  | `especificacion_minima` | decimal(18,6) | SÍ |
|  | `especificacion_maxima` | decimal(18,6) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### ms_preguntas

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `ms_formularios_id` | bigint | NO |
| FK | `cat_tipos_pregunta_id` | smallint | NO |
|  | `enunciado` | nvarchar(500) | NO |
|  | `orden` | int | NO |
|  | `es_obligatoria` | bit | NO |
| FK | `cat_estados_id` | smallint | NO |
|  | `codigo_variable` | varchar(80) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### config_preguntas_opciones

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `ms_preguntas_id` | bigint | NO |
|  | `valor` | nvarchar(250) | NO |
|  | `orden` | int | NO |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### ms_formularios

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
|  | `nombre` | nvarchar(180) | NO |
| FK | `ms_equipos_id` | bigint | NO |
| FK | `cat_tipos_formulario_id` | smallint | NO |
| FK | `cat_estados_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `codigo_formulario` | varchar(80) | SÍ |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

## APU-BC03 — Registro Resultados


### h_inspecciones

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `config_formularios_sedes_id` | bigint | NO |
|  | `fecha_hora_inspeccion` | datetime2 | NO |
| REF | `usuario_registro_id` | bigint | NO |
|  | `fecha_creacion_servidor` | datetime2 | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### h_respuestas

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `h_inspecciones_id` | bigint | NO |
| FK | `ms_preguntas_id` | bigint | NO |
|  | `valor_numerico` | decimal(18,6) | SÍ |
|  | `valor_texto` | nvarchar(1000) | SÍ |
| FK | `config_preguntas_opciones_id` | bigint | SÍ |
|  | `valor_minimo_aplicado` | decimal(18,6) | SÍ |
|  | `valor_maximo_aplicado` | decimal(18,6) | SÍ |
|  | `especificacion_minima_aplicada` | decimal(18,6) | SÍ |
|  | `especificacion_maxima_aplicada` | decimal(18,6) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

## APU-BC04 — Alcance Datos


### config_usuarios_alcances

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| REF | `usuario_id` | bigint | NO |
|  | `fecha_inicio` | date | NO |
|  | `fecha_fin` | date | SÍ |
| FK | `config_negocios_sedes_id` | bigint | NO |
| FK | `cat_tipos_formulario_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

## APU-BC05 — Auditoría Funcional


### h_operaciones_auditoria

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| REF | `usuario_actor_id` | bigint | NO |
| FK | `cat_acciones_auditoria_id` | smallint | NO |
|  | `motivo` | nvarchar(500) | SÍ |
|  | `fecha_operacion` | datetime2 | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### h_eventos_auditoria

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `h_operaciones_auditoria_id` | bigint | NO |
| FK | `cat_tipos_objeto_auditoria_id` | smallint | NO |
|  | `objeto_id` | bigint | NO |
|  | `valor_anterior` | nvarchar(2000) | SÍ |
|  | `valor_nuevo` | nvarchar(2000) | SÍ |
|  | `detalle` | nvarchar(2000) | SÍ |
|  | `campo_modificado` | varchar(120) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### cat_acciones_auditoria

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | smallint | NO |
| UK | `codigo` | varchar(50) | NO |
|  | `nombre` | nvarchar(120) | NO |
|  | `descripcion` | nvarchar(255) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

### cat_tipos_objeto_auditoria

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | smallint | NO |
| UK | `codigo` | varchar(50) | NO |
|  | `nombre` | nvarchar(120) | NO |
|  | `descripcion` | nvarchar(255) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

## APU-BC06 — Sincronización Offline


### h_acciones_sincronizacion

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| UK | `accion_id` | uniqueidentifier | NO |
| REF | `usuario_id` | bigint | NO |
|  | `tipo_accion` | varchar(50) | NO |
|  | `fecha_dispositivo` | datetime2 | NO |
|  | `fecha_recepcion_servidor` | datetime2 | NO |
|  | `resultado` | varchar(30) | NO |
|  | `motivo_rechazo` | nvarchar(500) | SÍ |
| FK | `h_inspecciones_id` | bigint | SÍ |
| PK | `id` | bigint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `fecha_autorizo` | datetime | SÍ |
| REF | `creado_por` | varchar(100) | NO |
| REF | `actualizado_por` | varchar(100) | SÍ |
| REF | `autorizado_por` | varchar(100) | SÍ |

## SEGURIDAD NOVA — Referencia externa (API, sin FK física)


### EXT_ms_usuario

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| UK | `codigo_usuario_nova` | varchar(50) | NO |
| FK UK1 | `tipo_documento_id` | smallint | NO |
| UK1 | `numero_documento` | varchar(30) | NO |
| UK1 | `pais_emisor_codigo` | varchar(3) | NO |
| FK | `gerencia_nodo_id` | bigint | NO |
|  | `nombres` | varchar(120) | NO |
|  | `apellido_paterno` | varchar(80) | SÍ |
|  | `apellido_materno` | varchar(80) | SÍ |
|  | `fecha_nacimiento` | date | SÍ |
|  | `celular` | varchar(30) | SÍ |
|  | `foto_referencia` | varchar(500) | SÍ |
|  | `clasificacion_usuario` | varchar(20) | NO |
| UK | `correo` | varchar(254) | SÍ |
| FK | `origen_usuario_id` | smallint | NO |
| FK | `metodo_autenticacion_id` | smallint | NO |
|  | `password_hash` | varchar(500) | SÍ |
| FK | `estado_id` | smallint | NO |
|  | bloqueado boolean NOT NULL DEFAULT false | | |
|  | `motivo_bloqueo` | varchar(500) | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_ms_permiso

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK UK1 | `interfaz_id` | bigint | NO |
| UK | `codigo` | varchar(50) | NO |
|  | `nombre` | varchar(100) | NO |
|  | `descripcion` | varchar(255) | SÍ |
| FK | `estado_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_config_usuario_autorizacion

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `usuario_perfil_id` | bigint | NO |
| FK UK1 | `usuario_id` | bigint | NO |
| FK UK1 | `gerencia_nodo_id` | bigint | NO |
| FK UK1 | `modulo_id` | bigint | SÍ |
| FK UK1 | `perfil_id` | bigint | NO |
| FK UK1 | `rol_id` | bigint | NO |
| FK UK1 | `interfaz_id` | bigint | NO |
| FK UK1 | `permiso_id` | bigint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_config_usuario_perfil

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK UK1 | `usuario_id` | bigint | NO |
| FK UK1 | `perfil_id` | bigint | NO |
|  | `alcance_global` | boolean | NO |
| UK1 | `fecha_inicio` | datetime | NO |
|  | `fecha_fin` | datetime | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_ms_modulo

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `gerencia_nodo_id` | bigint | NO |
| FK UK1 | `plataforma_id` | smallint | NO |
| UK | `codigo` | varchar(50) | NO |
| UK1 | `nombre` | varchar(120) | NO |
|  | `descripcion` | varchar(255) | SÍ |
| FK | `estado_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_ms_interfaz

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK UK1 | `modulo_id` | bigint | NO |
| FK | `padre_id` | bigint | SÍ |
| UK1 | `codigo` | varchar(100) | NO |
|  | `nombre` | varchar(150) | NO |
|  | `descripcion` | varchar(255) | SÍ |
|  | `orden` | int | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_ms_perfil

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK | `gerencia_nodo_id` | bigint | NO |
| UK | `codigo` | varchar(50) | NO |
|  | `nombre` | varchar(100) | NO |
|  | `descripcion` | varchar(255) | SÍ |
| FK | `estado_id` | smallint | NO |
|  | `requiere_mfa` | boolean | NO |
|  | `es_protegido` | boolean | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_config_rol_interfaz_permiso

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK UK1 | `gerencia_nodo_id` | bigint | NO |
| FK UK1 | `modulo_id` | bigint | SÍ |
| FK UK1 | `rol_id` | bigint | NO |
| FK UK1 | `interfaz_id` | bigint | NO |
| FK UK1 | `permiso_id` | bigint | NO |
| UK1 | `fecha_inicio` | datetime | NO |
|  | `fecha_fin` | datetime | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_ms_rol

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK UK1 UK2 | `modulo_id` | bigint | NO |
| UK1 | `codigo` | varchar(50) | NO |
| UK2 | `nombre` | varchar(100) | NO |
|  | `descripcion` | varchar(255) | SÍ |
| FK | `estado_id` | smallint | NO |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

### EXT_config_perfil_rol

| Clave | Campo | Tipo | Nulo |
|---|---|---|---|
| PK | `id` | bigint | NO |
| FK UK1 | `perfil_id` | bigint | NO |
| FK UK1 | `rol_id` | bigint | NO |
| UK1 | `fecha_inicio` | datetime | NO |
|  | `fecha_fin` | datetime | SÍ |
|  | `fecha_creacion` | datetime | NO |
|  | `fecha_actualizacion` | datetime | SÍ |
|  | `usuario_creo` | varchar(100) | NO |
|  | `usuario_autorizo` | varchar(100) | NO |

## Relaciones dibujadas (etiquetas)

- FK_cat_negocios_cat_estados · 1 ↔ 0..N
- FK_config_negocios_sedes_cat_negocios · 1 ↔ 0..N
- FK_EXT_config_usuario_autorizacion_usuario_perfil_id · 1 ↔ 0..N
- REF sede · 1 ↔ 0..N (API)
- FK_config_negocios_sedes_cat_estados · 1 ↔ 0..N
- FK_ms_categorias_proceso_cat_negocios · 1 ↔ 0..N
- FK_ms_categorias_proceso_cat_estados · 1 ↔ 0..N
- FK_ms_procesos_ms_categorias_proceso · 1 ↔ 0..N
- FK_ms_procesos_cat_estados · 1 ↔ 0..N
- FK_ms_equipos_ms_procesos · 1 ↔ 0..N
- FK_ms_equipos_cat_estados · 1 ↔ 0..N
- FK_cat_unidades_medida_cat_estados · 1 ↔ 0..N
- REF negocio · 1 ↔ 0..1 (API)
- seg_fk_rip_permiso · 1 ↔ 0..N
- seg_fk_auth_permiso · 1 ↔ 0..N
- seg_fk_permiso_interfaz · 1 ↔ 0..N
- seg_fk_user_perfil_user · 1 ↔ 0..N
- seg_fk_user_perfil_perfil · 1 ↔ 0..N
- seg_fk_perfil_rol_perfil · 1 ↔ 0..N
- seg_fk_auth_usuario · 1 ↔ 0..N
- seg_fk_auth_perfil · 1 ↔ 0..N
