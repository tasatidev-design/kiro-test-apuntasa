---
titulo: "Estimación v2 — ajustada a los blueprints y a desarrollo 100 % con IA"
tipo: estimacion
version: 2
fecha: 2026-11-30
fuente: documentos/specs (Documento Funcional V4.2.0), mockup HTML36, BLUEPRINT_ARQUITECTURA_BACKEND_PYTHON.md y BLUEPRINT_ARQUITECTURA_FRONTEND.md
---
# Estimación v2 — NOVA APUNTASA

> **Histórico (v2).** Reemplazada por [estimacion-desarrollo-modulo-apuntasa.md](estimacion-desarrollo-modulo-apuntasa.md).
>
> Reemplaza a la v1 ([estimacion-desarrollo-apuntasa.md](estimacion-desarrollo-apuntasa.md)), que se conserva como histórico. El índice de versiones está en [README.md](README.md).

## 1. Conclusión

**Con un solo desarrollador, el alcance completo del documento funcional no cabe en 40 días.** Aun con el 100 % del código escrito por IA, un desarrollador casi senior, los proyectos de referencia como punto de partida y **sin ningún día de contingencia**, el trabajo suma **66 días hábiles** (3,3 meses de 20 días). No es un problema de esfuerzo ni de voluntad: es capacidad física. Faltan 26 días, y la IA no los recupera, porque lo que queda no es escribir código sino revisarlo, integrarlo y probarlo contra más de 300 criterios de aceptación.

Llegar a 2 meses sí es posible, pero cambiando una de dos cosas:

| Opción | Equipo | Alcance | Duración | Comentario |
|---|---|---|---:|---|
| **A. Alcance completo, 1 desarrollador** | 1 full-stack | 100 % | **66 días** | Plan realista con el equipo actual. Detalle día por día en la sección 5. |
| **B. Alcance completo en 2 meses** | 2 (backend + frontend) | 100 % | **40 días** | Única forma de cumplir el objetivo del LT sin recortar alcance. Trabajo en paralelo con contrato OpenAPI primero. Sin holgura. Sección 6. |
| **C. Entrega por fases, 1 desarrollador** | 1 full-stack | Fase 1 ≈ 60 % | **40 días** + 26 días | La Fase 1 llega a UAT en 40 días con configuración y registro en línea. Reportes, Gráficos, Auditoría y offline quedan para la Fase 2. Sección 7. |

**Recomendación:** la opción B si se puede sumar un segundo desarrollador desde el día 1. Si no, la C, para tener algo en UAT a los 2 meses, sabiendo que el producto completo llega a los 66 días.

## 2. Qué cambió respecto de la v1

| Área | v1: días netos (sin contingencia) | v2: días | Diferencia |
|---|---:|---:|---:|
| Backend (BD + API) | 51 | 30 | −21 |
| Frontend | 52 | 33 | −19 |
| Cierre | 4 | 3 | −1 |
| **Total** | **107** | **66** | **−41 (38 %)** |
| Contingencia | 25 | 0 | Retirada a pedido |
| **Total con contingencia** | **132** | **66** | |

Motivos del recorte:

1. **IA al 100 %**: la IA genera todo el código y las pruebas. En la v1 se asumía 75 % con un ahorro del 50 %.
2. **Desarrollador casi senior**: revisa y corrige rápido lo que genera la IA.
3. **Proyectos de referencia**: el shared kernel del backend (JWT, `require_permission`, envelope de error, `DatabaseHelper`, catálogos, auditoría, circuit breaker, pipeline, Dockerfile) y el `core/` del frontend (sesión, interceptores, layout, componentes base) se copian. La preparación y las piezas transversales bajan de 10 a 6 días en backend y de 5 a 3 en frontend.
4. **Patrones repetibles**: los cuatro maestros de BC01 comparten un agregado jerárquico, y las pantallas comparten tabla, filtros y diálogos. La IA rinde más en lo repetitivo.
5. **Sin contingencia**: retirada como se pidió. Ver la advertencia de la sección 8.

## 3. Por qué 40 días con un desarrollador no alcanzan

### 3.1 La cuenta de horas

| Concepto | Valor |
|---|---|
| Horas productivas por día (de 8 h; el resto se va en reuniones, consultas al funcional y esperas de pipeline) | 6.5 h |
| Capacidad en 40 días | **260 h** |
| Trabajo del alcance completo, ya comprimido con IA (66 días) | **429 h** |
| Diferencia | **169 h ≈ 26 días** |

### 3.2 El tamaño real del producto

| Elemento | Cantidad |
|---|---|
| Tablas / campos / FK | 23 / 273 / 35 |
| Endpoints de API (aprox.) | ~70, cada uno con caso de uso, puerto, repositorio SQL escrito a mano (el blueprint prohíbe ORM), controlador, DTO, pruebas unitarias, de integración y fila en la matriz de autorización |
| Criterios de aceptación a demostrar | Más de 300 |
| Pantallas | 7 vistas, entre ellas un creador de Formularios con configuración por Sede y la captura de resultados en planta |
| Requisitos especiales | Offline cifrado por Usuario con cola de 500 acciones, XLSX asíncrono particionado, 200 operarios simultáneos, auditoría con outbox |

### 3.3 Lo que exige el blueprint y la IA no elimina

Los blueprints fijan una Definition of Done por MR que no es negociable. La IA escribe estas piezas, pero alguien tiene que leerlas, ejecutarlas y dejar el pipeline en verde:

- **Backend:** mypy estricto, cobertura ≥ 90 % en dominio y aplicación, integración contra SQL Server real en contenedor, pruebas de contrato contra el DDL y los seeds, suite de arquitectura bloqueante, matriz de autorización ruta × rol, pruebas de seguridad (JWT, CSRF, inyección), specs `requirements/design/tasks` por feature.
- **Frontend:** TypeScript estricto sin `any`, ESLint con boundaries, tipos generados del OpenAPI, pruebas de componente por estado, integración con MSW, E2E y accesibilidad (axe) con Playwright, presupuestos de bundle.
- **Offline:** el blueprint frontend no lo contempla y exige el token solo en memoria. Hay que diseñar (ADR) cómo se cifra y desbloquea la captura local sin violar esa regla, y probarlo en dispositivos reales. Ningún asistente de IA resuelve eso sin pruebas en campo.

**La IA acelera la escritura del código, no la verificación de que cumple el documento funcional.** Esa verificación (revisar, ejecutar, depurar la integración, esperar el pipeline, aclarar dudas con el funcional) es al menos el 40 % del trabajo de un desarrollador y no se comprime con más IA. No vamos a hacer magia: con un solo desarrollador, comprometer 40 días para todo significa entregar sin pruebas o sin cumplir el blueprint, y eso se paga después en producción.

### 3.4 La v2 ya es agresiva

- Cada maestro de BC01 en menos de un día con pruebas, el motor de gráficos en un día, el creador de Formularios en seis.
- Cero días para imprevistos: un bloqueo de un día (entorno, contrato de Seguridad NOVA, respuesta del funcional) mueve la fecha final un día.

## 4. Supuestos

1. Stack definido por los blueprints: **FastAPI + SQL Server (pyodbc, sin ORM, Flyway)** y **Angular 21 (standalone, zoneless, signals, Tailwind 4)**, con la Parte III como estándar.
2. `tasa-security-api` y `tasa-security-app` están accesibles para copiar el shared kernel y el `core/`. Las brechas P0 de sus hojas de ruta se corrigen en la copia, no en el proyecto original.
3. Seguridad NOVA emite el JWT que consume APUNTASA (APUNTASA no tiene login propio) y la API corporativa de Negocios y Sedes tiene contrato y entorno de pruebas desde el día 1.
4. Entornos, pipelines base, Key Vault y SQL Server de QA los provee TI.
5. Las decisiones pendientes (OBS-N05 y P-01 a P-03) se confirman antes del día en que se construye el módulo afectado; si no, se usa el criterio provisional del modelo vigente.
6. Jornada de 8 h con 6,5 h productivas; meses de 20 días hábiles; sin feriados.

## 5. Opción A — 1 desarrollador, alcance completo (66 días)

El orden es el pedido: base de datos, luego toda la API y después el frontend.

### 5.1 Backend — 30 días (días 1 a 30)

#### Backend · Proyecto base (2 días)

| Día | Actividad |
|---:|---|
| 1 | Crear `apuntasa-api` con la estructura de la Parte III del blueprint backend: `src/apuntasa/` con el shared kernel copiado de `tasa-security-api` (envelope de error, `DatabaseHelper` y unit of work, `CatalogResolver`, validación JWT RS256, `require_permission`, sanitizador de logs, circuit breaker); `pyproject.toml` único con ruff, mypy strict, import-linter y la suite de arquitectura trinquete. |
| 2 | Pipeline GitLab (calidad, pruebas, seguridad con pip-audit, bandit y gitleaks; build y despliegue), Dockerfile no-root, SQL Server en contenedor para integración y `CLAUDE.md` con el prompt del blueprint apuntando a `documentos/specs/`. |

#### Backend · Base de datos (2 días)

| Día | Actividad |
|---:|---|
| 3 | Migraciones Flyway V001–V003 con las 23 tablas: PK, FK, UQ, CHECK, índices filtrados y auditoría según `00-modelo-fisico-vigente.md` (correcciones C-01 a C-04, criterios P-01 a P-03). |
| 4 | Seeds idempotentes de catálogos por `codigo` y Negocios iniciales; `TableNames` y constantes de catálogo; pruebas de contrato contra el DDL y los seeds (23 tablas, 273 campos, 35 FK). |

#### Backend · Piezas transversales (2 días)

| Día | Actividad |
|---:|---|
| 5 | Puerto de alcance de datos (Administrador integral; Editor y Visualizador por Negocio/Sede/Tipo vigente) y matriz de capacidades 5.0.1 en `require_permission`; adaptador de la API corporativa de Negocios y Sedes con caché y circuit breaker. |
| 6 | Auditoría con outbox (`h_operaciones_auditoria`, `h_eventos_auditoria`), mensajes MSG-xxx en el envelope, utilidades America/Lima y minuto, `Page<T>`, control optimista e idempotencia; pruebas unitarias. |

#### Backend · BC01 Estructura Operativa (3 días)

| Día | Actividad |
|---:|---|
| 7 | Contexto `estructura_operativa`: agregado de maestro jerárquico reutilizable (crear, renombrar con histórico RN-050, inactivar/reactivar RN-028, padre inmutable RN-047) aplicado a Negocios (CU-BC01-01) y Categorías (CU-BC01-04). |
| 8 | Procesos y Equipos (CU-BC01-05/06) con el mismo patrón; relación Negocio–Sede (`config_negocios_sedes`); unicidad normalizada (P-03). |
| 9 | Catálogos de solo lectura, guardado o descarte en lote, catálogo consolidado como read model (CU-BC01-08); pruebas de integración y filas de la matriz de autorización. |

#### Backend · BC02 Gestión de Formularios (5 días)

| Día | Actividad |
|---:|---|
| 10 | Contexto `gestion_formularios`: cabecera, aplicación por Sede y un solo Formulario ACTIVO por Equipo + Negocio/Sede + Tipo con control concurrente (RN-038). |
| 11 | Preguntas: alta, edición, orden, duplicar, eliminar o retirar si ya tienen Respuestas (FE-05); `codigo_variable` único global. |
| 12 | Configuración numérica general y por Sede (Rango de Valor, Especificación, decimales, contención), visibilidad por Sede y quitar configuración particular. |
| 13 | Opciones de selección, inmutabilidad e histórico de la configuración usada (RN-042), inactivar/reactivar, solo lectura, listado (read model) y exportación XLSX del inventario. |
| 14 | Pruebas de integración y de concurrencia sobre SQL Server real que cubren los 52 criterios de aceptación. |

#### Backend · BC04 Alcance de Datos (2 días)

| Día | Actividad |
|---:|---|
| 15 | Contexto `alcance_datos`: alcances por Usuario con vigencias inclusivas sin solapamiento (también ante concurrencia), inicio inmutable, modificación de vigencia y auditoría. |
| 16 | Endpoint de contexto autorizado (lo usan Ingreso, Reportes, Gráficos y el modo offline); pruebas de los 23 criterios. |

#### Backend · BC03 Registro de Resultados (4 días)

| Día | Actividad |
|---:|---|
| 17 | Contexto `registro_resultados`: Formulario aplicable por contexto y estructura de captura con visibilidad y límites efectivos por Sede. |
| 18 | Crear Inspección (CU-CD-03): unicidad por minuto, día actual RN-041, Formulario activo y alcance; guardar Respuestas con Rango bloqueante, Especificación que advierte y copia de límites (RN-042). |
| 19 | Modificar Inspección (CU-CD-04) con `version_registro`/`version_base` y retiro de Respuesta (P-02); grilla de horas y Resumen del Día (CU-BC03-02). |
| 20 | Pruebas de integración (47 criterios de CU-CD-03) y de concurrencia (Inspección duplicada, carrera de modificación). |

#### Backend · Reportes y exportación (3 días)

| Día | Actividad |
|---:|---|
| 21 | Read model de Reportes (CU-BC03-03, CU-CD-06): filtros, columnas definidas, alcance y paginación en servidor. |
| 22 | Exportación XLSX por streaming en hojas de 1 048 575 filas, como tarea asíncrona con progreso; auditoría de la descarga. |
| 23 | Pruebas de reconciliación (cantidad y valores) y de volumen. |

#### Backend · Gráficos de control (1 día)

| Día | Actividad |
|---:|---|
| 24 | Serie numérica y cálculo estadístico (media, desviación tipo STDEVA, segmentos A/B/C, CV, casos de 0 o 1 observación y media 0), detalle paginado; pruebas con datos comparados contra Excel (CU-CD-07). |

#### Backend · BC05 Auditoría (1 día)

| Día | Actividad |
|---:|---|
| 25 | Consulta de auditoría de maestros (CU-BC05-02) y verificación de que todo caso de uso que escribe deja auditoría (RNF-005). |

#### Backend · BC06 Sincronización offline (3 días)

| Día | Actividad |
|---:|---|
| 26 | Contexto `sincronizacion_offline`: recepción en lote idempotente por `accion_id` (DUPLICADA solo como respuesta), `secuencia_dispositivo` y orden. |
| 27 | Aplicación de CREAR/MODIFICAR/RETIRAR/DESCARTAR mediante un puerto hacia `registro_resultados`, revalidando sesión, permiso, alcance y Formulario activo; conflictos por versión y empate entre dispositivos; rechazos con motivo (C-04). |
| 28 | Consulta de rechazos para revisión o descarte y refresco del contexto offline; pruebas de reintento, desorden y pérdida de red. |

#### Backend · Cierre (2 días)

| Día | Actividad |
|---:|---|
| 29 | Matriz de autorización completa (ruta × rol), pruebas de seguridad del §19.2 del blueprint y revisión de las restricciones de servicio de 7.3.7. |
| 30 | OpenAPI versionado, colección Postman ejecutable con Newman, despliegue en QA y E2E posdespliegue. |

### 5.2 Frontend — 33 días (días 31 a 63)

#### Frontend · Proyecto base (3 días)

| Día | Actividad |
|---:|---|
| 31 | Crear `apuntasa-app` con la estructura de la Parte III del blueprint frontend: Angular 21 standalone, zoneless y signals, `core/` (sesión, interceptores, `parseApiError`, `Page<T>`, layout) a partir de `tasa-security-app` ya corregido; ESLint con boundaries, Prettier y CI. ADR: nginx estático en lugar de BFF (más simple y compatible con el modo offline). |
| 32 | Design tokens y shell tomados del mockup HTML36 (menú lateral con las 7 opciones, cabecera, responsive) con Tailwind 4. |
| 33 | `shared/ui`: tabla paginada (10/25/50/100), filtros de selección múltiple, diálogo accesible, toasts, banners y paneles de estado; catálogo de mensajes por feature; tipos generados desde el OpenAPI. |

#### Frontend · Gestión de Servicios (4 días)

| Día | Actividad |
|---:|---|
| 34 | Feature `servicios`: Estructura Maestra (árbol Negocio → Categoría → Proceso → Equipo) con facade y estados. |
| 35 | Altas, edición de nombre, inactivar/reactivar según reglas, guardar o descartar en lote y aviso de cambios sin guardar. |
| 36 | Sedes por Negocio y Catálogo Consolidado con filtros múltiples. |
| 37 | Auditoría de Cambios; pruebas de componente y de integración con MSW. |

#### Frontend · Configurar Accesos (2 días)

| Día | Actividad |
|---:|---|
| 38 | Feature `accesos`: lista de Usuarios, alcance actual y editor de combinaciones Negocio/Sede/Tipo con vigencias. |
| 39 | Confirmación, errores de solapamiento y concurrencia, responsive y pruebas. |

#### Frontend · Gestión de Formularios (6 días)

| Día | Actividad |
|---:|---|
| 40 | Feature `formularios`: listado con filtros, paginación, tarjetas móviles y exportación. |
| 41 | Creador: cabecera y Sedes aplicables. |
| 42 | Tarjetas de Pregunta: añadir, cambiar tipo, renumerar, duplicar y eliminar. |
| 43 | Configuración numérica general y por Sede con validación en vivo. |
| 44 | Opciones, visibilidad por Sede, abrir un Formulario existente en edición o solo lectura, inactivar/reactivar. |
| 45 | Finalizar (validación integral y conflicto de aplicabilidad) y pruebas del flujo completo. |

#### Frontend · Ingreso de Resultados (5 días)

| Día | Actividad |
|---:|---|
| 46 | Feature `ingreso`: selección de contexto según el alcance y pestañas por Tipo de Formulario. |
| 47 | Grilla de horas, Nueva Inspección (al minuto, solo día actual) y carga de una Inspección para editarla. |
| 48 | Variables por tipo con unidad y límites; validación en vivo (Rango bloquea, Especificación advierte). |
| 49 | Guardar y modificar con control de versión; Resumen de Datos del Día. |
| 50 | Responsive para tablet y móvil de planta y pruebas del flujo. |

#### Frontend · Modo offline (5 días)

| Día | Actividad |
|---:|---|
| 51 | ADR del modo offline (convivencia con el token solo en memoria que exige el blueprint y la clave de cifrado por Usuario); service worker de Angular para el shell. |
| 52 | IndexedDB cifrado por Usuario y bloqueado al cerrar sesión; cola con `accion_id`, secuencia y `version_base`; límite de 500 acciones. |
| 53 | Caché del contexto autorizado (refresco al reconectar y cada 24 h) y sincronización automática con revalidación de sesión e indicador de Pendientes. |
| 54 | Revisión de rechazados (corregir o descartar) y modificación después de un guardado local. |
| 55 | Pruebas de los escenarios de 8.4.4 en un dispositivo real. |

#### Frontend · Descarga de Reportes (2 días)

| Día | Actividad |
|---:|---|
| 56 | Feature `reportes`: filtros, tabla paginada en servidor y tarjetas móviles. |
| 57 | Descarga XLSX con progreso y reintento; estados «sin coincidencias» y «error» diferenciados; pruebas. |

#### Frontend · Gráficos de Control (2 días)

| Día | Actividad |
|---:|---|
| 58 | Feature `graficos`: filtros y gráfico de control con la librería cargada por `import()` dinámico (serie, media, segmentos A/B/C, especificación). |
| 59 | Métricas μ, s y CV, casos de 0 o 1 observación, modal de detalle; pruebas con datos de referencia. |

#### Frontend · Cierre (4 días)

| Día | Actividad |
|---:|---|
| 60 | Revisión responsive de todas las vistas y presupuestos de bundle. |
| 61 | Accesibilidad (axe sin violaciones serious/critical) y textos MSG literales. |
| 62 | E2E con Playwright de los flujos críticos por rol y de seguridad (sesión, respuesta 403). |
| 63 | Corrección de defectos y regresión. |

### 5.3 Cierre — 3 días (días 64 a 66)

#### Cierre del proyecto (3 días)

| Día | Actividad |
|---:|---|
| 64 | Prueba de capacidad con 200 operarios simultáneos (k6 o Locust) y corrección de hallazgos. |
| 65 | Soporte de UAT con el equipo funcional. |
| 66 | Despliegue a producción con Flyway y traspaso. |

## 6. Opción B — 2 desarrolladores en paralelo, alcance completo (40 días)

Cómo se logra:

- **Contrato primero:** el desarrollador backend publica el OpenAPI de cada bloque antes de implementarlo (días 3 y 18). El frontend avanza contra ese contrato con MSW, que el blueprint ya exige para las pruebas de integración.
- **Integración en dos cortes:** los días 16–17 y 32–33 el frontend pasa de MSW al backend real.
- **El backend termina el día 32** y luego da soporte a la integración, prepara la prueba de capacidad y corre el DAST.
- **Sin holgura:** el plan suma exactamente 40 días. Cualquier bloqueo mueve la fecha.

| Día | Desarrollador backend | Desarrollador frontend |
|---:|---|---|
| 1 | Proyecto base: Crear `apuntasa-api` con la estructura de la Parte III del blueprint backend: `src/apuntasa/` con el shared kernel copiado de `tasa-security-api` (envelope de error, `DatabaseHelper` y unit of work, `CatalogResolver`, validación JWT RS256, `require_permission`, sanitizador de logs, circuit breaker); `pyproject.toml` único con ruff, mypy strict, import-linter y la suite de arquitectura trinquete. | Proyecto base: Crear `apuntasa-app` con la estructura de la Parte III del blueprint frontend: Angular 21 standalone, zoneless y signals, `core/` (sesión, interceptores, `parseApiError`, `Page<T>`, layout) a partir de `tasa-security-app` ya corregido; ESLint con boundaries, Prettier y CI. ADR: nginx estático en lugar de BFF (más simple y compatible con el modo offline). |
| 2 | Proyecto base: Pipeline GitLab (calidad, pruebas, seguridad con pip-audit, bandit y gitleaks; build y despliegue), Dockerfile no-root, SQL Server en contenedor para integración y `CLAUDE.md` con el prompt del blueprint apuntando a `documentos/specs/`. | Proyecto base: Design tokens y shell tomados del mockup HTML36 (menú lateral con las 7 opciones, cabecera, responsive) con Tailwind 4. |
| 3 | Contrato OpenAPI de configuración (BC01, BC02, BC04) publicado para el frontend. | Proyecto base: `shared/ui`: tabla paginada (10/25/50/100), filtros de selección múltiple, diálogo accesible, toasts, banners y paneles de estado; catálogo de mensajes por feature; tipos generados desde el OpenAPI. |
| 4 | Base de datos: Migraciones Flyway V001–V003 con las 23 tablas: PK, FK, UQ, CHECK, índices filtrados y auditoría según `00-modelo-fisico-vigente.md` (correcciones C-01 a C-04, criterios P-01 a P-03). | Gestión de Servicios: Feature `servicios`: Estructura Maestra (árbol Negocio → Categoría → Proceso → Equipo) con facade y estados. |
| 5 | Base de datos: Seeds idempotentes de catálogos por `codigo` y Negocios iniciales; `TableNames` y constantes de catálogo; pruebas de contrato contra el DDL y los seeds (23 tablas, 273 campos, 35 FK). | Gestión de Servicios: Altas, edición de nombre, inactivar/reactivar según reglas, guardar o descartar en lote y aviso de cambios sin guardar. |
| 6 | Piezas transversales: Puerto de alcance de datos (Administrador integral; Editor y Visualizador por Negocio/Sede/Tipo vigente) y matriz de capacidades 5.0.1 en `require_permission`; adaptador de la API corporativa de Negocios y Sedes con caché y circuit breaker. | Gestión de Servicios: Sedes por Negocio y Catálogo Consolidado con filtros múltiples. |
| 7 | Piezas transversales: Auditoría con outbox (`h_operaciones_auditoria`, `h_eventos_auditoria`), mensajes MSG-xxx en el envelope, utilidades America/Lima y minuto, `Page<T>`, control optimista e idempotencia; pruebas unitarias. | Gestión de Servicios: Auditoría de Cambios; pruebas de componente y de integración con MSW. |
| 8 | BC01 Estructura Operativa: Contexto `estructura_operativa`: agregado de maestro jerárquico reutilizable (crear, renombrar con histórico RN-050, inactivar/reactivar RN-028, padre inmutable RN-047) aplicado a Negocios (CU-BC01-01) y Categorías (CU-BC01-04). | Gestión de Formularios: Feature `formularios`: listado con filtros, paginación, tarjetas móviles y exportación. |
| 9 | BC01 Estructura Operativa: Procesos y Equipos (CU-BC01-05/06) con el mismo patrón; relación Negocio–Sede (`config_negocios_sedes`); unicidad normalizada (P-03). | Gestión de Formularios: Creador: cabecera y Sedes aplicables. |
| 10 | BC01 Estructura Operativa: Catálogos de solo lectura, guardado o descarte en lote, catálogo consolidado como read model (CU-BC01-08); pruebas de integración y filas de la matriz de autorización. | Gestión de Formularios: Tarjetas de Pregunta: añadir, cambiar tipo, renumerar, duplicar y eliminar. |
| 11 | BC02 Gestión de Formularios: Contexto `gestion_formularios`: cabecera, aplicación por Sede y un solo Formulario ACTIVO por Equipo + Negocio/Sede + Tipo con control concurrente (RN-038). | Gestión de Formularios: Configuración numérica general y por Sede con validación en vivo. |
| 12 | BC02 Gestión de Formularios: Preguntas: alta, edición, orden, duplicar, eliminar o retirar si ya tienen Respuestas (FE-05); `codigo_variable` único global. | Gestión de Formularios: Opciones, visibilidad por Sede, abrir un Formulario existente en edición o solo lectura, inactivar/reactivar. |
| 13 | BC02 Gestión de Formularios: Configuración numérica general y por Sede (Rango de Valor, Especificación, decimales, contención), visibilidad por Sede y quitar configuración particular. | Gestión de Formularios: Finalizar (validación integral y conflicto de aplicabilidad) y pruebas del flujo completo. |
| 14 | BC02 Gestión de Formularios: Opciones de selección, inmutabilidad e histórico de la configuración usada (RN-042), inactivar/reactivar, solo lectura, listado (read model) y exportación XLSX del inventario. | Configurar Accesos: Feature `accesos`: lista de Usuarios, alcance actual y editor de combinaciones Negocio/Sede/Tipo con vigencias. |
| 15 | BC02 Gestión de Formularios: Pruebas de integración y de concurrencia sobre SQL Server real que cubren los 52 criterios de aceptación. | Configurar Accesos: Confirmación, errores de solapamiento y concurrencia, responsive y pruebas. |
| 16 | BC04 Alcance de Datos: Contexto `alcance_datos`: alcances por Usuario con vigencias inclusivas sin solapamiento (también ante concurrencia), inicio inmutable, modificación de vigencia y auditoría. | Integración: Servicios y Formularios contra el backend real (BC01 listo el día 10, BC02 el día 15). |
| 17 | BC04 Alcance de Datos: Endpoint de contexto autorizado (lo usan Ingreso, Reportes, Gráficos y el modo offline); pruebas de los 23 criterios. | Integración: Accesos contra el backend real (BC04 listo el día 17) y ajuste de diferencias de contrato. |
| 18 | Contrato OpenAPI de operación (BC03, Reportes, Gráficos, Auditoría, Sincronización) publicado para el frontend. | Ingreso de Resultados: Feature `ingreso`: selección de contexto según el alcance y pestañas por Tipo de Formulario. |
| 19 | BC03 Registro de Resultados: Contexto `registro_resultados`: Formulario aplicable por contexto y estructura de captura con visibilidad y límites efectivos por Sede. | Ingreso de Resultados: Grilla de horas, Nueva Inspección (al minuto, solo día actual) y carga de una Inspección para editarla. |
| 20 | BC03 Registro de Resultados: Crear Inspección (CU-CD-03): unicidad por minuto, día actual RN-041, Formulario activo y alcance; guardar Respuestas con Rango bloqueante, Especificación que advierte y copia de límites (RN-042). | Ingreso de Resultados: Variables por tipo con unidad y límites; validación en vivo (Rango bloquea, Especificación advierte). |
| 21 | BC03 Registro de Resultados: Modificar Inspección (CU-CD-04) con `version_registro`/`version_base` y retiro de Respuesta (P-02); grilla de horas y Resumen del Día (CU-BC03-02). | Ingreso de Resultados: Guardar y modificar con control de versión; Resumen de Datos del Día. |
| 22 | BC03 Registro de Resultados: Pruebas de integración (47 criterios de CU-CD-03) y de concurrencia (Inspección duplicada, carrera de modificación). | Ingreso de Resultados: Responsive para tablet y móvil de planta y pruebas del flujo. |
| 23 | Reportes y exportación: Read model de Reportes (CU-BC03-03, CU-CD-06): filtros, columnas definidas, alcance y paginación en servidor. | Modo offline: ADR del modo offline (convivencia con el token solo en memoria que exige el blueprint y la clave de cifrado por Usuario); service worker de Angular para el shell. |
| 24 | Reportes y exportación: Exportación XLSX por streaming en hojas de 1 048 575 filas, como tarea asíncrona con progreso; auditoría de la descarga. | Modo offline: IndexedDB cifrado por Usuario y bloqueado al cerrar sesión; cola con `accion_id`, secuencia y `version_base`; límite de 500 acciones. |
| 25 | Reportes y exportación: Pruebas de reconciliación (cantidad y valores) y de volumen. | Modo offline: Caché del contexto autorizado (refresco al reconectar y cada 24 h) y sincronización automática con revalidación de sesión e indicador de Pendientes. |
| 26 | Gráficos de control: Serie numérica y cálculo estadístico (media, desviación tipo STDEVA, segmentos A/B/C, CV, casos de 0 o 1 observación y media 0), detalle paginado; pruebas con datos comparados contra Excel (CU-CD-07). | Modo offline: Revisión de rechazados (corregir o descartar) y modificación después de un guardado local. |
| 27 | BC05 Auditoría: Consulta de auditoría de maestros (CU-BC05-02) y verificación de que todo caso de uso que escribe deja auditoría (RNF-005). | Modo offline: Pruebas de los escenarios de 8.4.4 en un dispositivo real. |
| 28 | BC06 Sincronización offline: Contexto `sincronizacion_offline`: recepción en lote idempotente por `accion_id` (DUPLICADA solo como respuesta), `secuencia_dispositivo` y orden. | Descarga de Reportes: Feature `reportes`: filtros, tabla paginada en servidor y tarjetas móviles. |
| 29 | BC06 Sincronización offline: Aplicación de CREAR/MODIFICAR/RETIRAR/DESCARTAR mediante un puerto hacia `registro_resultados`, revalidando sesión, permiso, alcance y Formulario activo; conflictos por versión y empate entre dispositivos; rechazos con motivo (C-04). | Descarga de Reportes: Descarga XLSX con progreso y reintento; estados «sin coincidencias» y «error» diferenciados; pruebas. |
| 30 | BC06 Sincronización offline: Consulta de rechazos para revisión o descarte y refresco del contexto offline; pruebas de reintento, desorden y pérdida de red. | Gráficos de Control: Feature `graficos`: filtros y gráfico de control con la librería cargada por `import()` dinámico (serie, media, segmentos A/B/C, especificación). |
| 31 | Cierre: Matriz de autorización completa (ruta × rol), pruebas de seguridad del §19.2 del blueprint y revisión de las restricciones de servicio de 7.3.7. | Gráficos de Control: Métricas μ, s y CV, casos de 0 o 1 observación, modal de detalle; pruebas con datos de referencia. |
| 32 | Cierre: OpenAPI versionado, colección Postman ejecutable con Newman, despliegue en QA y E2E posdespliegue. | Integración: Ingreso, Reportes y Gráficos contra el backend real. |
| 33 | Soporte: corrección de defectos que reporta la integración de Configuración. | Integración: modo offline contra Sincronización (lista el día 30); reintento y rechazos. |
| 34 | Soporte: corrección de defectos de la integración de Ingreso, Reportes y Gráficos. | Cierre: Revisión responsive de todas las vistas y presupuestos de bundle. |
| 35 | Script de capacidad (k6 o Locust) y datos de prueba para 200 operarios. | Cierre: Accesibilidad (axe sin violaciones serious/critical) y textos MSG literales. |
| 36 | Pruebas conjuntas de Sincronización con el modo offline del frontend. | Cierre: E2E con Playwright de los flujos críticos por rol y de seguridad (sesión, respuesta 403). |
| 37 | DAST (OWASP ZAP) contra dev y corrección de hallazgos. | Cierre: Corrección de defectos y regresión. |
| 38 | **Ambos:** Prueba de capacidad con 200 operarios simultáneos (k6 o Locust) y corrección de hallazgos. | ↑ |
| 39 | **Ambos:** Soporte de UAT con el equipo funcional. | ↑ |
| 40 | **Ambos:** Despliegue a producción con Flyway y traspaso. | ↑ |

Carga: backend 32 días de construcción + 5 de soporte; frontend 37 días; ambos 3 de cierre. El esfuerzo total (≈ 80 días-persona) es algo mayor que el de la opción A porque el paralelo agrega contratos e integración, pero la duración baja a 40 días.

## 7. Opción C — 1 desarrollador, entrega por fases

| Fase | Contenido | Días |
|---|---|---:|
| **Fase 1** (días 1–40) | Backend: proyecto base, BD, transversales, BC01, BC02, BC04 y BC03 (20 días, días 1–20 de la opción A) · 1 día de matriz de autorización y despliegue en QA · Frontend: proyecto base, Gestión de Servicios sin Auditoría de Cambios, Configurar Accesos, Gestión de Formularios e Ingreso de Resultados en línea (19 días) | **40** |
| **Fase 2** (días 41–66) | Backend: Reportes, Gráficos, Auditoría, Sincronización offline y el resto del cierre · Frontend: Auditoría de Cambios, modo offline, Reportes, Gráficos, cierre (responsive, a11y, E2E) · Prueba de capacidad, UAT y producción | **26** |

Lo que hay que aceptar en esta opción:

- Al día 40 la Fase 1 llega a QA/UAT, no a producción. El paso a producción necesita la prueba de capacidad y la UAT.
- Sin modo offline, el Ingreso solo funciona con conexión. El documento funcional lo exige (8.4.1), así que el Owner debe aceptar operar en línea durante la Fase 1.
- Sin Reportes, los resultados registrados no se pueden descargar hasta la Fase 2. Se puede cambiar Gráficos por Reportes si el negocio lo prioriza, con el mismo total.

## 8. Advertencia sobre la contingencia en cero

A pedido, esta versión no lleva días de contingencia. Eso significa que la fecha solo se cumple si nada falla. Los riesgos que con más probabilidad la mueven:

| Riesgo | Efecto | Qué hacer |
|---|---|---|
| OBS-N05 (cierre del día a las 00:00) sin decisión del Owner | Retrabajo en Registro e Ingreso | Decidirlo antes de empezar BC03 |
| Contrato de Seguridad NOVA o de la API corporativa no disponible | Bloquea las piezas transversales | Simuladores desde el día 1 y contrato cerrado antes del día 5 |
| Modo offline cifrado frente a la regla del token en memoria | Rediseño del offline | ADR temprano validado con Arquitectura NOVA |
| Brechas P0 de los proyectos de referencia (tests rojos, claves en el repo, CSRF del BFF) | Arrastrar defectos a APUNTASA | Corregirlas en la copia durante el proyecto base, no copiarlas tal cual |
| Entorno QA sin el tamaño de producción | Prueba de 200 operarios no representativa | Pedir a TI el entorno con anticipación |

Si el LT acepta reponer un margen, se recomienda al menos una semana (5 días) al final, sobre cualquiera de las opciones.

