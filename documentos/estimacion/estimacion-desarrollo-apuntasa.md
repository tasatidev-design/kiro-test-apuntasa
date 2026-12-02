---
titulo: "Estimación de desarrollo — NOVA APUNTASA (backend y frontend)"
tipo: estimacion
fuente: Documento Funcional APUNTASA V4.2.0 (specs en documentos/specs) y mockup NOVA_APUNTASA_HTML36_Mensajes_Validaciones_Responsive_DEMO.html
fecha: 2026-11-30
---
# Estimación de desarrollo — NOVA APUNTASA

> **Histórico (v1).** Reemplazada por la [v2](estimacion-v2-ajustada-blueprint.md), que usa los blueprints, IA al 100 % y no lleva contingencia. Ver el [índice de versiones](README.md).

## 1. Resumen

| Etapa | Días netos (con IA) | Contingencia | **Total días hábiles** | Semanas | Referencia sin IA |
|---|---:|---:|---:|---:|---:|
| Backend (BD + API) | 51 | 12 | **63** | 12,6 | 82 |
| Frontend | 52 | 12 | **64** | 12,8 | 83 |
| Cierre (capacidad, UAT, producción) | 4 | 1 | **5** | 1,0 | 6 |
| **Total** | **107** | **25** | **132** | **26,4** | **171** |

- **Duración total: 132 días hábiles ≈ 26 semanas ≈ 6,3 meses** con un solo desarrollador a tiempo completo (21 días hábiles por mes).
- La contingencia suma 25 días (23,4 % sobre los días netos): se calcula como el 20 % de cada hito redondeado hacia arriba, por eso queda por encima del 20 % mínimo pedido.
- Sin asistencia de IA el mismo alcance tomaría unos 171 días netos; la IA ahorra alrededor de 64 días.
- No incluye feriados ni vacaciones: al fijar la fecha de inicio hay que pasar los días hábiles al calendario.

## 2. Bases de la estimación

### 2.1 Alcance considerado

| Elemento | Cantidad | Fuente |
|---|---|---|
| Bounded Contexts | 6 (BC01 a BC06) | `documentos/specs/bounded-contexts/` |
| Tablas / campos / FK | 23 / 273 / 35 | `documentos/specs/modelo-de-datos/00-modelo-fisico-vigente.md` |
| Casos de uso | 13 de BC y 5 de interacción entre dominios (CU-CD-03 a 07) | `casos-de-uso/` e `interacciones-entre-dominios/` |
| Criterios de aceptación | Más de 300 (CA-xx), usados como base de las pruebas | Cada CU |
| Mensajes funcionales | Catálogo MSG-xxx | `01-dominio/11-alcances-vigencias-auditoria-mensajes.md` |
| Requisitos no funcionales clave | Offline cifrado, XLSX particionado y asíncrono, 200 operarios concurrentes, auditoría | `requisitos-no-funcionales/` |
| Pantallas (mockup HTML36) | 7 vistas: Gráficos de Control, Ingreso de Resultados, Descarga de Reportes, Gestión de Formularios (listado y creador), Gestión de Servicios (Estructura Maestra, Catálogo Consolidado, Auditoría de Cambios), Configurar Accesos; más indicador de Pendientes offline | `documentos/update/NOVA_APUNTASA_HTML36_...DEMO.html` |

El mockup se usa solo como guía visual. Su lógica es una demo con datos locales y no se toma como especificación: las reglas salen de los md.

### 2.2 Cómo se aplicó la IA (75 %)

- Se asume que el 75 % de las tareas se apoya en IA: DDL, entidades, DTO, endpoints repetitivos, componentes a partir del mockup, pruebas a partir de los criterios de aceptación y documentación.
- En esas tareas se estima un ahorro del 50 %. El 25 % restante no se acelera: decisiones de diseño, revisión del código generado, integración con Seguridad NOVA y la API corporativa, concurrencia, offline y pruebas en entorno real.
- Factor resultante: 1 − 0,75 × 0,5 = **0.625** del esfuerzo tradicional. La columna «Referencia sin IA» es días netos ÷ 0.625.

### 2.3 Contingencia

- Cada hito termina con sus propios días de contingencia (20 % de sus días netos, redondeado hacia arriba). Cubren defectos, imprevistos técnicos y retrabajo por respuestas del equipo funcional.
- Si un hito no usa su contingencia, el siguiente empieza antes. La contingencia no se traslada para agregar alcance nuevo.

### 2.4 Supuestos

1. Un solo desarrollador full-stack, a tiempo completo, con acceso a un asistente de IA de código.
2. Base de datos SQL Server (el diccionario usa `datetime`, `varchar` e índices filtrados). La API es REST con el stack estándar de NOVA; el frontend es una SPA con capacidad PWA para el modo offline. Si el stack cambia, el orden y el alcance se mantienen, pero conviene revisar la fase de preparación.
3. Seguridad NOVA (identidad, roles y capacidades) y la API corporativa de Negocios y Sedes existen y tienen contrato y entorno de pruebas disponibles desde el día 1 del backend.
4. Entornos dev y QA, base de datos y pipeline los provee TI; su gestión no está en esta estimación.
5. El orden es secuencial: primero la BD, luego toda la API y después el frontend, como se pidió.
6. El equipo funcional responde las consultas en 2 días hábiles como máximo.

### 2.5 Fuera del alcance

- Administración de usuarios, roles y permisos (corresponde a Seguridad NOVA).
- Infraestructura, servidores, certificados y monitoreo de plataforma.
- Migración de datos históricos desde otros sistemas.
- Tiempo propio de los usuarios en UAT y capacitación a usuarios finales.
- Cambios de alcance posteriores a la V4.2.0 del documento funcional.

## 3. Detalle por día

Cada fila es un día hábil del único desarrollador. Las referencias (CU, RN, CA, C-xx, P-xx) apuntan a `documentos/specs/`.

## Backend

### Hito B1 — Base técnica y base de datos

Días netos: **10** · Contingencia: **2** · Total del hito: **12 días** (días 1 a 12)

#### Preparación del proyecto backend

| Día | Actividad | Entregable |
|---:|---|---|
| 1 | Estructura de la solución por capas (dominio, aplicación, infraestructura, API) y módulos por BC; convenciones de código, repositorio GitLab, pipeline CI (build + pruebas). | Repositorio y CI operativos |
| 2 | Entornos dev/QA, conexión a BD, log técnico estructurado sin tokens ni contraseñas (RNF-012), plantilla de pruebas unitarias e integración, reglas del asistente de IA apuntando a `documentos/specs/`. | Entorno listo para desarrollar |

#### Creación de la base de datos — 23 tablas · 273 campos · 35 FK — fuente: `00-modelo-fisico-vigente.md`

| Día | Actividad | Entregable |
|---:|---|---|
| 3 | DDL de catálogos y BC01: `cat_estados`, `cat_negocios`, `config_negocios_sedes`, `ms_categorias_proceso`, `ms_procesos`, `ms_equipos`, `cat_tipos_formulario`, `cat_tipos_pregunta`, `cat_unidades_medida` (9 tablas), con PK/FK/UQ, los 6 campos de auditoría y las correcciones C-01, C-02, C-03 y P-01. | Script DDL 1/3 |
| 4 | DDL de BC02: `ms_formularios`, `config_formularios_sedes`, `ms_preguntas`, `config_preguntas_numericas`, `config_preguntas_sedes`, `config_preguntas_opciones` (6 tablas); CHECK de pares de límites y `decimales` IN (0,1,2), índice filtrado de `codigo_variable`, criterio P-02. | Script DDL 2/3 |
| 5 | DDL de BC03 a BC06: `h_inspecciones` (UQ Formulario/Sede + minuto, `version_registro`), `h_respuestas`, `config_usuarios_alcances`, catálogos y tablas de auditoría, `h_acciones_sincronizacion` (UQ `accion_id`, CHECK de `tipo_accion`/`resultado`, C-04). Índices para Reportes y Gráficos. | Script DDL 3/3 |
| 6 | Datos semilla por `codigo` (estados, Tipos de Formulario CTP/CTQ/PRUEBAS/REG_PROD, tipos de Pregunta, unidades, acciones y objetos de auditoría, Negocios HyAP/Omega/Congelado), datos de prueba, migraciones versionadas con rollback y script que verifica 23/273/35 contra el modelo vigente. | BD creada y verificada |

#### Fundación transversal de la API

| Día | Actividad | Entregable |
|---:|---|---|
| 7 | Autenticación con Seguridad NOVA (token, ID de usuario `varchar(100)`), autorización por capacidades de la matriz 5.0.1; el backend revalida siempre (RS-003). | Middleware de seguridad |
| 8 | Servicio transversal de alcance de datos (Administrador integral; Editor y Visualizador por Negocio/Sede/Tipo vigente) y cliente de la API corporativa de Negocios y Sedes, con caché y manejo de indisponibilidad. | Filtro de alcance reutilizable |
| 9 | Infraestructura de auditoría (`h_operaciones_auditoria` + `h_eventos_auditoria`: actor, instante UTC, detalle), catálogo de mensajes MSG-xxx en las respuestas, modelo de error estándar (un error nunca se devuelve como lista vacía). | Auditoría y mensajes comunes |
| 10 | Utilidades: zona America/Lima y normalización al minuto, instantes técnicos en UTC, paginación 10/25/50/100 (25 por defecto), control optimista por versión, idempotencia de solicitudes, OpenAPI base y pruebas unitarias. | Librería común probada |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 11 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B1. Si no se usa, se adelanta el siguiente hito. | Hito B1 cerrado |
| 12 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B1. Si no se usa, se adelanta el siguiente hito. | Hito B1 cerrado |

### Hito B2 — API de configuración (Servicios, Formularios, Accesos)

Días netos: **16** · Contingencia: **4** · Total del hito: **20 días** (días 13 a 32)

#### BC01 — Estructura Operativa — CU-BC01-01/04/05/06/08 · 79 criterios de aceptación

| Día | Actividad | Entregable |
|---:|---|---|
| 13 | API de Negocios (CU-BC01-01): listar, crear, renombrar (histórico de nombres RN-050), inactivar/reactivar sin cascada (RN-028), unicidad normalizada del nombre (P-03), incorporación desde la API corporativa. | Endpoints de Negocios |
| 14 | Relación Negocio–Sede (`config_negocios_sedes`): agregar, quitar e inactivar Sedes de la API corporativa; Sede retirada fuera de filtros; la reincorporación no reactiva asignaciones. | Endpoints de Sedes por Negocio |
| 15 | API de Categorías de Proceso y Procesos (CU-BC01-04/05): alta, edición, estado; padre inmutable desde el primer guardado (RN-047); reactivación de la misma asociación. | Endpoints de Categorías y Procesos |
| 16 | API de Equipos (CU-BC01-06), catálogos de solo lectura (tipos de Formulario, tipos de Pregunta, Unidades de Medida) y guardado o descarte de cambios en lote con auditoría. | Endpoints de Equipos y catálogos |
| 17 | Catálogo consolidado (CU-BC01-08): consulta jerárquica filtrable y paginada. Pruebas de integración de BC01. | BC01 cerrado y probado |

#### BC02 — Gestión de Formularios — CU-BC02-01 · 52 criterios de aceptación (el CU más grande)

| Día | Actividad | Entregable |
|---:|---|---|
| 18 | Cabecera del Formulario (Equipo + Tipo): crear, editar, unicidad nominal entre ACTIVOS; listado con filtros y paginación (SF-04). | CRUD de cabecera |
| 19 | Aplicación por Sede (`config_formularios_sedes`) y regla de un solo Formulario ACTIVO por Equipo + Negocio/Sede + Tipo, también ante solicitudes concurrentes (RN-038, FE-04). | Regla de aplicabilidad única |
| 20 | Preguntas: crear, editar, ordenar, duplicar, eliminar o retirar si ya tienen Respuestas (FE-05); tipos de Pregunta; `codigo_variable` único global (FE-03). | Endpoints de Preguntas |
| 21 | Configuración numérica general: Unidad, decimales, Rango de Valor obligatorio y Especificación opcional; validación de pares y contención Especificación ⊆ Rango. | Configuración numérica |
| 22 | Configuración particular por Sede (`config_preguntas_sedes`): rangos por Sede, quitar la configuración particular (FA-02, FA-03), visibilidad de la Pregunta por Sede. | Configuración por Sede |
| 23 | Opciones de selección (`config_preguntas_opciones`) y su orden; inmutabilidad e histórico de la configuración ya usada (5.0.4, RN-042). | Opciones e histórico |
| 24 | Inactivar/reactivar Formulario (FA-04), modo de solo lectura y exportación XLSX del inventario de Formularios (FA-05). | Estados y exportación |
| 25 | Pruebas de integración de BC02, prueba de concurrencia de aplicabilidad y verificación de los eventos de auditoría. | BC02 cerrado y probado |

#### BC04 — Alcance de Datos — CU-BC04-01 · 23 criterios de aceptación

| Día | Actividad | Entregable |
|---:|---|---|
| 26 | API de alcance: consultar Usuarios (Seguridad NOVA) y sus alcances; registrar combinaciones Negocio/Sede/Tipo con vigencia. | Endpoints de alcance |
| 27 | Vigencias inclusivas sin solapamiento con control concurrente (FE-04), inicio inmutable de una vigencia usada, modificar vigencia (FA-02), auditoría. | Reglas de vigencia |
| 28 | Endpoint de contexto autorizado del Usuario, que usan Ingreso, Reportes, Gráficos y el modo offline. Pruebas de BC04. | BC04 cerrado y probado |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 29 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B2. Si no se usa, se adelanta el siguiente hito. | Hito B2 cerrado |
| 30 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B2. Si no se usa, se adelanta el siguiente hito. | Hito B2 cerrado |
| 31 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B2. Si no se usa, se adelanta el siguiente hito. | Hito B2 cerrado |
| 32 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B2. Si no se usa, se adelanta el siguiente hito. | Hito B2 cerrado |

### Hito B3 — API de operación (Registro, Reportes, Gráficos, Auditoría, Sincronización)

Días netos: **21** · Contingencia: **5** · Total del hito: **26 días** (días 33 a 58)

#### BC03 — Registro de Resultados — CU-CD-03 (47 CA), CU-CD-04, CU-BC03-01/02

| Día | Actividad | Entregable |
|---:|---|---|
| 33 | Resolución del Formulario aplicable por contexto (Equipo, Sede, Tipo) y estructura de captura (Preguntas visibles por Sede y límites efectivos). | Endpoint de formulario aplicable |
| 34 | Crear Inspección (CU-CD-03): unicidad por minuto, solo día actual (RN-041, America/Lima), Formulario activo, alcance vigente. | Alta de Inspección |
| 35 | Guardar Respuestas: validación por tipo, Rango de Valor bloqueante, Especificación que advierte, decimales, copia de los límites aplicados (RN-042). | Guardado de Respuestas |
| 36 | Modificar Inspección (CU-CD-04): control optimista `version_registro`/`version_base`, retiro de Respuesta (P-02), auditoría del cambio. | Modificación de Inspección |
| 37 | Grilla de horas e Inspecciones del día por contexto; Resumen de Datos del Día (CU-BC03-02). | Consultas del día |
| 38 | Pruebas de integración de CU-CD-03 y CU-CD-04. | Registro probado |
| 39 | Pruebas de concurrencia (Inspección duplicada, carrera de modificación) y ajuste de índices. | Registro robusto ante concurrencia |

#### Reportes y exportación — CU-BC03-03, CU-CD-06 (20 CA), 8.4.2

| Día | Actividad | Entregable |
|---:|---|---|
| 40 | Consulta de Resultados con filtros, columnas definidas (Fecha … Unidad), alcance y paginación en servidor. | Endpoint de Reportes |
| 41 | Exportación XLSX por streaming con partición en hojas de 1 048 575 filas y hoja de contexto (filtros y fecha de generación). | Exportación XLSX |
| 42 | Exportación extensa como tarea asíncrona con progreso, reintento y descarga final; auditoría de la descarga (actor, filtros, cantidad). | Exportación asíncrona |
| 43 | Pruebas de reconciliación (cantidad y valores frente al conjunto filtrado) y de volumen. | Reportes probados |

#### Gráficos de control — CU-BC03-04, CU-CD-07 (22 CA)

| Día | Actividad | Entregable |
|---:|---|---|
| 44 | Endpoint de la serie numérica por Pregunta, contexto y período, sin mezclar unidades ni contextos. | Endpoint de serie |
| 45 | Cálculos: media y desviación muestral (equivalentes a AVERAGE/STDEVA), segmentos A/B/C (μ±s, ±2s, ±3s), CV sin redondeo intermedio, casos con 0 o 1 observación y media 0; detalle paginado. | Motor estadístico |
| 46 | Pruebas con conjuntos de referencia comparados con Excel. | Gráficos probados |

#### BC05 — Auditoría funcional — CU-BC05-02 (11 CA)

| Día | Actividad | Entregable |
|---:|---|---|
| 47 | API de consulta de la auditoría de cambios de maestros: filtros, paginación y detalle por evento. | Endpoint de auditoría |
| 48 | Revisión de la cobertura de auditoría en todos los BC (RNF-005) y pruebas de BC05. | Auditoría completa |

#### BC06 — Sincronización offline — CU-CD-05 (14 CA), CU-BC06-02 (21 CA)

| Día | Actividad | Entregable |
|---:|---|---|
| 49 | Endpoint de recepción de acciones offline en lote: `accion_id` idempotente (DUPLICADA solo como respuesta), `secuencia_dispositivo` y orden. | Recepción idempotente |
| 50 | Aplicación de CREAR/MODIFICAR/RETIRAR/DESCARTAR reutilizando los servicios de BC03, con revalidación de sesión, permisos, alcance y Formulario activo. | Aplicación de acciones |
| 51 | Conflictos: `version_base` contra `version_registro`, empate entre dispositivos, reloj alterado; rechazos con motivo (C-04) y evidencia. | Gestión de conflictos |
| 52 | Consulta de estado y rechazos para revisión y descarte; endpoint de refresco del contexto offline (cada 24 h). | Revisión de rechazos |
| 53 | Pruebas: reintento, acciones fuera de orden, pérdida de red simulada. | Sincronización probada |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 54 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B3. Si no se usa, se adelanta el siguiente hito. | Hito B3 cerrado |
| 55 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B3. Si no se usa, se adelanta el siguiente hito. | Hito B3 cerrado |
| 56 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B3. Si no se usa, se adelanta el siguiente hito. | Hito B3 cerrado |
| 57 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B3. Si no se usa, se adelanta el siguiente hito. | Hito B3 cerrado |
| 58 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B3. Si no se usa, se adelanta el siguiente hito. | Hito B3 cerrado |

### Hito B4 — Calidad y entrega del backend

Días netos: **4** · Contingencia: **1** · Total del hito: **5 días** (días 59 a 63)

#### Cierre del backend

| Día | Actividad | Entregable |
|---:|---|---|
| 59 | Revisión integral contra la matriz de reglas (RN), las restricciones de servicio de 7.3.7 y la trazabilidad de criterios de aceptación. | Matriz de cobertura |
| 60 | Prueba de carga preliminar (200 operarios simulados: captura, guardado, consulta, sincronización) y optimización de consultas e índices. | Informe de carga preliminar |
| 61 | Seguridad: autorización por endpoint, logs sin tokens, validación de entradas; OpenAPI completa. | Contrato de API documentado |
| 62 | Despliegue del backend en QA, pruebas de humo y entrega del contrato de la API para el frontend. | Backend en QA |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 63 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito B4. Si no se usa, se adelanta el siguiente hito. | Hito B4 cerrado |

## Frontend

### Hito F1 — Base del frontend

Días netos: **5** · Contingencia: **1** · Total del hito: **6 días** (días 64 a 69)

#### Preparación y sistema visual — Guía visual: mockup HTML36 (solo aspecto, no lógica)

| Día | Actividad | Entregable |
|---:|---|---|
| 64 | Proyecto SPA con capacidad PWA, estructura por módulos (las 7 vistas del mockup), rutas, linters y CI. | Proyecto frontend |
| 65 | Sistema visual tomado del mockup: tokens (colores, tipografía), layout con menú lateral y cabecera, breakpoints responsive. | Layout base |
| 66 | Componentes base: tabla paginada (10/25/50/100), filtros de selección múltiple, modales, confirmaciones, toasts, banners y paneles de estado (vacío, error, cargando). | Librería de componentes |
| 67 | Integración con Seguridad NOVA (sesión), cliente de la API, guardas por capacidad, manejo de errores con los textos MSG-xxx. | Seguridad y API en el cliente |
| 68 | Utilidades: fechas America/Lima, formato de decimales, bloqueo de doble envío, indicador de operación en curso. | Utilidades comunes |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 69 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F1. Si no se usa, se adelanta el siguiente hito. | Hito F1 cerrado |

### Hito F2 — Pantallas de configuración

Días netos: **18** · Contingencia: **4** · Total del hito: **22 días** (días 70 a 91)

#### Gestión de Servicios — Estructura Maestra · Catálogo Consolidado · Auditoría de Cambios

| Día | Actividad | Entregable |
|---:|---|---|
| 70 | Estructura Maestra: árbol Negocio → Categoría → Proceso → Equipo con estados. | Vista de estructura |
| 71 | Altas y edición de nombre por nivel (Agregar), validaciones y mensajes. | Altas y edición |
| 72 | Inactivar/reactivar según reglas de descendientes y ancestros; guardar o descartar cambios en lote; aviso de cambios sin guardar. | Estados y guardado en lote |
| 73 | Configurar Sedes por Negocio (agregar y quitar Sedes de la API corporativa). | Sedes por Negocio |
| 74 | Catálogo Consolidado con filtros múltiples, resumen de filtros y paginación. | Catálogo consolidado |
| 75 | Auditoría de Cambios (consulta, filtros, detalle) y vista móvil. | Vista de auditoría |

#### Configurar Accesos

| Día | Actividad | Entregable |
|---:|---|---|
| 76 | Lista y búsqueda de Usuarios; panel con el alcance actual. | Vista de usuarios |
| 77 | Editor de alcance: combinaciones Negocio/Sede/Tipo, vigencias y validación de solapamiento. | Editor de alcance |
| 78 | Confirmación de guardado, errores de concurrencia y responsive. | Accesos terminado |

#### Gestión de Formularios — Listado y creador de Formularios

| Día | Actividad | Entregable |
|---:|---|---|
| 79 | Listado de Formularios con filtros, paginación, tarjetas móviles y exportación. | Listado |
| 80 | Creador: cabecera (Negocio, Categoría, Proceso, Equipo, Tipo) y Sedes aplicables. | Cabecera del creador |
| 81 | Tarjetas de Pregunta: añadir, tipo, renumerar, duplicar, eliminar, generar preguntas. | Edición de Preguntas |
| 82 | Configuración numérica: unidad, decimales, Rango de Valor y Especificación generales con validación en vivo. | Rangos generales |
| 83 | Rangos particulares por Sede (panel de rangos; al quitar la Sede vuelve a los valores generales). | Rangos por Sede |
| 84 | Opciones de selección y visibilidad por Sede (ocultar Pregunta por Sede). | Opciones y visibilidad |
| 85 | Abrir un Formulario existente: edición o solo lectura si ya tiene Respuestas; inactivar/reactivar. | Edición y estados |
| 86 | Finalizar Formulario: validación integral, guardado y manejo del conflicto de aplicabilidad. | Guardado del Formulario |
| 87 | Pruebas de componentes y del flujo completo del creador. | Formularios probado |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 88 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F2. Si no se usa, se adelanta el siguiente hito. | Hito F2 cerrado |
| 89 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F2. Si no se usa, se adelanta el siguiente hito. | Hito F2 cerrado |
| 90 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F2. Si no se usa, se adelanta el siguiente hito. | Hito F2 cerrado |
| 91 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F2. Si no se usa, se adelanta el siguiente hito. | Hito F2 cerrado |

### Hito F3 — Pantallas de operación

Días netos: **21** · Contingencia: **5** · Total del hito: **26 días** (días 92 a 117)

#### Ingreso de Resultados — Pantalla principal del operario

| Día | Actividad | Entregable |
|---:|---|---|
| 92 | Selección de contexto según alcance: Negocio, Sede, Categoría, Procesos y Equipos. | Selector de contexto |
| 93 | Pestañas por Tipo de Formulario disponible (CTP, CTQ, PRUEBAS, REG_PROD) y resolución del Formulario aplicable. | Pestañas por tipo |
| 94 | Grilla de horas, modal Nueva Inspección (fecha y hora al minuto, solo día actual), carga de una Inspección para editarla. | Grilla e Inspección |
| 95 | Render de variables por tipo (numérica, texto, selección) con unidad y límites. | Formulario de captura |
| 96 | Validación en vivo (rango bloqueante, especificación que advierte, decimales), guardar y modificar con control de versión. | Guardado de resultados |
| 97 | Resumen de Datos del Día (modal con navegación). | Resumen del día |
| 98 | Responsive para planta (tablet y móvil) y pruebas del flujo. | Ingreso terminado |

#### Modo offline (PWA) — 8.4.1 · CU-BC06-02

| Día | Actividad | Entregable |
|---:|---|---|
| 99 | Service worker y caché de la aplicación para operar sin red. | App disponible sin red |
| 100 | Almacenamiento local cifrado y separado por Usuario (IndexedDB), bloqueado al cerrar sesión. | Almacén local seguro |
| 101 | Cola de acciones con `accion_id`, secuencia por dispositivo y `version_base`; límite de 500 y mensaje «No se pudo guardar en este dispositivo». | Cola offline |
| 102 | Caché del contexto autorizado (Negocios, Sedes, Tipos, Formularios, alcance), refrescado al reconectar y cada 24 h. | Contexto offline |
| 103 | Sincronización automática al reconectar: revalidar sesión, envío ordenado, reintentos, indicador de Pendientes. | Sincronización automática |
| 104 | Revisión de acciones rechazadas (ver detalle, corregir o descartar) y modificación después de un guardado local. | Gestión de rechazos |
| 105 | Pruebas de los escenarios de 8.4.4: pérdida de red, reintento, fuera de orden, cambio de Usuario, cierre de sesión. | Offline probado |

#### Descarga de Reportes

| Día | Actividad | Entregable |
|---:|---|---|
| 106 | Filtros con validación de fechas, tabla paginada en servidor, tarjetas móviles. | Consulta de reportes |
| 107 | Descargar Excel como tarea con progreso, reintento y descarga final. | Descarga XLSX |
| 108 | Pruebas y estados (sin coincidencias frente a error). | Reportes terminado |

#### Gráficos de Control

| Día | Actividad | Entregable |
|---:|---|---|
| 109 | Filtros jerárquicos, período y selección de la Pregunta numérica. | Filtros de gráficos |
| 110 | Gráfico de control: serie, media, segmentos A/B/C y especificación. | Gráfico |
| 111 | Métricas (μ, s, CV), casos con 0 o 1 observación, modal de detalle con tabla paginada. | Métricas y detalle |
| 112 | Responsive del gráfico y pruebas con conjuntos de referencia. | Gráficos terminado |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 113 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F3. Si no se usa, se adelanta el siguiente hito. | Hito F3 cerrado |
| 114 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F3. Si no se usa, se adelanta el siguiente hito. | Hito F3 cerrado |
| 115 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F3. Si no se usa, se adelanta el siguiente hito. | Hito F3 cerrado |
| 116 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F3. Si no se usa, se adelanta el siguiente hito. | Hito F3 cerrado |
| 117 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F3. Si no se usa, se adelanta el siguiente hito. | Hito F3 cerrado |

### Hito F4 — Calidad y cierre del frontend

Días netos: **8** · Contingencia: **2** · Total del hito: **10 días** (días 118 a 127)

#### Responsive y experiencia de uso — RNF-001, RNF-002

| Día | Actividad | Entregable |
|---:|---|---|
| 118 | Revisión responsive de todas las vistas (filtros en panel, tablas convertidas en tarjetas). | Responsive validado |
| 119 | Accesibilidad básica, textos MSG literales y estados vacío/carga/error consistentes. | UX consistente |
| 120 | Ajustes visuales contra el mockup y rendimiento (carga diferida, tamaño del bundle). | Frontend optimizado |

#### Pruebas integrales

| Día | Actividad | Entregable |
|---:|---|---|
| 121 | Pruebas E2E del flujo completo: configurar → asignar alcance → registrar → reportar → graficar (parte 1). | E2E 1/2 |
| 122 | Pruebas E2E (parte 2) por rol: Administrador, Editor y Visualizador. | E2E 2/2 |
| 123 | Pruebas offline E2E en dispositivo real. | Offline validado en campo |
| 124 | Corrección de defectos. | Defectos corregidos |
| 125 | Regresión completa. | Frontend listo para UAT |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 126 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F4. Si no se usa, se adelanta el siguiente hito. | Hito F4 cerrado |
| 127 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito F4. Si no se usa, se adelanta el siguiente hito. | Hito F4 cerrado |

## Cierre

### Hito C1 — Pruebas de aceptación y paso a producción

Días netos: **4** · Contingencia: **1** · Total del hito: **5 días** (días 128 a 132)

#### Cierre del proyecto

| Día | Actividad | Entregable |
|---:|---|---|
| 128 | Prueba de capacidad con 200 operarios simultáneos de extremo a extremo (8.4.5). | Informe de capacidad |
| 129 | Corrección de hallazgos de rendimiento. | Rendimiento ajustado |
| 130 | Soporte de UAT con el equipo funcional y corrección de observaciones. | Acta de UAT |
| 131 | Despliegue a producción (scripts de BD, configuración), manual técnico y traspaso. | Sistema en producción |

#### Contingencia del hito

| Día | Actividad | Entregable |
|---:|---|---|
| 132 | Reserva para defectos, ajustes por respuestas del equipo funcional y retrabajo del hito C1. Si no se usa, se adelanta el siguiente hito. | Hito C1 cerrado |

## 4. Riesgos que pueden mover la estimación

| Riesgo | Impacto | Mitigación |
|---|---|---|
| OBS-N05 sin decisión: RN-041 cierra el día a las 00:00 sin corrección posterior | Retrabajo en Registro (backend) e Ingreso (frontend) | Confirmar con el Owner antes del hito B3 |
| Pendientes P-01 a P-03 (tipo de IDs de origen, Respuesta retirada, unicidad del nombre de Negocio) | Cambios de DDL y validaciones | Se usa el criterio provisional del modelo vigente; confirmar antes del hito B2 |
| Contrato de Seguridad NOVA o de la API corporativa no disponible a tiempo | Bloquea la fundación (B1) y el offline (F3) | Trabajar con simuladores (mocks) y fijar el contrato antes del día 7 |
| Modo offline cifrado (PWA) en dispositivos de planta | Es la parte de mayor incertidumbre técnica | Prueba de concepto temprana en el dispositivo real dentro del hito F1 si es posible |
| Prueba de capacidad de 200 operarios en un entorno distinto al de producción | Resultados no representativos | Pedir a TI un entorno QA dimensionado como producción |
| Frontend después de todo el backend | Los defectos de integración aparecen tarde | Contrato OpenAPI completo al cierre del backend (día de despliegue en QA) y pruebas de contrato |

## 5. Hitos y entregables

| Hito | Entregable principal | Termina en el día |
|---|---|---:|
| B1 | Base técnica y base de datos | 12 |
| B2 | API de configuración (Servicios, Formularios, Accesos) | 32 |
| B3 | API de operación (Registro, Reportes, Gráficos, Auditoría, Sincronización) | 58 |
| B4 | Calidad y entrega del backend | 63 |
| F1 | Base del frontend | 69 |
| F2 | Pantallas de configuración | 91 |
| F3 | Pantallas de operación | 117 |
| F4 | Calidad y cierre del frontend | 127 |
| C1 | Pruebas de aceptación y paso a producción | 132 |
