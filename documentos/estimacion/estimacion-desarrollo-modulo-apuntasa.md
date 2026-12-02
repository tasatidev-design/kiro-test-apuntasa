# Estimación de desarrollo del módulo APUNTASA

## 1. Backend — 22 días (días 1 a 22)

### Proyecto base (2 días)

| Día | Actividad |
|---:|---|
| 1 | Crear `apuntasa-api` con la estructura de la Parte III del blueprint backend: `src/apuntasa/` con el shared kernel copiado de `tasa-security-api` (envelope de error, `DatabaseHelper` y unit of work, `CatalogResolver`, validación JWT RS256, `require_permission`, sanitizador de logs, circuit breaker); `pyproject.toml` único con ruff, mypy strict, import-linter y la suite de arquitectura trinquete. |
| 2 | Pipeline GitLab (calidad, pruebas, seguridad con pip-audit, bandit y gitleaks; build y despliegue), Dockerfile no-root, SQL Server en contenedor para integración y `CLAUDE.md` con el prompt del blueprint apuntando a `documentos/specs/`. |

### Base de datos y piezas transversales (3 días)

| Día | Actividad |
|---:|---|
| 3 | Migraciones Flyway V001–V003 con las 23 tablas: PK, FK, UQ, CHECK, índices filtrados y auditoría según `00-modelo-fisico-vigente.md` (correcciones C-01 a C-04, criterios P-01 a P-03). |
| 4 | **Mañana:** seeds idempotentes de catálogos por `codigo` y Negocios iniciales; `TableNames`, constantes de catálogo y pruebas de contrato contra el DDL y los seeds (23 tablas, 273 campos, 35 FK). **Tarde:** puerto de alcance de datos (Administrador integral; Editor y Visualizador por Negocio/Sede/Tipo vigente) y matriz de capacidades 5.0.1 en `require_permission`. |
| 5 | Adaptador de la API corporativa de Negocios y Sedes con caché y circuit breaker; auditoría con outbox (`h_operaciones_auditoria`, `h_eventos_auditoria`); mensajes MSG-xxx en el envelope; utilidades America/Lima y minuto, `Page<T>`, control optimista e idempotencia, con pruebas unitarias. |

### BC01 — Estructura Operativa (2 días)

| Día | Actividad |
|---:|---|
| 6 | Agregado de maestro jerárquico reutilizable (crear, renombrar con histórico RN-050, inactivar/reactivar RN-028, padre inmutable RN-047) aplicado a Negocios, Categorías de Proceso, Procesos y Equipos (CU-BC01-01/04/05/06). |
| 7 | Relación Negocio–Sede (`config_negocios_sedes`), unicidad normalizada (P-03), catálogos de solo lectura, guardado o descarte en lote, catálogo consolidado como read model (CU-BC01-08); pruebas de integración y filas de la matriz de autorización. |

### BC02 — Gestión de Formularios (4 días)

| Día | Actividad |
|---:|---|
| 8 | Cabecera del Formulario, aplicación por Sede y un solo Formulario ACTIVO por Equipo + Negocio/Sede + Tipo con control concurrente (RN-038). |
| 9 | Preguntas (alta, edición, orden, duplicar, eliminar o retirar si tienen Respuestas, FE-05), `codigo_variable` único global y opciones de selección. |
| 10 | Configuración numérica general y por Sede (Rango de Valor, Especificación, decimales, contención), visibilidad por Sede, quitar configuración particular, inmutabilidad e histórico de la configuración usada (RN-042). |
| 11 | Inactivar/reactivar, solo lectura, listado (read model) y exportación XLSX del inventario; pruebas de integración y de concurrencia que cubren los 52 criterios de aceptación. |

### BC04 — Alcance de Datos (1 día)

| Día | Actividad |
|---:|---|
| 12 | Alcances por Usuario con vigencias inclusivas sin solapamiento (también ante concurrencia), inicio inmutable, modificación de vigencia y auditoría; endpoint de contexto autorizado para Ingreso, Reportes, Gráficos y offline; pruebas de los 23 criterios. |

### BC03 — Registro de Resultados (3 días)

| Día | Actividad |
|---:|---|
| 13 | Formulario aplicable por contexto con visibilidad y límites efectivos por Sede; crear Inspección (CU-CD-03): unicidad por minuto, día actual RN-041, Formulario activo y alcance. |
| 14 | Guardar Respuestas con Rango bloqueante, Especificación que advierte y copia de límites (RN-042); modificar Inspección (CU-CD-04) con `version_registro`/`version_base` y retiro de Respuesta (P-02). |
| 15 | Grilla de horas y Resumen del Día (CU-BC03-02); pruebas de integración (47 criterios de CU-CD-03) y de concurrencia (Inspección duplicada, carrera de modificación). |

### Reportes, Gráficos y Auditoría (3 días)

| Día | Actividad |
|---:|---|
| 16 | Read model de Reportes (CU-BC03-03, CU-CD-06) con filtros, columnas definidas, alcance y paginación en servidor; exportación XLSX por streaming en hojas de 1 048 575 filas. |
| 17 | **Mañana:** exportación como tarea asíncrona con progreso, auditoría de la descarga y pruebas de reconciliación. **Tarde:** consulta de auditoría de maestros (CU-BC05-02) y verificación de que todo caso de uso que escribe deja auditoría (RNF-005). |
| 18 | Serie numérica y cálculo estadístico de Gráficos de Control (media, desviación tipo STDEVA, segmentos A/B/C, CV, casos de 0 o 1 observación y media 0), detalle paginado; pruebas con datos comparados contra Excel (CU-CD-07). |

### BC06 — Sincronización offline (3 días)

| Día | Actividad |
|---:|---|
| 19 | Recepción en lote idempotente por `accion_id` (DUPLICADA solo como respuesta), `secuencia_dispositivo` y orden. |
| 20 | Aplicación de CREAR/MODIFICAR/RETIRAR/DESCARTAR mediante un puerto hacia Registro de Resultados, revalidando sesión, permiso, alcance y Formulario activo; conflictos por versión y empate entre dispositivos; rechazos con motivo (C-04). |
| 21 | Consulta de rechazos para revisión o descarte y refresco del contexto offline; pruebas de reintento, desorden y pérdida de red. |

### Cierre del backend (1 día)

| Día | Actividad |
|---:|---|
| 22 | **Mañana:** matriz de autorización completa (ruta × rol), pruebas de seguridad del §19.2 del blueprint y revisión de las restricciones de 7.3.7. **Tarde:** OpenAPI versionado, colección Postman con Newman, despliegue en QA y E2E posdespliegue. |

## 2. Frontend — 25 días (días 23 a 47)

### Proyecto base (2 días)

| Día | Actividad |
|---:|---|
| 23 | Crear `apuntasa-app` con la estructura de la Parte III del blueprint frontend: Angular 21 standalone, zoneless y signals, `core/` (sesión, interceptores, `parseApiError`, `Page<T>`, layout) a partir de `tasa-security-app`; ESLint con boundaries, Prettier, CI y servido como estático con nginx; tipos generados desde el OpenAPI. |
| 24 | Design tokens y shell tomados del mockup HTML36 (menú lateral con las 7 opciones, cabecera, responsive) con Tailwind 4; `shared/ui`: tabla paginada (10/25/50/100), filtros de selección múltiple, diálogo accesible, toasts, banners y paneles de estado. |

### Gestión de Servicios (3 días)

| Día | Actividad |
|---:|---|
| 25 | Estructura Maestra (árbol Negocio → Categoría → Proceso → Equipo) con facade y estados; altas y edición de nombre. |
| 26 | Inactivar/reactivar según reglas, guardar o descartar en lote, aviso de cambios sin guardar y Sedes por Negocio. |
| 27 | Catálogo Consolidado con filtros múltiples y Auditoría de Cambios; pruebas de componente y de integración con MSW. |

### Configurar Accesos (1 día)

| Día | Actividad |
|---:|---|
| 28 | Lista de Usuarios, alcance actual y editor de combinaciones Negocio/Sede/Tipo con vigencias; confirmación, errores de solapamiento y concurrencia; pruebas. |

### Gestión de Formularios (5 días)

| Día | Actividad |
|---:|---|
| 29 | Listado con filtros, paginación, tarjetas móviles y exportación; creador: cabecera y Sedes aplicables. |
| 30 | Tarjetas de Pregunta: añadir, cambiar tipo, renumerar, duplicar y eliminar. |
| 31 | Configuración numérica general y por Sede con validación en vivo. |
| 32 | Opciones, visibilidad por Sede, abrir un Formulario existente en edición o solo lectura, inactivar/reactivar. |
| 33 | Finalizar (validación integral y conflicto de aplicabilidad) y pruebas del flujo completo. |

### Ingreso de Resultados (4 días)

| Día | Actividad |
|---:|---|
| 34 | Selección de contexto según el alcance, pestañas por Tipo de Formulario y grilla de horas. |
| 35 | Nueva Inspección (al minuto, solo día actual), carga de una Inspección para editarla y variables por tipo con unidad y límites. |
| 36 | Validación en vivo (Rango bloquea, Especificación advierte); guardar y modificar con control de versión. |
| 37 | Resumen de Datos del Día, responsive para tablet y móvil de planta y pruebas del flujo. |

### Modo offline (5 días)

| Día | Actividad |
|---:|---|
| 38 | ADR del modo offline (convivencia con el token solo en memoria y clave de cifrado por Usuario); service worker de Angular para el shell. |
| 39 | IndexedDB cifrado por Usuario y bloqueado al cerrar sesión; cola con `accion_id`, secuencia y `version_base`; límite de 500 acciones. |
| 40 | Caché del contexto autorizado (refresco al reconectar y cada 24 h) y sincronización automática con revalidación de sesión e indicador de Pendientes. |
| 41 | Revisión de rechazados (corregir o descartar) y modificación después de un guardado local. |
| 42 | Pruebas de los escenarios de 8.4.4 en un dispositivo real. |

### Descarga de Reportes (1 día)

| Día | Actividad |
|---:|---|
| 43 | Filtros, tabla paginada en servidor, tarjetas móviles y descarga XLSX con progreso y reintento; estados «sin coincidencias» y «error» diferenciados; pruebas. |

### Gráficos de Control (2 días)

| Día | Actividad |
|---:|---|
| 44 | Filtros y gráfico de control con la librería cargada por `import()` dinámico (serie, media, segmentos A/B/C, especificación). |
| 45 | Métricas μ, s y CV, casos de 0 o 1 observación, modal de detalle; pruebas con datos de referencia. |

### Cierre del frontend (2 días)

| Día | Actividad |
|---:|---|
| 46 | **Mañana:** revisión responsive de todas las vistas y presupuestos de bundle. **Tarde:** accesibilidad (axe sin violaciones serious/critical) y textos MSG literales. |
| 47 | **Mañana:** E2E con Playwright de los flujos críticos por rol y de seguridad (sesión, respuesta 403). **Tarde:** corrección de defectos y regresión. |

## 3. Cierre del proyecto — 3 días (días 48 a 50)

### Pruebas de aceptación y producción (3 días)

| Día | Actividad |
|---:|---|
| 48 | Prueba de capacidad con 200 operarios simultáneos (k6 o Locust) y corrección de hallazgos. |
| 49 | Soporte de UAT con el equipo funcional. |
| 50 | Despliegue a producción con Flyway y traspaso. |

## 4. Resumen

| Etapa | Días |
|---|---:|
| Backend | 22 |
| Frontend | 25 |
| Cierre del proyecto | 3 |
| **Total** | **50** |
