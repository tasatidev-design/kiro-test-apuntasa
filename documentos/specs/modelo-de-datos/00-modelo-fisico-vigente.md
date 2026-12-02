---
titulo: "Modelo físico vigente — fuente normativa para desarrollo y DDL"
tipo: modelo-datos
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026), cap. 6.2 (diccionario de datos)
normativo: true
---
# Modelo físico vigente (normativo)

> **Regla de proyecto:** el **Documento Funcional** define los campos. Este archivo consolida el diccionario de datos del cap. 6.2 de la V4.2.0 (23 tablas, 273 atributos) y es la **única referencia** para el DDL, las entidades del backend y los DTO.
> El MER del draw.io ([03-mer-drawio-v1.34.md](03-mer-drawio-v1.34.md)) es **solo informativo**: puede estar desactualizado y no prevalece.
> El detalle completo de cada columna (descripción, dominio, observaciones) está en el `03-modelo-de-datos.md` de cada BC.

## 1. Convenciones obligatorias

- **Auditoría estándar (al final de las 23 tablas, en este orden):** `fecha_creacion datetime NOT NULL`, `fecha_actualizacion datetime NULL`, `fecha_autorizo datetime NULL`, `creado_por varchar(100) NOT NULL`, `actualizado_por varchar(100) NULL`, `autorizado_por varchar(100) NULL`. `autorizado_por` y `fecha_autorizo` quedan NULL cuando no hubo autorización efectiva (cap. 6 y 5.0.7).
- **Usuarios:** todas las referencias a Usuario (`creado_por`, `actualizado_por`, `autorizado_por`, `usuario_registro_id`, `usuario_id`, `usuario_actor_id`) son el **ID opaco de Seguridad NOVA en `varchar(100)`**, sin FK física. Nunca nombres de persona.
- **Tiempo:** `fecha_hora_inspeccion` es la hora local America/Lima normalizada al minuto (segundos y fracciones en 0). Los instantes técnicos (edición, recepción, auditoría) se guardan en UTC (5.0.2).
- **Catálogos:** se resuelven por `codigo`, nunca por un ID numérico supuesto (5.0.3). Los códigos semilla están en [../01-dominio/08-gobierno-maestros-abastecimiento.md](../01-dominio/08-gobierno-maestros-abastecimiento.md).
- **Sedes:** no hay tabla local; se consumen de la API corporativa y se referencian por `sede_origen_id` en `config_negocios_sedes` (6.2.1.3).
- **Restricciones que no son UQ simple** (concurrencia y aplicabilidad): ver la sección 4 y la regla 7.3.7.

## 2. Correcciones aplicadas sobre el diccionario (contradicciones internas del documento)

| ID | Campo | El diccionario dice | Se aplica | Fundamento en el propio documento |
|---|---|---|---|---|
| C-01 | `autorizado_por` (23 tablas) | Columna técnica "Obligatorio: Sí" | **NULL** | Descripción y dominio del mismo campo ("NULL si no hubo autorización efectiva"), intro del cap. 6, 5.0.7. |
| C-02 | `creado_por` (23 tablas) | Dominio "varchar(100) NULL" | **NOT NULL** | Columna técnica "Obligatorio: Sí" e intro del cap. 6 ("creado_por varchar(100) NOT NULL"). |
| C-03 | `cat_negocios.negocio_origen_id` | "Obligatorio: Sí" | **NULL** | RN-043 y 5.0.3: "un Negocio local puede existir sin referencia (negocio_origen_id NULL)". |
| C-04 | `h_acciones_sincronizacion.motivo_rechazo` | "Obligatorio: No" | NULL en BD **y** obligatorio por regla cuando `resultado = 'RECHAZADA'` | Dominio del campo: "Obligatorio si resultado=RECHAZADA y NULL si APLICADA" (CHECK condicional). |

## 3. Pendientes que afectan al DDL (consultados al equipo funcional)

| ID | Tema | Situación | Criterio provisional de Desarrollo |
|---|---|---|---|
| P-01 | Tipo de `negocio_origen_id` y `sede_origen_id` | El documento dice "referencia externa opaca estable; el contrato de integración determina representación y longitud". | Usar `varchar(100)` hasta conocer el contrato de la API corporativa (OBS-N03). |
| P-02 | Respuesta opcional retirada | RN-024 (fila conservada con valor NULL) vs 7.3.7 ("exactamente uno" de los tres valores) (OBS-N04). | No declarar el CHECK "exactamente uno" de forma rígida; validarlo en servicio para filas vigentes y permitir los tres valores en NULL solo para una Respuesta retirada (evento RETIRAR auditado). |
| P-03 | Unicidad de `cat_negocios.nombre` | 6.2.1.2 declara unicidad del "nombre local normalizado"; 7.3.7 dice "Nombre de Negocio y Nombre de Sede no tienen regla de unicidad" (OBS-N10). | Aplicar la unicidad de 6.2.1.2 (dato de la tabla, más específica) y validarla en servicio con el nombre normalizado (trim, mayúsculas/minúsculas); confirmar con el funcional. |

## 4. Tablas por Bounded Context

### APU-BC01 — Estructura Operativa

Detalle completo: [../bounded-contexts/apu-bc01-estructura-operativa/03-modelo-de-datos.md](../bounded-contexts/apu-bc01-estructura-operativa/03-modelo-de-datos.md)

#### `cat_estados` (10 campos)

> Catálogo compartido de estados de maestros y configuraciones. Clave primaria: id (PK_cat_estados). Campos documentados: 10. Unicidad e índices declarados: UQ UQ_cat_estados_codigo (codigo)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | smallint | NO | PK_cat_estados | — | — |  |
| 2 | `codigo` | varchar(30) | NO | — | — | Individual; UQ_cat_estados_codigo |  |
| 3 | `nombre` | varchar(60) | NO | — | — | — |  |
| 4 | `descripcion` | varchar(255) | SÍ | — | — | — |  |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `cat_negocios` (10 campos)

> Identidad y estado de las unidades de negocio. Clave primaria: id (PK_cat_negocios). Campos documentados: 10. Unicidad: negocio_origen_id individual estable y nombre local normalizado. Unicidad: negocio_origen_id individual estable y nombre local normalizado. El nombre se edita localmente sin modificar la identidad corporativa.

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_cat_negocios | — | — |  |
| 2 | `nombre` | nvarchar(120) | NO | — | — | Nombre normalizado | P-03 |
| 3 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_cat_negocios_cat_estados | — |  |
| 4 | `negocio_origen_id` | PENDIENTE (ver P-01) | SÍ | — | No física; referencia lógica al origen corporativo | Individual | C-03, P-01 |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `config_negocios_sedes` (10 campos)

> Relación identificada entre Negocio y Sede. Clave primaria: id (PK_config_negocios_sedes). Campos documentados: 10. UQ_config_negocios_sedes_cat_negocios_id_sede_origen_id (cat_negocios_id, sede_origen_id)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_config_negocios_sedes | — | — |  |
| 2 | `cat_negocios_id` | bigint | NO | — | cat_negocios.id; FK_config_negocios_sedes_cat_negocios | Compuesta (cat_negocios_id, sede_origen_id); UQ_config_negocios_sedes_cat_negocios_id_sede_origen_id |  |
| 3 | `sede_origen_id` | PENDIENTE (ver P-01) | NO | — | No física; referencia lógica a API de Sedes | Compuesta con cat_negocios_id | P-01 |
| 4 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_config_negocios_sedes_cat_estados | — |  |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `ms_categorias_proceso` (11 campos)

> Categorías dentro de un Negocio. Clave primaria: id (PK_ms_categorias_proceso). Campos documentados: 11. Unicidad e índices declarados: UQ UQ_ms_categorias_proceso_cat_negocios_id_nombre (cat_negocios_id, nombre)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_ms_categorias_proceso | — | — |  |
| 2 | `cat_negocios_id` | bigint | NO | — | cat_negocios.id; FK_ms_categorias_proceso_cat_negocios | Compuesta (cat_negocios_id, nombre); UQ_ms_categorias_proceso_cat_negocios_id_nombre |  |
| 3 | `nombre` | nvarchar(120) | NO | — | — | Compuesta (cat_negocios_id, nombre); UQ_ms_categorias_proceso_cat_negocios_id_nombre |  |
| 4 | `descripcion` | nvarchar(255) | SÍ | — | — | — |  |
| 5 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_ms_categorias_proceso_cat_estados | — |  |
| 6 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 7 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 8 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 9 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 10 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 11 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `ms_procesos` (11 campos)

> Procesos pertenecientes a una Categoría. Clave primaria: id (PK_ms_procesos). Campos documentados: 11. Unicidad e índices declarados: UQ UQ_ms_procesos_ms_categorias_proceso_id_nombre (ms_categorias_proceso_id, nombre)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_ms_procesos | — | — |  |
| 2 | `ms_categorias_proceso_id` | bigint | NO | — | ms_categorias_proceso.id; FK_ms_procesos_ms_categorias_proceso | Compuesta (ms_categorias_proceso_id, nombre); UQ_ms_procesos_ms_categorias_proceso_id_nombre |  |
| 3 | `nombre` | nvarchar(120) | NO | — | — | Compuesta (ms_categorias_proceso_id, nombre); UQ_ms_procesos_ms_categorias_proceso_id_nombre |  |
| 4 | `descripcion` | nvarchar(255) | SÍ | — | — | — |  |
| 5 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_ms_procesos_cat_estados | — |  |
| 6 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 7 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 8 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 9 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 10 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 11 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `ms_equipos` (11 campos)

> Equipos pertenecientes a un Proceso. Clave primaria: id (PK_ms_equipos). Campos documentados: 11. Unicidad de nombre normalizado por Proceso. Equipo no conserva codigo_origen_sap. Unicidad e índices declarados: UQ UQ_ms_equipos_ms_procesos_id_nombre (ms_procesos_id, nombre)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_ms_equipos | — | — |  |
| 2 | `ms_procesos_id` | bigint | NO | — | ms_procesos.id; FK_ms_equipos_ms_procesos | Compuesta (ms_procesos_id, nombre); UQ_ms_equipos_ms_procesos_id_nombre |  |
| 3 | `nombre` | nvarchar(120) | NO | — | — | Compuesta (ms_procesos_id, nombre); UQ_ms_equipos_ms_procesos_id_nombre |  |
| 4 | `descripcion` | nvarchar(255) | SÍ | — | — | — |  |
| 5 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_ms_equipos_cat_estados | — |  |
| 6 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 7 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 8 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 9 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 10 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 11 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `cat_tipos_formulario` (10 campos)

> Clasificación transversal de Formularios. Clave primaria: id (PK_cat_tipos_formulario). Campos documentados: 10. Unicidad e índices declarados: UQ UQ_cat_tipos_formulario_codigo (codigo)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | smallint | NO | PK_cat_tipos_formulario | — | — |  |
| 2 | `codigo` | varchar(30) | NO | — | — | Individual; UQ_cat_tipos_formulario_codigo |  |
| 3 | `nombre` | nvarchar(100) | NO | — | — | — |  |
| 4 | `descripcion` | nvarchar(255) | SÍ | — | — | — |  |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `cat_tipos_pregunta` (10 campos)

> Naturaleza de las Preguntas. Clave primaria: id (PK_cat_tipos_pregunta). Campos documentados: 10. Unicidad e índices declarados: UQ UQ_cat_tipos_pregunta_codigo (codigo)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | smallint | NO | PK_cat_tipos_pregunta | — | — |  |
| 2 | `codigo` | varchar(30) | NO | — | — | Individual; UQ_cat_tipos_pregunta_codigo |  |
| 3 | `descripcion` | nvarchar(255) | SÍ | — | — | — |  |
| 4 | `nombre` | nvarchar(100) | NO | — | — | — |  |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `cat_unidades_medida` (10 campos)

> Unidades y nomenclaturas para configuración numérica. Clave primaria: id (PK_cat_unidades_medida). Campos documentados: 10.Unicidad e índices: UQ_cat_unidades_medida_nombre (nombre normalizado); UQ de nomenclatura. Unicidad e índices declarados: UQ UQ_cat_unidades_medida_nomenclatura (nomenclatura). UQ UQ_cat_unidades_medida_nombre (nombre)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | smallint | NO | PK_cat_unidades_medida | — | — |  |
| 2 | `nombre` | nvarchar(120) | NO | — | — | UQ_cat_unidades_medida_nombre |  |
| 3 | `nomenclatura` | nvarchar(30) | NO | — | — | Individual; UQ_cat_unidades_medida_nomenclatura |  |
| 4 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_cat_unidades_medida_cat_estados | — |  |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

### APU-BC02 — Gestión Formularios

Detalle completo: [../bounded-contexts/apu-bc02-gestion-formularios/03-modelo-de-datos.md](../bounded-contexts/apu-bc02-gestion-formularios/03-modelo-de-datos.md)

#### `ms_formularios` (12 campos)

> Definición de Formulario asociada a Equipo y Tipo. Clave primaria: id (PK_ms_formularios). Campos documentados: 12. Unicidad e índices declarados: IX IX_ms_formularios_ms_equipos_id_cat_tipos_formulario_id_nombre_cat_estados_id (ms_equipos_id, cat_tipos_formulario_id, nombre, cat_estados_id). UQ_ms_formularios_ms_equipos_id_cat_tipos_formulario_id_nombre: unicidad de (ms_equipos_id, cat_tipos_formulario_id, nombre) únicamente para estado ACTIVO; resolver por catálogo, no asumir ID numérico.

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_ms_formularios | — | — |  |
| 2 | `nombre` | nvarchar(180) | NO | — | — | — |  |
| 3 | `ms_equipos_id` | bigint | NO | — | ms_equipos.id; FK_ms_formularios_ms_equipos | — |  |
| 4 | `cat_tipos_formulario_id` | smallint | NO | — | cat_tipos_formulario.id; FK_ms_formularios_cat_tipos_formulario | — |  |
| 5 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_ms_formularios_cat_estados | — |  |
| 6 | `codigo_formulario` | varchar(80) | SÍ | — | — | — |  |
| 7 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 8 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 9 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 10 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 11 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 12 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `config_formularios_sedes` (10 campos)

> Aplicación concreta de un Formulario a Negocio/Sede. Clave primaria: id (PK_config_formularios_sedes). Campos documentados: 10. UQ_config_formularios_sedes_ms_formularios_id_config_negocios_sedes_id (ms_formularios_id, config_negocios_sedes_id)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_config_formularios_sedes | — | — |  |
| 2 | `ms_formularios_id` | bigint | NO | — | ms_formularios.id; FK_config_formularios_sedes_ms_formularios | Compuesta (ms_formularios_id, config_negocios_sedes_id); UQ_config_formularios_sedes_ms_formularios_id_config_negocios_sedes_id |  |
| 3 | `config_negocios_sedes_id` | bigint | NO | — | config_negocios_sedes.id; FK_config_formularios_sedes_config_negocios_sedes | Compuesta (ms_formularios_id, config_negocios_sedes_id); UQ_config_formularios_sedes_ms_formularios_id_config_negocios_sedes_id |  |
| 4 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_config_formularios_sedes_cat_estados | — |  |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `ms_preguntas` (14 campos)

> Identidad, naturaleza, texto y orden de Preguntas del Formulario. Clave primaria: id (PK_ms_preguntas). Campos documentados: 14. Unicidad e índices declarados: UQ global de codigo_variable cuando no es NULL; código estable y no reutilizable; se admiten múltiples NULL. Desarrollo y DBA implementan esa restricción global. codigo_variable utiliza varchar(80) NULL y es opcional para Preguntas que generan Respuesta. Título/División conserva NULL. El ID interno es obligatorio y lo genera NOVA como identidad propia.

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_ms_preguntas | — | — |  |
| 2 | `ms_formularios_id` | bigint | NO | — | ms_formularios.id; FK_ms_preguntas_ms_formularios | Compuesta (ms_formularios_id, orden); UQ_ms_preguntas_ms_formularios_id_orden |  |
| 3 | `cat_tipos_pregunta_id` | smallint | NO | — | cat_tipos_pregunta.id; FK_ms_preguntas_cat_tipos_pregunta | — |  |
| 4 | `enunciado` | nvarchar(500) | NO | — | — | — |  |
| 5 | `orden` | int | NO | — | — | Compuesta (ms_formularios_id, orden); UQ_ms_preguntas_ms_formularios_id_orden |  |
| 6 | `es_obligatoria` | bit | NO | — | — | — |  |
| 7 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_ms_preguntas_cat_estados | — |  |
| 8 | `codigo_variable` | varchar(80) | SÍ | — | — | Individual global cuando no es NULL |  |
| 9 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 10 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 11 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 12 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 13 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 14 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `config_preguntas_numericas` (14 campos)

> Parámetros numéricos generales de una Pregunta. Esta configuración corresponde únicamente a Preguntas numéricas. Unidad general es obligatoria. Valor y Especificación se informan en pares mínimo/máximo con mínimo no mayor que máximo; el Valor permanece general. Clave primaria: ms_preguntas_id (PK_config_preguntas_numericas). Campos documentados: 14. Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada.

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `ms_preguntas_id` | bigint | NO | PK_config_preguntas_numericas | ms_preguntas.id; FK_config_preguntas_numericas_ms_preguntas | — |  |
| 2 | `cat_unidades_medida_id` | smallint | NO | — | cat_unidades_medida.id; FK_config_preguntas_numericas_cat_unidades_medida | — |  |
| 3 | `decimales` | smallint | NO | — | — | — |  |
| 4 | `valor_minimo` | decimal(18,6) | NO | — | — | — |  |
| 5 | `valor_maximo` | decimal(18,6) | NO | — | — | — |  |
| 6 | `especificacion_minima` | decimal(18,6) | SÍ | — | — | — |  |
| 7 | `especificacion_maxima` | decimal(18,6) | SÍ | — | — | — |  |
| 8 | `mensaje_fuera_rango` | nvarchar(500) | SÍ | — | — | — |  |
| 9 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 10 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 11 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 12 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 13 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 14 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `config_preguntas_sedes` (12 campos)

> Particularidades de una Pregunta en una aplicación Formulario/Sede. La Pregunta pertenece al Formulario aplicado. La Especificación particular solo se utiliza en Preguntas numéricas; Valor y Unidad son generales. Ocultar conserva definición e histórico y excluye la obligatoriedad futura en esa Sede. Clave primaria: id (PK_config_preguntas_sedes). Campos documentados: 12. Unicidad e índices declarados: UQ UQ_config_preguntas_sedes_ms_preguntas_id_config_formularios_sedes_id (ms_preguntas_id, config_formularios_sedes_id)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_config_preguntas_sedes | — | — |  |
| 2 | `ms_preguntas_id` | bigint | NO | — | ms_preguntas.id; FK_config_preguntas_sedes_ms_preguntas | Compuesta (ms_preguntas_id, config_formularios_sedes_id); UQ_config_preguntas_sedes_ms_preguntas_id_config_formularios_sedes_id |  |
| 3 | `config_formularios_sedes_id` | bigint | NO | — | config_formularios_sedes.id; FK_config_preguntas_sedes_config_formularios_sedes | Compuesta (ms_preguntas_id, config_formularios_sedes_id); UQ_config_preguntas_sedes_ms_preguntas_id_config_formularios_sedes_id |  |
| 4 | `ind_ocultar_en_sede` | bit | NO | — | — | — |  |
| 5 | `especificacion_minima` | decimal(18,6) | SÍ | — | — | — |  |
| 6 | `especificacion_maxima` | decimal(18,6) | SÍ | — | — | — |  |
| 7 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 8 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 9 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 10 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 11 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 12 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `config_preguntas_opciones` (11 campos)

> Alternativas de respuesta de una Pregunta. Las alternativas corresponden a Preguntas de Opción múltiple. Orden y valor son únicos dentro de la misma Pregunta. La Respuesta selecciona una alternativa perteneciente a esa Pregunta. Clave primaria: id (PK_config_preguntas_opciones). Campos documentados: 11. UQ_config_preguntas_opciones_ms_preguntas_id_orden (ms_preguntas_id, orden). UQ UQ_config_preguntas_opciones_ms_preguntas_id_valor (ms_preguntas_id, valor)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_config_preguntas_opciones | — | — |  |
| 2 | `ms_preguntas_id` | bigint | NO | — | ms_preguntas.id; FK_config_preguntas_opciones_ms_preguntas | Compuesta (ms_preguntas_id, orden); UQ_config_preguntas_opciones_ms_preguntas_id_orden / Compuesta (ms_preguntas_id, valor); UQ_config_preguntas_opciones_ms_preguntas_id_valor |  |
| 3 | `valor` | nvarchar(250) | NO | — | — | Compuesta (ms_preguntas_id, valor); UQ_config_preguntas_opciones_ms_preguntas_id_valor |  |
| 4 | `orden` | int | NO | — | — | Compuesta (ms_preguntas_id, orden); UQ_config_preguntas_opciones_ms_preguntas_id_orden |  |
| 5 | `cat_estados_id` | smallint | NO | — | cat_estados.id; FK_config_preguntas_opciones_cat_estados | — |  |
| 6 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 7 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 8 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 9 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 10 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 11 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

### APU-BC03 — Registro Resultados

Detalle completo: [../bounded-contexts/apu-bc03-registro-resultados/03-modelo-de-datos.md](../bounded-contexts/apu-bc03-registro-resultados/03-modelo-de-datos.md)

#### `h_inspecciones` (12 campos)

> Registro operativa por aplicación Formulario/Sede y Fecha/Hora. La creación ocurre solo después de Guardado válido. Navegar entre Fecha/Hora no crea filas. La fecha técnica de creación o modificación no sustituye fecha_hora_inspeccion. Clave primaria: id (PK_h_inspecciones). Campos documentados: 12. UQ_h_inspecciones_config_formularios_sedes_id_fecha_hora_inspeccion (config_formularios_sedes_id, fecha_hora_inspeccion)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_h_inspecciones | — | — |  |
| 2 | `config_formularios_sedes_id` | bigint | NO | — | config_formularios_sedes.id; FK_h_inspecciones_config_formularios_sedes | Compuesta (config_formularios_sedes_id, fecha_hora_inspeccion); UQ_h_inspecciones_config_formularios_sedes_id_fecha_hora_inspeccion |  |
| 3 | `fecha_hora_inspeccion` | datetime2 | NO | — | — | Compuesta (config_formularios_sedes_id, fecha_hora_inspeccion); UQ_h_inspecciones_config_formularios_sedes_id_fecha_hora_inspeccion |  |
| 4 | `usuario_registro_id` | varchar(100) | NO | — | REF lógica a Seguridad NOVA; sin FK física | — |  |
| 5 | `version_registro` | bigint | NO | — | — | — |  |
| 6 | `fecha_ultima_modificacion` | datetime2 | NO | — | — | — |  |
| 7 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 8 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 9 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 10 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 11 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 12 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `h_respuestas` (16 campos)

> Valor de una Pregunta dentro de una Inspección. Se conserva una Respuesta por Pregunta e Inspección y solo la columna de valor de su naturaleza. Una Pregunta opcional sin dato no genera fila vacía; Título/División no genera Respuesta. Clave primaria: id (PK_h_respuestas). Campos documentados: 16. Unicidad e índices declarados: UQ UQ_h_respuestas_h_inspecciones_id_ms_preguntas_id (h_inspecciones_id, ms_preguntas_id). IX IX_h_respuestas_ms_preguntas_id_h_inspecciones_id (ms_preguntas_id, h_inspecciones_id)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_h_respuestas | — | — |  |
| 2 | `h_inspecciones_id` | bigint | NO | — | h_inspecciones.id; FK_h_respuestas_h_inspecciones | Compuesta (h_inspecciones_id, ms_preguntas_id); UQ_h_respuestas_h_inspecciones_id_ms_preguntas_id |  |
| 3 | `ms_preguntas_id` | bigint | NO | — | ms_preguntas.id; FK_h_respuestas_ms_preguntas | Compuesta (h_inspecciones_id, ms_preguntas_id); UQ_h_respuestas_h_inspecciones_id_ms_preguntas_id |  |
| 4 | `valor_numerico` | decimal(18,6) | SÍ | — | — | — |  |
| 5 | `valor_texto` | nvarchar(1000) | SÍ | — | — | — |  |
| 6 | `config_preguntas_opciones_id` | bigint | SÍ | — | config_preguntas_opciones.id; FK_h_respuestas_config_preguntas_opciones | — |  |
| 7 | `valor_minimo_aplicado` | decimal(18,6) | SÍ | — | — | — |  |
| 8 | `valor_maximo_aplicado` | decimal(18,6) | SÍ | — | — | — |  |
| 9 | `especificacion_minima_aplicada` | decimal(18,6) | SÍ | — | — | — |  |
| 10 | `especificacion_maxima_aplicada` | decimal(18,6) | SÍ | — | — | — |  |
| 11 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 12 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 13 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 14 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 15 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 16 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

### APU-BC04 — Alcance Datos

Detalle completo: [../bounded-contexts/apu-bc04-alcance-datos/03-modelo-de-datos.md](../bounded-contexts/apu-bc04-alcance-datos/03-modelo-de-datos.md)

#### `config_usuarios_alcances` (12 campos)

> Asignación de alcance de datos con vigencia. Clave primaria: id (PK_config_usuarios_alcances). Campos documentados: 12. IX_config_usuarios_alcances_usuario_id_config_negocios_sedes_id_cat_tipos_formulario_i d_fecha_fin (usuario_id, config_negocios_sedes_id, cat_tipos_formulario_id, fecha_fin). IX IX_config_usuarios_alcances_usuario_id_fecha_inicio_fecha_fin (usuario_id, fecha_inicio, fecha_fin)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_config_usuarios_alcances | — | — |  |
| 2 | `usuario_id` | varchar(100) | NO | — | REF lógica a Seguridad NOVA; sin FK física | — |  |
| 3 | `fecha_inicio` | date | NO | — | — | — |  |
| 4 | `fecha_fin` | date | SÍ | — | — | — |  |
| 5 | `config_negocios_sedes_id` | bigint | NO | — | config_negocios_sedes.id; FK_config_usuarios_alcances_config_negocios_sedes | — |  |
| 6 | `cat_tipos_formulario_id` | smallint | NO | — | cat_tipos_formulario.id; FK_config_usuarios_alcances_cat_tipos_formulario | — |  |
| 7 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 8 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 9 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 10 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 11 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 12 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

### APU-BC05 — Auditoría Funcional

Detalle completo: [../bounded-contexts/apu-bc05-auditoria-funcional/03-modelo-de-datos.md](../bounded-contexts/apu-bc05-auditoria-funcional/03-modelo-de-datos.md)

#### `cat_acciones_auditoria` (10 campos)

> Clasificación de acciones funcionales auditables. Clave primaria: id (PK_cat_acciones_auditoria). Campos documentados: 10. Unicidad e índices declarados: UQ UQ_cat_acciones_auditoria_codigo (codigo)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | smallint | NO | PK_cat_acciones_auditoria | — | — |  |
| 2 | `codigo` | varchar(50) | NO | — | — | Individual; UQ_cat_acciones_auditoria_codigo |  |
| 3 | `nombre` | nvarchar(120) | NO | — | — | — |  |
| 4 | `descripcion` | nvarchar(255) | SÍ | — | — | — |  |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `cat_tipos_objeto_auditoria` (10 campos)

> Clasificación del objeto funcional auditado. Clave primaria: id (PK_cat_tipos_objeto_auditoria). Campos documentados: 10. Unicidad e índices declarados: UQ UQ_cat_tipos_objeto_auditoria_codigo (codigo)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | smallint | NO | PK_cat_tipos_objeto_auditoria | — | — |  |
| 2 | `codigo` | varchar(50) | NO | — | — | Individual; UQ_cat_tipos_objeto_auditoria_codigo |  |
| 3 | `nombre` | nvarchar(120) | NO | — | — | — |  |
| 4 | `descripcion` | nvarchar(255) | SÍ | — | — | — |  |
| 5 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 6 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 7 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 8 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 9 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 10 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `h_operaciones_auditoria` (11 campos)

> Cabecera de operación funcional ejecutada. Clave primaria: id (PK_h_operaciones_auditoria). Campos documentados: 11. Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada.

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_h_operaciones_auditoria | — | — |  |
| 2 | `usuario_actor_id` | varchar(100) | NO | — | REF lógica a Seguridad NOVA; sin FK física | — |  |
| 3 | `cat_acciones_auditoria_id` | smallint | NO | — | cat_acciones_auditoria.id; FK_h_operaciones_auditoria_cat_acciones_auditoria | — |  |
| 4 | `motivo` | nvarchar(500) | SÍ | — | — | — |  |
| 5 | `fecha_operacion` | datetime2 | NO | — | — | — |  |
| 6 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 7 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 8 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 9 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 10 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 11 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

#### `h_eventos_auditoria` (14 campos)

> Detalle de los objetos y atributos afectados en una operación. Clave primaria: id (PK_h_eventos_auditoria). Campos documentados: 14. Unicidad e índices declarados: sin UQ o IX adicionales a la PK declarada.

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `id` | bigint | NO | PK_h_eventos_auditoria | — | — |  |
| 2 | `h_operaciones_auditoria_id` | bigint | NO | — | h_operaciones_auditoria.id; FK_h_eventos_auditoria_h_operaciones_auditoria | — |  |
| 3 | `cat_tipos_objeto_auditoria_id` | smallint | NO | — | cat_tipos_objeto_auditoria.id; FK_h_eventos_auditoria_cat_tipos_objeto_auditoria | — |  |
| 4 | `objeto_id` | bigint | NO | — | — | — |  |
| 5 | `valor_anterior` | nvarchar(2000) | SÍ | — | — | — |  |
| 6 | `valor_nuevo` | nvarchar(2000) | SÍ | — | — | — |  |
| 7 | `detalle` | nvarchar(2000) | SÍ | — | — | — |  |
| 8 | `campo_modificado` | varchar(120) | SÍ | — | — | — |  |
| 9 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 10 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 11 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 12 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 13 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 14 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

### APU-BC06 — Sincronización Offline

Detalle completo: [../bounded-contexts/apu-bc06-sincronizacion-offline/03-modelo-de-datos.md](../bounded-contexts/apu-bc06-sincronizacion-offline/03-modelo-de-datos.md)

#### `h_acciones_sincronizacion` (22 campos)

> Identificación, recepción y resultado de una acción originada offline. Clave primaria: id (PK_h_acciones_sincronizacion). Campos documentados: 22. Unicidad e índices declarados: UQ UQ_h_acciones_sincronizacion_accion_id (accion_id). IX IX_h_acciones_sincronizacion_usuario_id_fecha_recepcion_servidor (usuario_id, fecha_recepcion_servidor)

| # | Campo | Tipo | Nulo | PK | FK | UQ | Notas |
|---|---|---|---|---|---|---|---|
| 1 | `accion_id` | uniqueidentifier | NO | — | — | Individual; UQ_h_acciones_sincronizacion_accion_id |  |
| 2 | `usuario_id` | varchar(100) | NO | — | REF lógica a Seguridad NOVA; sin FK física | — |  |
| 3 | `tipo_accion` | varchar(50) | NO | — | — | — |  |
| 4 | `fecha_dispositivo` | datetime2 | NO | — | — | — |  |
| 5 | `fecha_recepcion_servidor` | datetime2 | NO | — | — | — |  |
| 6 | `resultado` | varchar(30) | NO | — | — | — |  |
| 7 | `motivo_rechazo` | nvarchar(500) | SÍ | — | — | — | C-04 |
| 8 | `h_inspecciones_id` | bigint | SÍ | — | h_inspecciones.id; FK_h_acciones_sincronizacion_h_inspecciones | — |  |
| 9 | `id` | bigint | NO | PK_h_acciones_sincronizacion | — | — |  |
| 10 | `dispositivo_id` | varchar(100) | NO | — | — | — |  |
| 11 | `secuencia_dispositivo` | bigint | NO | — | — | — |  |
| 12 | `version_base` | bigint | NO | — | — | — |  |
| 13 | `fecha_modificacion_ajustada` | datetime2 | SÍ | — | — | — |  |
| 14 | `accion_origen_id` | uniqueidentifier | SÍ | — | — | — |  |
| 15 | `contenido_accion` | nvarchar(max) | NO | — | — | — |  |
| 16 | `version_aplicada` | bigint | SÍ | — | — | — |  |
| 17 | `fecha_creacion` | datetime | NO | — | — | — |  |
| 18 | `fecha_actualizacion` | datetime | SÍ | — | — | — |  |
| 19 | `fecha_autorizo` | datetime | SÍ | — | — | — |  |
| 20 | `creado_por` | varchar(100) | NO | — | No física REF: Usuario de Seguridad NOVA | — | C-02 |
| 21 | `actualizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — |  |
| 22 | `autorizado_por` | varchar(100) | SÍ | — | No física REF: Usuario de Seguridad NOVA | — | C-01 |

## 5. Restricciones de negocio que requieren control en servicio (7.3.7 / 5.0.7)

- **Aplicabilidad única:** como máximo un Formulario ACTIVO aplicable por Equipo + Negocio/Sede + Tipo, garantizado también ante solicitudes concurrentes (RN-038, 7.3.7).
- **Unicidad nominal:** nombre de Formulario único por Equipo + Tipo entre los ACTIVOS; no sustituye la anterior.
- **Alcances sin solapamiento:** Usuario + Negocio/Sede + Tipo con períodos inclusivos sin superposición, también ante concurrencia; el inicio de una vigencia usada es inmutable.
- **Inspección:** UQ (`config_formularios_sedes_id`, `fecha_hora_inspeccion` al minuto); `version_registro` se incrementa en cada modificación aplicada (control optimista contra `version_base`).
- **Respuesta:** UQ (`h_inspecciones_id`, `ms_preguntas_id`); el valor corresponde al tipo de Pregunta y la opción pertenece a esa Pregunta (ver P-02).
- **Pares de límites:** ambos NULL o ambos informados y mínimo ≤ máximo; la Especificación queda contenida en el Rango de Valor; `decimales` IN (0,1,2).
- **`codigo_variable`:** único global cuando no es NULL (índice filtrado); se admiten varios NULL.
- **Sincronización:** `accion_id` único (idempotencia); `tipo_accion` IN (CREAR_INSPECCION, MODIFICAR_INSPECCION, RETIRAR_RESPUESTA, DESCARTAR_CAPTURA); `resultado` IN (APLICADA, RECHAZADA). DUPLICADA es solo una respuesta y no se almacena.

