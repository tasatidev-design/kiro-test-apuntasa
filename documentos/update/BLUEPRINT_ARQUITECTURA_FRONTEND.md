# Blueprint de Arquitectura Frontend — Angular 21 + BFF (SSR Express)

> **Proyecto de referencia:** `tasa-security-app` (NOVA Seguridad), primer frontend construido con este formato. Consume `tasa-security-api` (FastAPI, hexagonal + DDD), cuyo estándar está en `BLUEPRINT_ARQUITECTURA_BACKEND_PYTHON.md`, en esta misma carpeta.
> **Propósito:** describir con evidencia cómo está hecho el frontend de referencia, qué brechas tiene y cuál es el estándar objetivo para los más de 30 aplicativos que vienen después, para que cada uno sea igual o mejor que este en estructura, buenas prácticas, seguridad y facilidad de prueba.
> **Fecha del análisis:** 2026-11-30 · rama analizada: `identity_prototype` (commit `f544eaf`, 2026-11-23), árbol de trabajo limpio.
> **Cómo se midió:** instalación limpia, build de producción, `tsc`, Prettier, `ng test` con y sin cobertura, la suite tal como la ejecuta el CI (`bun test`) y `bun audit`, todo en la máquina local (Windows 11, Node 22.14, Bun 1.3.14). Las mediciones que necesitaron instalar algo (cobertura) se hicieron en una copia del repositorio fuera del proyecto; el repositorio no se modificó.

---

## 0. Cómo usar este documento

| Parte | Contenido | Para qué sirve |
|---|---|---|
| **I. Estado actual** | Cómo está construido hoy el frontend de referencia, con rutas reales, fragmentos de código y cifras medidas. | Entender y replicar lo que ya funciona bien. |
| **II. Diagnóstico** | Brechas encontradas, con evidencia, en pruebas, CI, seguridad, estructura, rendimiento, accesibilidad y observabilidad. | Saber qué **no** copiar tal cual y qué corregir en el proyecto base. |
| **III. Estándar objetivo** | Estructura de repositorio, reglas obligatorias, línea base de seguridad, pirámide de pruebas alineada con QA (unitarias, integración, E2E y seguridad), configuración de referencia, Definition of Done, hoja de ruta y prompt para agentes de IA. | Arrancar un frontend nuevo ya mejorado. |

**Regla para un agente de IA que lea este archivo: si la Parte I y la Parte III discrepan, manda la Parte III.** La Parte I describe el proyecto tal como está; la Parte III es el estándar que deben cumplir los proyectos nuevos.

Leyenda de etiquetas:

- ✅ **Práctica a conservar**: replicarla tal cual.
- ⚠️ **Práctica a mejorar**: existe, pero con defectos; ver Parte II.
- ❌ **Ausente**: no existe en el proyecto de referencia y debe existir en los nuevos.

---

# PARTE I — ESTADO ACTUAL DEL PROYECTO DE REFERENCIA

## 1. Resumen ejecutivo

| Aspecto | Decisión actual | Estado |
|---|---|---|
| Framework y versión | Angular 21.2 (`@angular/core` 21.2.17 instalado), componentes **standalone**, **zoneless** (no hay `zone.js` en `package.json` ni `polyfills` en `angular.json`), `ChangeDetectionStrategy.OnPush` en los 48 componentes | ✅ (⚠️ 21.2.17 tiene CVE corregidas en 21.2.20–21.2.25, ver S5) |
| Renderizado | `@angular/ssr` con `outputMode: "server"` y un **BFF Express 5** (`src/app/bff/server.ts`) que sirve la app, hace de proxy al API y añade headers. Todas las rutas usan `RenderMode.Client` (el SSR solo entrega el shell) | ✅/⚠️ |
| Lenguaje y modo estricto | TypeScript ~5.9 con `strict`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `strictTemplates`, `strictInjectionParameters`. `tsc` sin errores. 1 `any` en código de producción, 33 en specs | ✅ |
| Empaquetador | `@angular/build:application` (esbuild), budgets `initial` 500 kB warn / 1 MB error | ✅ |
| Gestor de paquetes | **Bun** (`bun.lock`, `angular.json` → `cli.packageManager: "bun"`), versión no fijada en CI ni en Docker | ⚠️ |
| Enrutamiento | Rutas *lazy* por feature (`loadChildren`/`loadComponent`), `canMatch: [authGuard]`, `canActivateChild: [moduleAccessGuard]`, `withComponentInputBinding()` | ✅ |
| Manejo de estado | **Signals** de Angular en *stores* por feature (`infrastructure/store/*.store.ts`) provistos a nivel de ruta o componente; sin librería de estado global ni caché de datos del servidor | ✅/⚠️ |
| Cliente HTTP | `HttpClient` con interceptores funcionales (`authInterceptor`, `credentialsInterceptor`) en los adaptadores; **`fetch` directo** en el adaptador de autenticación | ⚠️ |
| Contrato con la API | Tipos **escritos a mano** en `domain/entities/*.model.ts`, sin generación desde el OpenAPI del backend | ⚠️ |
| Formularios y validación | Angular Reactive Forms + reglas de dominio puras (`domain/rules/*.rules.ts`) | ✅ |
| UI y estilos | Tailwind CSS 4 (PostCSS) + *design tokens* propios (`design.md`, `shared/tokens/tokens.css`, `styles.css`) + componentes compartidos propios (`shared/ui`). Sin librería de componentes de terceros | ✅ |
| Internacionalización | Textos en español escritos directamente en las plantillas; sin i18n | ❌ (aceptable si el producto es solo en español, ver R4) |
| Pruebas | 21 archivos `*.spec.ts` colocados junto al código, **182 tests en verde con `ng test` (Vitest + jsdom)**; cobertura real **31,1 % de líneas**; el CI ejecuta otro runner (`bun test`) donde **fallan 82** | ⚠️ |
| Lint / formato | **Sin ESLint**. Prettier configurado pero no se ejecuta en ningún lado: 126 de 264 archivos no cumplen el formato | ❌/⚠️ |
| CI/CD | GitLab CI `info → test → build-and-push → trigger-deploy`; el test usa `|| true` y un runner equivocado; el build no corre en los merge requests | ⚠️ |
| Despliegue | Imagen Docker multi-stage (`cloud/Dockerfile`), usuario no-root, ejecuta el BFF con Bun en el puerto 5010; push a Azure Container Registry y disparo de un proyecto de despliegue | ✅/⚠️ (la imagen incluye `keys/private.pem`, ver S1) |

---

## 2. Estructura del repositorio (raíz)

```
tasa-security-app/
├── src/
│   ├── index.html                 # Shell HTML (lang="es"); sin <meta> CSP
│   ├── styles.css                 # Tailwind + @font-face + utilidades globales (613 líneas)
│   ├── test-setup.ts              # Inicializa TestBed (solo lo usaría vitest.config.ts, que nadie carga)
│   ├── environments/              # environment.ts (dev, con config Firebase) y environment.production.ts
│   │                              # ⚠️ el segundo nunca se usa: no hay fileReplacements (ver S2)
│   └── app/
│       ├── frontend/              # Aplicación Angular (navegador)
│       ├── bff/                   # Servidor Express: SSR + proxy al API + headers + rutas efímeras
│       └── shared/utils/          # Utilidades comunes a front y BFF (utc-date.ts)
├── public/                        # Assets estáticos: favicon, images/brand/*.svg, fonts/
│                                  # ⚠️ fonts/ solo tiene un README: las fuentes declaradas no existen
├── cloud/
│   ├── Dockerfile                 # Multi-stage node:26-alpine + Bun; copia keys/ a la imagen ⚠️
│   └── Dockerfile.dockerignore    # ⚠️ no excluye .env ni keys/private.pem
├── ci-config/parse-report.js      # Gate de % de tests aprobados a partir del JUnit (MIN_PASS_RATE, por defecto 90)
├── docs/                          # Guías de integración del backend, solicitudes al backend, runbooks
├── keys/                          # ❌ private.pem y public.pem VERSIONADOS en git desde 2026-07-09 (ver S1)
├── .vscode/                       # extensions, launch, tasks y mcp.json (MCP del Angular CLI) ✅
├── angular.json                   # Build application (browser + server + ssr.entry), budgets, test con @angular/build:unit-test
├── package.json                   # Dependencias de front y BFF mezcladas; @types/cors en dependencies ⚠️
├── bun.lock                       # Lockfile (bun install --frozen-lockfile funciona: 580 paquetes en 32 s) ✅
├── tsconfig*.json                 # Base strict + app (incluye bff) + spec (excluye bff)
├── vitest.config.ts               # ⚠️ Sin efecto: el builder de Angular no lo carga (runnerConfig=false)
├── proxy.conf.cjs                 # Proxy de `ng serve` hacia el API y el BFF; inyecta X-CSRF-Token ⚠️
├── .prettierrc / .editorconfig    # Prettier 100 columnas, comillas simples; 2 espacios
├── .postcssrc.json                # Plugin @tailwindcss/postcss
├── .gitignore                     # ⚠️ `.*` ignora TODOS los dotfiles; `./keys` es una regla inválida
├── .gitlab-ci.yml                 # Pipeline
├── design.md                      # Design system (tokens en front-matter YAML) ✅
└── README.md                      # ⚠️ Mezcla la plantilla del Angular CLI (menciona `ng e2e`, que no existe) con una guía OTP útil
```

Lo que **no** debería estar en la raíz o en el repositorio:

- `keys/private.pem` (clave privada RSA versionada) y su copia dentro de la imagen Docker.
- `.env` en disco (correctamente ignorado por git, pero `Dockerfile.dockerignore` no lo excluye del contexto de build).
- `dist/` y `node_modules/` locales (ignorados; correcto).
- `vitest.config.ts` y `src/test-setup.ts` sin efecto real, que confunden sobre qué configuración usan los tests.
- `docs/NOVA_SEGURIDAD_V1_20.html` (514 KB, mockup) está en disco pero ignorado; correcto que no se versione.

---

## 3. Arquitectura

### 3.1 Estilo: por feature (vertical) con capas hexagonales dentro

La unidad de organización es la **feature** (equivalente frontend del *bounded context* del backend). Cada feature replica las capas del backend:

```
src/app/frontend/features/<feature>/
├── domain/          # Modelos, puertos (clases abstractas), reglas puras, errores
├── application/     # Casos de uso: una clase con execute()
├── infrastructure/  # Adaptadores HTTP, stores con signals, wiring de DI (providers.ts)
└── ui/              # Rutas, páginas, componentes
```

Features actuales: `auth`, `users`, `roles`, `profiles`, `permissions`, `modules`, `companies`, `audit`, `organization`, `dashboard`. Además existen `layout/shell` (cabecera, menú lateral, migas de pan, acceso efectivo) y `shared/` (UI común, HTTP, configuración, estado transversal).

✅ Es una estructura coherente con el backend: un desarrollador que conoce `tasa-security-api` reconoce las capas.
⚠️ No se aplica de forma uniforme: `companies` no tiene `application/`; `organization` y `dashboard` solo tienen `ui/` y llaman a `HttpClient` desde el componente; 11 componentes inyectan puertos de repositorio directamente, saltándose los casos de uso (ver E2).

### 3.2 Regla de dependencias (implícita, no verificada)

Lo que el código respeta **en general**:

1. `domain` no importa Angular salvo `@Injectable`/`inject` en algunos casos de uso; los modelos son interfaces TypeScript.
2. `application` depende de puertos (`RoleRepositoryPort`), no de adaptadores.
3. `infrastructure/providers.ts` es el *composition root* de la feature: `{ provide: RoleRepositoryPort, useClass: RoleRepositoryHttp }`.
4. `ui` usa casos de uso y stores.

Lo que **no** se respeta (medido con `grep` sobre los `import`):

| Origen | Importa de | Ejemplo |
|---|---|---|
| `users` | `auth`, `modules`, `profiles`, `roles` | `users/ui/pages/user-detail/user-detail.component.ts` importa `ProfileRepositoryPort`, `ModuleRepositoryPort`, `RoleRepositoryPort` |
| `roles` | `modules` | `roles/infrastructure/providers.ts` registra `ModuleRepositoryHttp` |
| `permissions` | `modules` | |
| `dashboard` | `auth` | |
| `layout/shell` | `features/auth/infrastructure/di/tokens` | `navigation-access.ts`, `current-user.ts` |

No hay ninguna herramienta (ESLint *boundaries*, *dependency-cruiser*) que impida nuevas violaciones. ❌

### 3.3 Flujo UI → estado → servicios → API

```
 Navegador (Angular, zoneless, signals)
 ┌──────────────────────────────────────────────────────────────────────────┐
 │ ui/pages/*.component.ts      (plantilla + eventos)                       │
 │        │ llama                                                            │
 │        ▼                                                                  │
 │ infrastructure/store/*.store.ts  (signals: items, total, loading, error) │
 │        │ execute(query)                                                   │
 │        ▼                                                                  │
 │ application/cases/*.use-case.ts  (orquesta; hoy casi siempre delega)     │
 │        │ puerto abstracto                                                 │
 │        ▼                                                                  │
 │ infrastructure/adapters/*.repository.http.ts  (HttpClient → Promise)     │
 │        │                                                                  │
 │ interceptores: authInterceptor (Bearer + refresh en 401)                 │
 │                credentialsInterceptor (withCredentials + X-CSRF-Token)   │
 └────────┼─────────────────────────────────────────────────────────────────┘
          │  /api/v1/*   (mismo origen)        /api/auth/*  (fetch directo)
          ▼
 ┌──────────────────────────────────────────────────────────────────────────┐
 │ BFF Express (src/app/bff/server.ts) — puerto 5010                        │
 │  express.static → helmet → rate limit (memoria) → CORS                   │
 │  /api/auth/*  AuthController  (proxy con lista blanca de rutas)          │
 │  /api/v1/*    ApiController   (passthrough genérico)                     │
 │  jwtAuth (RS256, solo para rutas efímeras) → /eph/:token, /health, /ready│
 │  catch-all → AngularNodeAppEngine (SSR del shell, RenderMode.Client)     │
 └────────┼─────────────────────────────────────────────────────────────────┘
          │  TASA_SECURITY_API_URL + /api/v1/...
          ▼
       tasa-security-api (FastAPI)
```

En desarrollo, `ng serve` sustituye al BFF con `proxy.conf.cjs` (`/api/auth` → `:8000/api/v1/auth`, `/api/v1` → `:8000`, `/api/config` → BFF en `:5010`).

### 3.4 Separación entre lógica y presentación

- ✅ Las reglas puras viven en `domain/rules` y se prueban sin Angular: `users/domain/rules/document.rules.ts`, `users/domain/rules/photo.rules.ts`, `companies/domain/rules/attachment.rules.ts`.
- ✅ El estado de listados vive en *stores* (`RoleListStore`, `UserListStore`, …) con protección contra respuestas fuera de orden (`requestId`).
- ⚠️ Los componentes de detalle y alta concentran lógica: `user-detail.component.ts` tiene **1.060 líneas**, 10 `inject()`, 31 signals y ~49 métodos; hay 7 componentes de más de 400 líneas (ver E1).

---

## 4. Anatomía de una feature

Árbol canónico, tomado de `features/roles` (la feature más completa y regular):

```
features/roles/
├── domain/
│   ├── entities/role.model.ts              # Interfaces Role, RoleQuery, Create/UpdateRoleRequest, PagedResponse<T>, constantes
│   └── ports/role.repository.port.ts       # abstract class RoleRepositoryPort { list(), getById(), create(), ... }
├── application/
│   └── cases/
│       ├── list-roles.use-case.ts          # @Injectable() class ListRolesUseCase { execute(query) }
│       ├── get-role.use-case.ts
│       ├── create-role.use-case.ts
│       ├── update-role.use-case.ts
│       └── deactivate-role.use-case.ts
├── infrastructure/
│   ├── adapters/role.repository.http.ts    # class RoleRepositoryHttp extends RoleRepositoryPort (HttpClient)
│   ├── store/role-list.store.ts            # @Injectable() class RoleListStore (signals + debounce de búsqueda)
│   └── providers.ts                        # ROLE_PROVIDERS: puerto → adaptador + casos de uso
└── ui/
    ├── routes/role.routes.ts               # ROLE_ROUTES con providers: [ROLE_PROVIDERS] y loadComponent
    └── pages/
        ├── role-list/role-list.component.ts
        ├── role-form/role-form.component.ts
        └── role-detail/role-detail.component.ts
```

Las features con componentes reutilizables añaden `ui/components/<nombre>/` (p. ej. `users/ui/components/user-avatar/`). `auth` añade `domain/errors`, `domain/models`, `infrastructure/di/tokens.ts` (tokens de inyección), `infrastructure/guards`, `infrastructure/http` (interceptor), `infrastructure/session` (stores en memoria) y `ui/coordinators` (fachada de sesión).

### 4.1 Convenciones de nombres

| Elemento | Convención | Ejemplo real |
|---|---|---|
| Componente de página | `<entidad>-<vista>.component.ts`, clase `<Entidad><Vista>Component`, selector `app-<entidad>-<vista>` | `role-list.component.ts` → `RoleListComponent` |
| Página de auth | `<nombre>.page.ts` + `.page.html` + `.page.scss` | `credentials.page.ts` (⚠️ dos convenciones: `.page` y `.component`) |
| Componente compartido | `shared/ui/<nombre>/<nombre>.component.ts` | `status-badge.component.ts` |
| Modelo / tipos | `<entidad>.model.ts` en `domain/entities` | `role.model.ts` |
| Puerto | `<entidad>.repository.port.ts`, `abstract class <Entidad>RepositoryPort` | `RoleRepositoryPort` |
| Adaptador HTTP | `<entidad>.repository.http.ts`, `class <Entidad>RepositoryHttp` | `RoleRepositoryHttp` |
| Caso de uso | `<verbo>-<objeto>.use-case.ts`, `class <Verbo><Objeto>UseCase` con `execute()` | `CreateRoleUseCase` (⚠️ carpeta `cases/` en la mayoría y `use-cases/` en `auth`) |
| Store | `<entidad>-list.store.ts`, `class <Entidad>ListStore` | `RoleListStore` |
| Wiring de DI | `infrastructure/providers.ts`, constante `<FEATURE>_PROVIDERS` | `ROLE_PROVIDERS` |
| Rutas | `ui/routes/<feature>.routes.ts`, constante `<FEATURE>_ROUTES` | `ROLE_ROUTES` (⚠️ `auth/ui/routes.ts` y `dashboard/routes.ts` fuera de `routes/`) |
| Reglas puras | `domain/rules/<concepto>.rules.ts` | `attachment.rules.ts` |
| Test | `<archivo>.spec.ts` junto al archivo probado | `session.use-case.spec.ts` |
| Estilos | Tailwind en la plantilla; `.scss` vacíos (3 líneas) en las páginas de auth | `login.page.scss` |

**Regla de idioma (la misma que el backend):** identificadores de código (clases, archivos, métodos) en **inglés**; **campos del contrato HTTP en español** tal como los devuelve el API (`codigo_usuario_nova`, `tamanio_pagina`, `foto_referencia`, `motivo_bloqueo`); **textos de la interfaz en español**; rutas de la URL en español (`/usuarios`, `/roles/nuevo`, `/roles/:id/editar`). ⚠️ El contrato mezcla idiomas porque el backend también lo hace: `Role` tiene `name`, `description`, `status_id` (inglés) junto a `codigo`, `modulo_nombre`, `perfiles_count` (español).

---

## 5. Código compartido

| Ruta | Contenido | Reutilización |
|---|---|---|
| `frontend/shared/ui/` | `alert-message`, `brand-logo`, `column-picker`, `form-field`, `icon` (SVG estáticos, sin `innerHTML`), `otp-input`, `primary-button`, `spinner`, `status-badge` | Importados como standalone por las páginas ✅ |
| `frontend/shared/infrastructure/http/` | `credentials.interceptor.ts` (withCredentials + `X-CSRF-Token`), `cookies.ts` (`readCookie`) | Registrado en `app.config.ts` |
| `frontend/shared/infrastructure/adapters/ephemeral-route-adapter.ts` | Cliente de las rutas efímeras del BFF (`TransferState` + `/api/eph-routes`) | ⚠️ no se encontró ningún consumidor en features |
| `frontend/shared/config/app-modules.ts` | Registro único de módulos del menú (`APP_MODULES`) compartido por dashboard y sidebar ✅ | |
| `frontend/shared/routing/app-routes.ts` | `LOGIN_ROUTE`, `POST_LOGIN_ROUTE` | |
| `frontend/shared/state/user-photo-sync.ts` | Signal global para sincronizar la foto del usuario en sesión entre ficha y cabecera | |
| `frontend/shared/tokens/tokens.css` | Tokens de color y tipografía (espejo de `design.md`) | |
| `frontend/layout/shell/` | `shell`, `sidebar`, `topbar`, `breadcrumb`, `navigation-access.ts` (acceso efectivo), `current-user.ts`, `module-access.guard.ts` | |
| `app/shared/utils/utc-date.ts` | Normaliza timestamps SQL sin zona a ISO UTC | Front y BFF |

Lo que **falta** en `shared` y por eso se duplica en cada feature (ver E3): un único `ApiError`/parser del envelope de error, un único tipo `Page<T>` de paginación y un único `readCookie` (hay tres copias: `shared/infrastructure/http/cookies.ts`, `bff/.../api.controller.ts` y `bff/.../auth.controller.ts`, más una cuarta en `proxy.conf.cjs`).

---

## 6. Patrones clave (con fragmentos reales)

### 6.1 Flujo completo de una acción del usuario

Ejemplo: búsqueda en el listado de roles (`/roles`).

```
(input) en role-list.component.ts → onSearchInput($event) → store.searchInput.set(texto)
  │
  ├─ RoleListStore: toObservable(searchInput).pipe(skip(1), debounceTime(400), distinctUntilChanged())
  │     → search.set(term); page.set(1); load()
  ├─ load(): requestId++, _loading=true, _error=null
  │     → ListRolesUseCase.execute(query) → RoleRepositoryPort.list(query)
  ├─ RoleRepositoryHttp.list(): HttpParams page/page_size/search/module_id/status_id
  │     → http.get('/api/v1/roles') → firstValueFrom
  ├─ authInterceptor: añade "Authorization: Bearer <token en memoria>"
  │     si 401 → session.refreshOnce() → reintenta una vez (AUTH_RETRIED) → si falla, /login
  ├─ credentialsInterceptor: withCredentials=true (+ X-CSRF-Token en métodos no seguros)
  ├─ BFF ApiController → fetch(TASA_SECURITY_API_URL/api/v1/roles?...) → reenvía status y Set-Cookie
  ├─ OK  → _items.set(items), _total.set(total); si la página quedó fuera de rango, recarga la última
  ├─ Error → el adaptador convierte HttpErrorResponse en Error(mensaje en español) → _error.set(msg)
  └─ Render: @if (store.loading()) esqueleto · @else if (store.error()) mensaje + "Reintentar"
             · @else if (store.isEmpty()) "No hay roles que coincidan" + "Limpiar filtros" · @else filas
```

Fragmento del store (`features/roles/infrastructure/store/role-list.store.ts`):

```ts
async load(): Promise<void> {
  if (!this.isBrowser) return;
  const currentRequest = ++this.requestId;
  this._loading.set(true);
  this._error.set(null);
  try {
    const response = await this.listRoles.execute(this.query());
    if (currentRequest !== this.requestId) return;      // descarta respuestas viejas
    this._items.set(response.items ?? []);
    this._total.set(response.total ?? 0);
  } catch (error) {
    if (currentRequest !== this.requestId) return;
    this._items.set([]);
    this._total.set(0);
    this._error.set(error instanceof Error ? error.message : 'No se pudieron cargar los roles.');
  } finally {
    if (currentRequest === this.requestId) this._loading.set(false);
  }
}
```

✅ Patrón a conservar: estados explícitos (cargando / error con reintento / vacío con limpiar filtros / datos), *debounce*, protección contra carreras.
⚠️ El error se reduce a un `string`: se pierden `status`, `code` y `data` del envelope.

### 6.2 Componentes

- Todos son **standalone** y `OnPush` (48/48). 36 usan plantilla en línea (`template: \``), 12 `templateUrl` (solo en `auth`).
- Inputs/outputs con la API de signals (`[(hidden)]="hiddenColumns"` en `app-column-picker`, `[statusId]`, `[label]` en `app-status-badge`).
- **No hay separación formal contenedor/presentacional**: las páginas son contenedores (inyectan store y casos de uso) y también presentan; los componentes de `shared/ui` y `users/ui/components` sí son presentacionales.
- Composición: el *shell* (`layout/shell/shell.component.ts`) envuelve las rutas protegidas; los modales se implementan dentro de la página con `role="dialog" aria-modal="true"` y cierre con `Escape` (`@HostListener('document:keydown.escape')`), sin *focus trap*.

### 6.3 Estado

| Tipo | Implementación | Ejemplo |
|---|---|---|
| Local de componente | `signal()` / `computed()` en la clase | `deactivatingId`, `modulesLoading` en `role-list.component.ts` |
| De pantalla/feature | Store `@Injectable()` provisto por el componente (`providers: [RoleListStore]`) o por la ruta (`providers: [ROLE_PROVIDERS]`), por lo que muere al salir de la ruta | `RoleListStore` |
| Global de sesión | Puertos + stores en memoria: `InMemoryAccessTokenStore`, `InMemorySessionStateStore` (con `subscribe`), `InMemoryPendingOtpStore`, registrados por token de inyección | `features/auth/infrastructure/session/` |
| Global de UI | Servicios `providedIn: 'root'` con signals | `NavigationAccess`, `CurrentUser`, `UserPhotoSync` |
| Caché de datos del servidor | **No existe**: cada store vuelve a pedir al montar; no hay invalidación ni deduplicación entre pantallas | ❌ |

### 6.4 Capa de API

- **Cliente:** `HttpClient` envuelto en `firstValueFrom` para exponer `Promise` a los casos de uso. El adaptador de autenticación (`auth/infrastructure/adapters/http/http-auth.adapter.ts`) usa **`fetch`** con `AbortController` (timeout de 10 s en el refresh), por lo que **no pasa por los interceptores**. ⚠️
- **Interceptores** (`app.config.ts`): `provideHttpClient(withInterceptors([authInterceptor, credentialsInterceptor]))`. Ambos solo actúan sobre URLs que empiezan por `/api/`, para no enviar credenciales a Firebase o Microsoft ✅.
- **Tipado:** interfaces escritas a mano por feature (`role.model.ts`, `user.model.ts`, `company.model.ts`, …). No se generan desde `tecnica/contratos/frontend-api-contract.yml` del backend. ⚠️
- **Contrato documentado por el backend:** `docs/GUIA_INTEGRACION_FRONTEND_IDENTITY.md` (138 KB), `GUIA_INTEGRACION_FRONTEND_COMPANY.md`, `INTEGRACION_FRONTEND_*_AZURE.md`. El frontend escribe a su vez **solicitudes** al backend (`docs/SOLICITUD_BACKEND_*.md`) ✅ — práctica a conservar.
- **Paginación: tres convenciones distintas** según el recurso, todas aceptadas a mano:

| Recurso | Parámetros de consulta | Respuesta |
|---|---|---|
| Usuarios | `pagina`, `tamanio_pagina`, `busqueda` | `{items, total, pagina, tamanio_pagina, encontrado}` |
| Roles, perfiles, módulos | `page`, `page_size`, `search` | `{items, total, page, page_size}` |
| Auditoría | `limit`, `offset` | `{items, total, limit, offset}` |

`PagedResponse<T>` está definido **cuatro veces** (`modules`, `profiles`, `roles`, `users`).

### 6.5 Autenticación y sesión

| Pieza | Implementación | Estado |
|---|---|---|
| Access token | **Solo en memoria** (`InMemoryAccessTokenStore`), enviado como `Authorization: Bearer` por `authInterceptor` | ✅ |
| Refresh token | Cookie `HttpOnly` emitida por el backend; el navegador la envía a `/api/auth/refresh` (mismo origen vía BFF) | ✅ |
| Restaurar sesión al recargar | `authGuard` (`canMatch`) llama `session.restore()` → `POST /api/auth/refresh`. Las rutas son `RenderMode.Client` porque el servidor no puede resolver la sesión (comentario detallado en `bff/infrastructure/http/routes/app.routes.server.ts`) | ✅ |
| Refresh concurrente | `SessionUseCase.refreshOnce()` comparte una única promesa; tras un fallo hay *cooldown* de 15 s para no esperar dos veces el timeout | ✅ |
| 401 en una llamada | `authInterceptor` refresca una vez y reintenta con `HttpContextToken AUTH_RETRIED`; si vuelve a fallar, navega a `/login` | ✅ |
| Expiración | `expiresAt` se guarda en el estado, pero **no hay refresh proactivo** (se refresca al recibir 401) | ⚠️ aceptable |
| CSRF | Ver §7: el navegador intenta leer `csrf_token` de `document.cookie`; el BFF y el proxy de desarrollo **copian la cookie al header** si falta | ❌ anula el double-submit (S3) |
| Logout | `POST /api/auth/logout` y `logout-all` (este reenvía el Bearer); siempre limpia el estado local en `finally` | ✅ |
| Métodos de login | Usuario/contraseña; Microsoft 365 con **Authorization Code + PKCE** (`state`, `nonce`, `code_verifier` en `sessionStorage`, verificación de `state`); OTP SMS con Firebase Phone Auth; recuperación de contraseña | ✅ |
| Entrega de sesión a Nova | `features/auth/ui/nova-return.ts`: `postMessage` con `targetOrigin` explícito, o redirección validada: el destino debe ser `http(s)` y del **mismo origen** que firmó el backend (`isPureOrigin`, `isHttpUrlFromOrigin`) | ✅ (⚠️ acepta `http:`) |
| Guards | `authGuard` (sesión), `guestGuard` (evita mostrar login con sesión viva), `moduleAccessGuard` (`canActivateChild`, acceso por módulo) | ✅ |

Fragmento (`features/auth/infrastructure/http/auth.interceptor.ts`):

```ts
return next(request).pipe(
  catchError((error: unknown) => {
    if (!(error instanceof HttpErrorResponse) || error.status !== 401) return throwError(() => error);
    if (req.context.get(AUTH_RETRIED)) { redirectToLogin(router); return throwError(() => error); }
    return from(session.refreshOnce()).pipe(
      switchMap((result) => {
        const refreshedToken = result.ok ? accessTokenStore.get() : null;
        if (!refreshedToken) { redirectToLogin(router); return throwError(() => error); }
        return next(req.clone({
          setHeaders: { Authorization: `Bearer ${refreshedToken}` },
          context: req.context.set(AUTH_RETRIED, true),
        }));
      }),
    );
  }),
);
```

### 6.6 Autorización en la UI

- `NavigationAccess` (`layout/shell/navigation-access.ts`) consulta `GET /api/v1/users/{user_code}/effective-access` (el `user_code` se lee decodificando el payload del JWT, solo para UX) y, si el acceso es global o incluye el módulo `SEGURIDAD`, **habilita todas** las rutas de `APP_MODULES`. Si no, solo queda `/dashboard`.
- `moduleAccessGuard` impide entrar por URL directa a un módulo no concedido.
- ⚠️ **Granularidad todo-o-nada:** no hay control por permiso. Los botones *Nuevo*, *Editar*, *Desactivar*, *Bloquear* se muestran a cualquiera que entre al módulo (p. ej. `role-list.component.ts`). Eso no es un agujero si el backend autoriza cada operación, pero **el backend tampoco lo hace hoy** (hallazgo S1 del blueprint backend): hoy cualquier usuario autenticado que llame al API puede ejecutar esas acciones.
- ⚠️ El mensaje de `denial` explica al usuario detalles internos ("El acceso efectivo no incluye el módulo SEGURIDAD").

### 6.7 Manejo de errores

El backend devuelve tres formatos (hallazgo S4 del backend), y el frontend los interpreta en cada feature por separado. El intérprete más completo es `features/users/infrastructure/adapters/user-api-error.ts`:

```ts
/**
 * Traduce los tres formatos de error de Identity a un mensaje en español:
 *  A. dominio `{error: true, message, code, data}`
 *  B. validación `{message, errors: [{loc, type, msg}], code, data}` (siempre 400)
 *  C. `{detail}` (401, CSRF 403, rutas inexistentes)
 */
export function toUserErrorMessage(error: unknown): string { ... }
```

✅ Buenas prácticas presentes: la decisión se toma por `status` y `data` (no por el texto), los campos inválidos se nombran con etiquetas legibles, los motivos de rechazo de foto se traducen desde `data.motivo`, y los valores del servidor (`data.tamano_maximo_bytes`, `data.tipos_admitidos`) prevalecen sobre las constantes del cliente.

⚠️ Problemas:

- **8 intérpretes distintos**: `toMessage` en `roles`, `profiles`, `modules`, `permissions`; `toUserErrorMessage` en `users`; `CompanyApiError` en `companies`; `normalizeHttpError` en `auth`; `toError` en el reset de contraseña. Cada uno decide distinto qué hacer con `message`, `detail` y `data`.
- No hay `ErrorHandler` global ni registro de errores del cliente (`provideBrowserGlobalErrorListeners()` solo los envía a consola).
- No hay páginas 404/403/500: la ruta `**` redirige a `/login`; un módulo no concedido redirige a `/dashboard` sin explicación.
- El BFF tiene sus propios formatos: `{error: 'Internal server error'}` (500), `{error: true, message: 'Service unavailable'}` (502), `{error: 'Too many requests', message}` (429), `{error: 'resource not found'}` (404 en rutas efímeras).

### 6.8 Formularios y validación

- Angular Reactive Forms en las páginas de alta/edición (`user-create`, `user-form`, `role-form`, `profile-form`, `company-request-dialog`, `credentials.page`, `tasa-otp.page`).
- Reglas puras reutilizables en `domain/rules`: documento (DNI/CE/pasaporte), foto (tipo `image/jpeg|png`, ≤ 2 MiB), adjunto (extensiones, ≤ 10 MiB, nombre ≤ 255).
- Política de contraseña replicada en el cliente (mayúscula, minúscula, número y símbolo) — la misma que el backend. ⚠️ Duplicada a mano; si cambia en el backend hay que tocar dos sitios.
- `maxlength` en los campos de búsqueda (`maxlength="50"`).
- Principio declarado en los comentarios y respetado: *"El backend decide; estas reglas solo evitan enviar ~14 MB para recibir un 422"* ✅.

### 6.9 Configuración y variables de entorno

| Variable | Dónde se usa | Expuesta al navegador |
|---|---|---|
| `TASA_SECURITY_API_URL`, `EPHEMERAL_ROUTES`, `REDIS_PASSWORD`, `REDIS_ENDPOINT`, `JWT_PUBLIC_KEY` (ruta al PEM) | BFF, obligatorias (`RequireEnv` aborta si faltan) ✅ | No |
| `ALLOWED_ORIGINS`, `WHITELISTED_IPS`, `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MS`, `TRUST_PROXY_COUNT`, `STATIC_ASSETS_MAX_AGE`, `PORT`, `BIND_ADDRESS`, `NG_ALLOWED_HOSTS`, `LOG_LEVEL` | BFF, opcionales con valores por defecto | No |
| `FIREBASE_*` | BFF, servidos en `GET /api/config/firebase` | Sí (por diseño; no son secretos) |
| `environment.ts` | Navegador | **Sí, y es la de desarrollo** |

- En CI, el `.env` llega como *secret* de Docker BuildKit (`--secret id=app_env`) solo durante el build ✅, pero el BFF lo lee en **runtime** (`import 'dotenv/config'`), así que en producción las variables deben venir del orquestador.
- ❌ `angular.json` **no define `fileReplacements`**: el build de producción usa `src/environments/environment.ts` (`production: false` y la configuración Firebase del proyecto `nova-app-199b2`). Verificado en el bundle: la configuración aparece en `browser/chunk-TGZ4K2UQ.js` (chunk inicial). Consecuencias: `environment.production` es `false` en producción, el adaptador Firebase añade códigos internos a los mensajes visibles, escribe en consola y nunca usa la configuración de runtime del BFF (ver S2).
- No hay `.env.example` versionado (además, `.gitignore` con `.*` lo ignoraría).

### 6.10 Internacionalización, accesibilidad y responsive

| Aspecto | Estado | Evidencia |
|---|---|---|
| i18n | ❌ Textos en español en las plantillas; sin `$localize`/`i18n`. `<html lang="es">` ✅; `auth.languageCode = 'es'` en Firebase | 0 coincidencias de `i18n`/`$localize` |
| Accesibilidad | ✅/⚠️ Buen nivel de base: 189 atributos `aria-*`, 60 `role="alert|status|dialog"`, `<caption class="sr-only">` en tablas, `aria-label` en botones de solo icono. Sin pruebas automatizadas; modales sin *focus trap* ni retorno del foco | `role-list.component.ts`, `user-list.component.ts` |
| Responsive | ⚠️ 36 usos de prefijos Tailwind `sm:/md:/lg:`; el shell colapsa el menú con `matchMedia('(max-width: 899px)')`. Tablas anchas sin vista móvil alternativa | `layout/shell/shell.component.ts:107` |
| Fuentes | ⚠️ `styles.css` declara 3 `@font-face` de ITC Avant Garde (con `font-display: swap`) pero `public/fonts/` solo contiene un README: cada carga produce 3 peticiones 404 y se usa la fuente de respaldo | `public/fonts/README.md` |

---

## 7. Seguridad implementada

| Control | Implementación | Estado |
|---|---|---|
| XSS / HTML crudo | 0 usos de `innerHTML`, `outerHTML`, `bypassSecurityTrust*`, `DomSanitizer`, `insertAdjacentHTML`. Los iconos son plantillas SVG estáticas (comentario explícito en `shared/ui/icon/icon.component.ts`) | ✅ |
| Almacenamiento del access token | Memoria (`InMemoryAccessTokenStore`); nunca en `localStorage`. `sessionStorage` solo para el estado PKCE de O365 y el pedido de retorno a Nova | ✅ |
| Refresh token | Cookie `HttpOnly` del backend, propagada sin modificar por el BFF | ✅ |
| CSRF | El backend usa double-submit (`csrf_token` cookie + `X-CSRF-Token`, `SameSite=lax`, `HttpOnly` configurable con `CSRF_HTTPONLY_COOKIE`, por defecto `False`). El frontend lo lee de `document.cookie`, **pero el BFF (`api.controller.ts:73-76`, `auth.controller.ts:182-185`) y `proxy.conf.cjs` copian el valor de la cookie al header** cuando falta | ❌ el control queda reducido a `SameSite=lax` (S3) |
| CSP | El BFF genera un *nonce* por petición y lo pasa a Angular (`CSP_NONCE` en `app.config.server.ts`), **pero helmet tiene `contentSecurityPolicy: false`**: no se envía ninguna CSP | ❌ (S4) |
| Otros headers | helmet: HSTS 1 año + `preload`, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`. **`express.static` se monta antes de helmet**: los JS/CSS/imágenes salen sin estos headers | ⚠️ (S4) |
| CORS (BFF) | Lista blanca de `ALLOWED_ORIGINS`; **si la variable no está definida, acepta cualquier origen con `credentials: true`** | ⚠️ (S8) |
| Rate limiting (BFF) | `express-rate-limit` en memoria, clave `IP + User-Agent` (eludible cambiando el User-Agent), 100 req/min, exime loopback por defecto | ⚠️ (S9) |
| Secretos en el código | ❌ `keys/private.pem` versionado y copiado a la imagen Docker. Configuración Firebase web en `environment.ts` (no es secreta, pero es la de desarrollo y termina en el bundle de producción) | ❌ (S1, S2) |
| Source maps en producción | El build de producción no genera `.map` (0 archivos) | ✅ |
| Logs del BFF | pino JSON; redacta `cookie`, `code`, `session_state` e `id_token` de URL y `Referer` | ✅ |
| Logs del navegador | `nova-return.ts` solo traza con `isDevMode()` y recorta códigos; pero 8 `console.*` en producción (Firebase, O365, Redis, `main.ts`) y el de Firebase se activa porque `environment.production` es `false` | ⚠️ |
| Validación de redirecciones | Entrega a Nova validada contra el origen firmado por el backend; `postMessage` con `targetOrigin` explícito. Descarga de adjuntos con `window.location.assign(url_descarga)` sin validar el host | ✅/⚠️ |
| Subida de archivos | Validación previa de extensión/tipo y tamaño en el cliente; el backend decide; el BFF amplía el límite JSON solo en las rutas de adjuntos (16 MB) y usuarios (4 MB) | ✅ |
| Host header / SSRF del SSR | `AngularNodeAppEngine({ allowedHosts, trustProxyHeaders: true })` con `NG_ALLOWED_HOSTS` | ✅ |
| Dependencias vulnerables | `bun audit`: **127 vulnerabilidades (2 críticas, 49 altas, 65 moderadas, 11 bajas)**; **23 en dependencias de producción (1 crítica, 13 altas)** | ❌ (S5) |
| Validación de JWT en el BFF | `jose.jwtVerify` RS256 con clave pública; solo se usa para rutas efímeras; no exige `iss`/`aud` | ⚠️ |
| Redis | `redis://` sin TLS | ⚠️ |

---

## 8. Pruebas — estado actual

### 8.1 Organización

- **Ubicación:** colocadas junto al código (`*.spec.ts`), 21 archivos; 4 de ellos son pruebas "de aceptación" transversales en `features/` (`nova-v5-frontend-contract.spec.ts`, `nova-v5-frontend-forms.spec.ts`, `nova-v5-user-actions.spec.ts`, `nova-v5-user-profile-assignments-acceptance.spec.ts`).
- **Herramientas:** `ng test` → builder `@angular/build:unit-test` con runner **Vitest 4.1** en **jsdom**. `vitest.config.ts` y `src/test-setup.ts` existen pero **no se cargan** (la opción `runnerConfig` del builder vale `false` por defecto; el builder inicializa TestBed por su cuenta).
- **Dobles:** `vi.fn()` y objetos literales que imitan `HttpClient`; `HttpTestingController` solo en 2 archivos; `Injector.create` + `runInInjectionContext` para instanciar adaptadores sin TestBed (`nova-v5-frontend-contract.spec.ts`); `vi.hoisted`/`vi.mock` para Firebase.
- **Fixtures:** en línea dentro de cada spec; no hay *builders* ni carpeta de fixtures.
- **CI:** ejecuta `bun test` (el runner nativo de Bun), **no** `ng test` (ver 8.3 y T1).

### 8.2 Tipos de prueba existentes

| Tipo | Existe | Ejemplo real |
|---|---|---|
| Unitarias de dominio/reglas | ✅ (pocas) | `users/domain/entities/user.model.spec.ts`, `shared/utils/utc-date.spec.ts` |
| Unitarias de casos de uso | ✅ | `auth/application/use-cases/session.use-case.spec.ts` (refresh único, *cooldown*, logout), `password-reset.use-case.spec.ts` |
| Unitarias de adaptadores (HTTP simulado) | ✅ | `audit-operation.repository.http.spec.ts` (`HttpTestingController`), `http-password-reset.adapter.spec.ts`, `firebase-phone.adapter.spec.ts` (783 líneas) |
| Guards | ✅ | `auth/infrastructure/guards/guest.guard.spec.ts` |
| Componentes (TestBed + DOM) | ✅ (3) | `audit-list.component.spec.ts`, `otp-input.component.spec.ts`, `nova-v5-user-actions.spec.ts` |
| Contrato de adaptadores (URL, parámetros y cuerpos enviados) | ✅ | `nova-v5-frontend-contract.spec.ts`: verifica `pagina`, `tamanio_pagina`, `busqueda`, rutas por `codigo_usuario_nova` |
| BFF | ✅ (3) | `bff/infrastructure/utils/routes.spec.ts`, `backend-api-url.spec.ts`, `api.controller.profile-assignment.spec.ts` |
| Integración con API simulada (MSW o similar) | ❌ | — |
| Contrato contra el OpenAPI del backend | ❌ | — |
| E2E en navegador | ❌ | `playwright-core` y `chrome-launcher` están en `devDependencies` pero ningún archivo los usa |
| Accesibilidad automatizada | ❌ | — |
| Regresión visual | ❌ | — |
| Seguridad (CSRF, sesión, headers) | ❌ | — |

### 8.3 Resultado medido (2026-11-30)

**Con el runner correcto (`ng test`, Vitest):**

| Métrica | Valor |
|---|---|
| Archivos de test | 21 |
| Tests ejecutados | **182** |
| Aprobados / fallidos / omitidos | **182 / 0 / 0** |
| % de aprobados | 100 % |
| Duración | 25,8 s según Vitest (53 s de reloj con la compilación en frío) |
| Cobertura | **No medible con la configuración del repositorio**: `ng test --coverage` falla con *"The following packages are required but were not found: @vitest/coverage-v8"* |

**Cobertura** (medida en una copia del repositorio a la que se añadió `@vitest/coverage-v8@4.1.10`):

| Alcance | Líneas | Sentencias | Ramas | Funciones |
|---|---|---|---|---|
| Solo archivos que algún test importa (83 archivos; lo que reporta Vitest por defecto) | 61,97 % | 59,15 % | 54,5 % | 49,58 % |
| **Todo `src/app` (216 archivos)** | **31,1 %** (1.756/5.646) | 32,66 % | 33,77 % | 22,62 % |

Cobertura de líneas por área, sobre todo `src/app`: `audit` 83,3 % · `users` 47,8 % · `shared` 43,4 % · `auth` 38,2 % · `profiles` 36,8 % · BFF 21,8 % · `roles` 18,8 % · `modules` 12,3 % · **`companies`, `permissions`, `organization`, `dashboard` y `layout/shell`: 0 %**. 107 de 216 archivos tienen 0 %; entre ellos `role-list.component.ts`, `user-create.component.ts`, `company-detail.component.ts`, `reset-password-dialog.component.ts`, `auth.controller.ts`, `app.controller.ts` y `middleware.ts` del BFF.

**Con el runner que usa el CI (`bun test`):**

| Métrica | Valor |
|---|---|
| Tests | 139 en 21 archivos (el JUnit registra 137) |
| Aprobados / fallidos / errores | **57 / 82 / 2** |
| % de aprobados que calcula `parse-report.js` | 57 / 137 = **41,6 %** |
| Duración | 5,9 s |

Causa de los fallos: `bun test` no es Vitest ni compila Angular. Errores típicos de la salida:

- `ReferenceError: describe is not defined` (los specs que dependen de `globals` de Vitest, p. ej. `http-password-reset.adapter.spec.ts`).
- `TypeError: vi.hoisted is not a function` (`firebase-phone.adapter.spec.ts`).
- `TypeError: null is not an object (evaluating 'this.platform.injector')` en todo test con TestBed (`audit-list.component.spec.ts` y demás): no se inicializa el entorno de Angular.

Es decir: **los 82 fallos son del runner, no del código**, y por eso mismo el CI no protege nada. Hay dos ramas remotas que intentaron corregirlo y no se fusionaron: `origin/fix/ci-angular-test-runner` (2026-09-25) y `origin/fix/testbed-ci-runner` (2026-09-28).

### 8.4 Lo que no existe hoy

❌ Cobertura medible y con umbral · ❌ Pruebas de integración con API simulada (MSW) · ❌ Pruebas de contrato contra el OpenAPI · ❌ E2E en navegador real · ❌ Accesibilidad automatizada (axe) · ❌ Pruebas de seguridad (CSRF, expiración de sesión, headers, DAST) · ❌ Regresión visual · ❌ Rendimiento (Lighthouse) · ⚠️ Componentes de pantalla casi sin pruebas (3 de 48 componentes con test de DOM).

---

## 9. Calidad estática

| Herramienta | Configuración | Dónde corre | Hallazgos medidos |
|---|---|---|---|
| TypeScript strict | `tsconfig.json` (ver §1) + `strictTemplates` | Implícito en `ng build` (local; el build no corre en MR) | `tsc -p tsconfig.app.json` y `tsconfig.spec.json`: **0 errores** ✅ |
| ESLint / angular-eslint | **No existe** | — | ❌ |
| Prettier | `.prettierrc` (100 columnas, comillas simples, parser `angular` en HTML) | **Ningún lado** | `prettier --check`: 262 de 264 archivos fallan (finales CRLF por `core.autocrlf=true`); **126 de 264** fallan aun ignorando los finales de línea |
| `.editorconfig` | UTF-8, 2 espacios, comillas simples en TS | IDE | — |
| `.gitattributes` | **No existe** (sin normalización de finales de línea) | — | ❌ |
| Pre-commit (husky/lint-staged/lefthook) | **No existe**; además `.gitignore` con `.*` ignoraría `.husky/` | — | ❌ |
| Budgets de Angular | initial 500 kB / 1 MB; estilos por componente 4 kB / 8 kB | `ng build` | Dentro del presupuesto (406,51 kB) ✅ |
| `bun audit` | — | Ningún lado | 127 vulnerabilidades (ver §7) |

Otros indicadores: 1 `any` en producción y 33 en specs; 0 `@ts-ignore`; 1 `TODO`; 8 `console.*` en código de producción.

---

## 10. Rendimiento

Build de producción medido (`ng build --configuration production`): **62 s** de reloj (41,6 s de generación).

| Métrica | Valor |
|---|---|
| JS + CSS inicial | **406,51 kB** sin comprimir · **110,43 kB** transferidos (estimación del CLI) ✅ |
| Mayor chunk inicial | `chunk-5SGJJPIM.js` 176,66 kB (52,50 kB transferidos) — runtime de Angular |
| CSS global | 62,14 kB (10,32 kB transferidos) |
| Chunks *lazy* | 78 en el navegador; el mayor es el SDK de Firebase (`index-esm`, 127,34 kB / 30,99 kB), cargado con `import()` solo en el flujo OTP ✅ |
| Componentes *lazy* más pesados | `user-detail` 35,03 kB, `company-list` 30,16 kB, `user-create` 29,55 kB, `role-list` 28,50 kB |
| Total JS del navegador | ~1,1 MB en 89 archivos (todo, incluidos los *lazy*) |
| Servidor | `server.mjs` 1,38 MB; `dist/server` 3,2 MB |
| Prerender | 0 rutas (todas `RenderMode.Client`) |
| Source maps | 0 |

- **Code splitting:** ✅ cada feature y cada página es *lazy* (`loadChildren` + `loadComponent`); los *providers* de la feature se registran en la ruta.
- **Caché:** `outputHashing: "all"` y `express.static` con `maxAge` 1 año (`STATIC_ASSETS_MAX_AGE`) ✅; `index: false` para que el HTML pase por el SSR.
- **Imágenes:** SVG de marca en `public/images/brand`; las fotos de usuario se piden como URL firmada temporal y se reintentan una vez si vencen ✅. No se usa `NgOptimizedImage`.
- **Fuentes:** 3 peticiones 404 por carga (archivos ausentes, ver §6.10).
- **Hidratación:** `provideClientHydration(withEventReplay())` está activo, pero como todas las rutas son `RenderMode.Client` no hay nada que hidratar.
- **Core Web Vitals / Lighthouse:** **no se pudieron medir**. El BFF exige al arrancar Redis, la clave pública JWT y el API de backend (`await redisService.initialize()` en `server.ts`), y en el entorno de análisis no había esos servicios. Queda como acción en la Parte III (Lighthouse CI contra `dev`).

---

## 11. CI/CD y despliegue

```
stages: info → test → build-and-push → trigger-deploy
```

| Job | Qué hace | Problema |
|---|---|---|
| `info` | Imprime variables | — |
| `run_tests` | `node:26-alpine`, `npm install -g bun` (sin versión), `bun install`, `bun test --reporter=junit ... || true`, luego `parse-report.js` | Runner equivocado (§8.3); `|| true`; `bun install` sin `--frozen-lockfile`; sin cobertura |
| `build_and_push_acr` | `docker build --secret id=app_env,src=$ENV_FILE -f cloud/Dockerfile`, tags `$IMAGE_TAG` **y `latest`**, push a ACR | **Solo en push** a `developer`, `release-*` o tag: en un MR **nunca se verifica que compile** |
| `trigger_deploy` | Dispara `$DEPLOY_PROJECT` con `strategy: depend` | — |

- **Entornos:** MR/push a `developer` → `dev`; `release-*` → `qa`; tag `vX.Y.Z` protegido → `prd` (mismo modelo que el backend ✅).
- **Filtro de cambios:** el pipeline solo corre si cambian `.gitlab-ci.yml`, `cloud/**`, `public/**` o `src/**`. ⚠️ Un cambio solo en `package.json` o `bun.lock` (p. ej. un parche de seguridad) **no dispara el pipeline**.
- **Gate de pruebas:** `parse-report.js` exige `MIN_PASS_RATE` (por defecto **90**). `.gitlab-ci.yml` ya no define la variable (una versión anterior tenía `MIN_PASS_RATE: 0`, visible en el diff de `origin/fix/ci-angular-test-runner`). Con 41,6 % de aprobados, el job **falla** salvo que la variable esté definida en la configuración del proyecto GitLab; **no se pudo verificar** cuál de las dos situaciones ocurre hoy. En ambos casos el resultado no tiene relación con la calidad del código.
- **Imagen (`cloud/Dockerfile`):** multi-stage `node:26-alpine`, instala Bun sin versión, `bun install --frozen-lockfile` ✅, build con el `.env` montado como secreto ✅, *runtime* con usuario no-root UID 10001 ✅, `EXPOSE 5010`, `CMD ["bun", "dist/tasa-security-app/server/server.mjs"]`. ⚠️ Copia `keys/` completo (incluida `private.pem`), ejecuta el servidor SSR con Bun (Angular SSR se soporta oficialmente en Node), sin `HEALTHCHECK`, sin `NODE_ENV=production`.
- **Servidor web:** no hay nginx; el propio Express sirve estáticos, SSR y proxy.
- **Gates de calidad:** ninguno efectivo (sin lint, sin type-check en MR, sin build en MR, sin cobertura, sin auditoría, sin escaneo de imagen).

---

## 12. Documentación y forma de trabajo

| Recurso | Contenido | Valor |
|---|---|---|
| `README.md` | Plantilla del Angular CLI + guía de OTP/Firebase en loopback (`127.0.0.1`) | ⚠️ Mezclado; menciona `ng e2e` (no existe) y no explica variables, BFF, Redis ni tests |
| `design.md` | Design system con tokens en YAML (colores, tipografía, espaciado) | ✅ |
| `docs/GUIA_INTEGRACION_FRONTEND_*.md`, `docs/INTEGRACION_FRONTEND_*_AZURE.md` | Contratos y guías que entrega el backend (copiadas al repo) | ✅ (⚠️ copias manuales que pueden desfasarse del backend) |
| `docs/SOLICITUD_BACKEND_*.md` | Pedidos formales del frontend al backend (alta de usuario, empresas, usuarios) | ✅ Práctica a conservar |
| `docs/CAMBIOS_FRONTEND_V1_20_USUARIOS_Y_AUDITORIA.md` | Registro de cambios por versión funcional | ✅ |
| `docs/otp-local-firebase-runbook.md` | Runbook de OTP local | ✅ |
| `docs/nova-v5-*.md`, `docs/user-profile-assignments*.md` | Alineación y verificación con la API V5 | ⚠️ `nova-v5-frontend-alignment.md` dice que Módulos "conserva su mock" (ya usa HTTP; `module.repository.mock.ts`, 134 líneas, es código muerto) |
| `docs/bc01/README.md` | Entrega inicial de autenticación | ⚠️ Desactualizado (describe `MockAuthApi`, `AuthFacade` e hidratación desde `sessionStorage`) |
| `.vscode/mcp.json` | Servidor MCP del Angular CLI para asistentes de IA | ✅ |
| `CLAUDE.md` / `AGENTS.md`, specs SDD (`.kiro/specs`) | **No existen** (el backend sí tiene specs y *skills*) | ❌ |

**Commits:** Conventional Commits con *scope* (`feat(users): …`, `fix(companies): …`) en 105 de 150 commits; el resto son *merges*. Idioma mixto (inglés y español) en los mensajes.
**Ramas:** `feature/*` / `feat/*` / `fix/*` → `developer` → `release-*` → tag `vX.Y.Z`. Conviven `feature/` y `feat/`, y hay ramas personales largas (`identity_prototype`, `hexa_users`).

### 12.1 Comandos locales (verificados)

```powershell
bun install --frozen-lockfile        # 580 paquetes, ~32 s en limpio
bun run start                        # ng serve en http://localhost:4200 con proxy.conf.cjs (backend en :8000)
bun run start:loopback               # 127.0.0.1:4200 (necesario para Firebase Phone Auth)
bun run serve:ssr:dev                # build de desarrollo + BFF en :5010 (requiere .env, Redis y keys/public.pem)
bun run build                        # build de producción (~62 s)
bun run test                         # ng test (Vitest); NO usar `bun test`
npx ng test --watch=false --coverage # falla: falta @vitest/coverage-v8
```

---

# PARTE II — DIAGNÓSTICO: BRECHAS Y OPORTUNIDADES DE MEJORA

Prioridades (las mismas del blueprint backend): **P0** bloqueante, corregir ya · **P1** antes de replicar en nuevos proyectos · **P2** mejora continua.

## 13. Pruebas y CI

| ID | Hallazgo | Evidencia | Riesgo | Acción | Prio |
|---|---|---|---|---|---|
| **T1** | El CI ejecuta las pruebas con el **runner equivocado**. | `.gitlab-ci.yml`: `bun test ...`. Local: `bun test` → 57 aprobados / 82 fallidos / 2 errores (`describe is not defined`, `vi.hoisted is not a function`, `this.platform.injector` nulo); `ng test` → 182/182. | El resultado del CI no dice nada del código: o el pipeline está siempre rojo, o el umbral se bajó hasta dejarlo pasar. Un test rojo deja de significar algo. | Reemplazar por `bun run test -- --watch=false --coverage` (o `npx ng test`). Fusionar o cerrar `fix/ci-angular-test-runner` y `fix/testbed-ci-runner`. | **P0** |
| **T2** | `|| true` en el comando de test y gate por % de aprobados en lugar de "todo en verde". | `bun test ... || true`; `parse-report.js` con `MIN_PASS_RATE` (90 por defecto, antes 0 en el YAML). | Se puede desplegar con tests fallando. | Quitar `|| true`; el job falla si falla un test. Eliminar `parse-report.js` (Vitest ya devuelve código de salida y JUnit). | **P0** |
| **T3** | La cobertura no se puede medir y no tiene umbral. | `ng test --coverage` → falta `@vitest/coverage-v8`. Cobertura real 31,1 % de líneas; 107 de 216 archivos al 0 %. | Se escribe código sin pruebas sin que nadie lo vea; la cifra por defecto (62 %) engaña porque solo cuenta archivos importados por algún test. | Añadir `@vitest/coverage-v8`, `coverageInclude: ["src/app/**/*.ts"]`, `coverageExclude` de specs y `coverageThresholds` en `angular.json`; publicar Cobertura XML en GitLab. Umbral inicial 30 % y subirlo cada sprint hasta la meta de §21. | **P0** |
| **T4** | En un MR no se ejecuta ni el build, ni el type-check, ni lint, ni formato. | `build_and_push_acr` solo tiene `rules` de push; no hay ESLint; Prettier no corre (126 archivos fuera de formato). | Se fusiona código que no compila o que rompe `strictTemplates` y se descubre en `developer`. | Job `quality` en MR: `ng build` (o `ng build --configuration production`), `tsc --noEmit -p tsconfig.spec.json`, `eslint`, `prettier --check`. | **P0** |
| **T5** | No hay E2E. | `playwright-core` y `chrome-launcher` instalados sin uso; README menciona `ng e2e` inexistente. | Regresiones de flujo completo (login → refresh al recargar → operación → logout; OTP; O365) solo se detectan manualmente en QA. | Playwright Test con proyecto contra `dev` desplegado (§21). | P1 |
| **T6** | No hay integración con API simulada ni contrato contra el OpenAPI. | Los dobles imitan `HttpClient` con objetos literales; 2 archivos usan `HttpTestingController`. | Un cambio de contrato del backend (p. ej. `page` → `pagina`) rompe la UI sin que falle ningún test. | MSW (`msw/node`) para pruebas de páginas con el interceptor real; tipos generados desde el OpenAPI y test de *drift* (§19.3, §21). | P1 |
| **T7** | Componentes de pantalla casi sin pruebas. | 3 de 48 componentes con test de DOM; `companies`, `permissions`, `organization`, `layout/shell` al 0 %. | Los componentes concentran lógica (E1) y no tienen red. | Pruebas de componente por cada página (estados cargando/error/vacío/datos y acciones), empezando por las de más de 400 líneas. | P1 |
| **T8** | Configuración de pruebas engañosa. | `vitest.config.ts` y `src/test-setup.ts` no se cargan (`runnerConfig=false`). | Alguien ajusta `vitest.config.ts` creyendo que cambia algo. | Eliminar ambos o activarlos con `"runnerConfig": "vitest.config.ts"` y una única fuente de verdad. | P1 |
| **T9** | Pipeline no se dispara por cambios de dependencias. | `changes:` no incluye `package.json` ni `bun.lock`. | Un parche de seguridad de dependencias se fusiona sin pasar por CI. | Añadir `package.json`, `bun.lock`, `angular.json`, `tsconfig*.json`, `proxy.conf.cjs`. | P1 |
| **T10** | Versiones flotantes de herramientas. | `npm install -g bun` sin versión en CI y Dockerfile; `node:26-alpine` sin *digest*; `bun install` sin `--frozen-lockfile` en CI. | Builds no reproducibles. | Fijar `packageManager` en `package.json`, imagen `oven/bun:<versión>` o Node por versión exacta, `--frozen-lockfile`. | P1 |
| **T11** | Specs muy grandes y escritos en una línea. | `firebase-phone.adapter.spec.ts` 783 líneas, `nova-return.spec.ts` 784; `audit-list.component.spec.ts` con tests completos en una sola línea. | Difíciles de leer y mantener; Prettier los rompería. | Formatear, dividir por comportamiento y extraer *builders* (`aUser()`, `aRole()`). | P2 |

## 14. Seguridad

| ID | Hallazgo | Evidencia | Riesgo | Acción | Prio |
|---|---|---|---|---|---|
| **S1** | **Clave privada RSA versionada** y copiada a la imagen. | `git ls-files keys` → `keys/private.pem` (desde `36bf1fa`, 2026-07-09). `.gitignore` tiene `./keys`, regla inválida (`git check-ignore --no-index keys/nuevo.pem` → no ignorado). `cloud/Dockerfile`: `COPY --from=builder /app/keys ./keys`. El BFF solo necesita la **pública** (`JWT_PUBLIC_KEY`). | Si esa clave firma o firmó tokens en algún entorno, cualquiera con acceso al repo o a la imagen puede emitir tokens válidos. El historial de git la conserva aunque se borre. | Tratarla como **comprometida**: rotar el par en todos los entornos; borrar del repo y del historial (`git filter-repo`) o, como mínimo, dejar de usarla; corregir `.gitignore` (`/keys/`); la imagen solo recibe la pública, montada como secreto. Activar gitleaks. | **P0** |
| **S2** | **El build de producción usa la configuración de desarrollo.** | `angular.json` sin `fileReplacements`; en el bundle: `browser/chunk-TGZ4K2UQ.js` contiene `nova-app-199b2.firebaseapp.com` y la `apiKey`. `firebase-phone.adapter.ts:319-331` muestra códigos internos y escribe en consola si `!environment.production`. | Producción usa el proyecto Firebase de desarrollo, muestra detalles internos al usuario y nunca usa la configuración de runtime del BFF (`/api/config/firebase`). | Añadir `fileReplacements` en la configuración `production`, o mejor eliminar `environments/` y cargar toda la configuración en runtime desde el BFF. Test que falle si el bundle de producción contiene `production:!1` o la config de desarrollo. | **P0** |
| **S3** | **El BFF anula el CSRF double-submit.** | `api.controller.ts:73-76` y `auth.controller.ts:182-185`: si la petición no trae `X-CSRF-Token`, el BFF lo rellena con el valor de la cookie `csrf_token`. `proxy.conf.cjs` hace lo mismo en desarrollo. El backend usa `SameSite=lax` (`settings.py: csrf_samesite_cookie="lax"`). | La defensa queda reducida a `SameSite=lax`. Con más de 30 aplicativos NOVA bajo el mismo dominio registrable, un XSS o un subdominio comprometido de cualquiera de ellos es *same-site* y puede ejecutar acciones (bloquear usuarios, asignar perfiles) con la sesión de la víctima. | Quitar la copia en BFF y proxy. Elegir **un** modelo y documentarlo en ADR: (a) cookie `csrf_token` legible por JS (`CSRF_HTTPONLY_COOKIE=false`) y el navegador envía el header (lo que ya hace `credentialsInterceptor`); o (b) BFF como único dueño de la sesión: emite su propio token CSRF ligado a la sesión y **valida** (no rellena) el header. Prueba automatizada: POST sin header → 403. | **P0** |
| **S4** | **Sin Content-Security-Policy** y headers incompletos en estáticos. | `middleware.ts`: `contentSecurityPolicy: false` (el *nonce* se genera y se pasa a Angular pero no se usa). `server.ts:111-118`: `express.static` antes de `helmet`. | Sin CSP, cualquier XSS ejecuta script arbitrario y puede leer el access token en memoria. Los JS/CSS salen sin `nosniff` ni `X-Frame-Options`. | CSP estricta con nonce (`script-src 'self' 'nonce-…' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`, `connect-src` con Firebase/Microsoft), primero en `Report-Only`; mover `helmet` antes de `express.static`. Test de headers. | **P0** |
| **S5** | **Dependencias con vulnerabilidades conocidas.** | `bun audit`: 127 (2 críticas, 49 altas). Producción: 23 en 10 paquetes, entre ellas **crítica** `proxy-addr <2.0.8` (vía `express`, suplantación de IP) y **altas** en `@angular/platform-server <21.2.22` (XSS y SSRF en SSR; instalado 21.2.17), `@angular/core|common|compiler <21.2.20`, `@angular/router <21.2.25`, `@angular/ssr <21.2.23`, `body-parser`, `qs`, `@grpc/grpc-js`. Desarrollo: crítica `piscina` (vía `@angular/build`). | Vulnerabilidades explotables en el BFF expuesto a Internet. | `bun update` dentro del rango 21.2.x hoy; job `bun audit --audit-level=high` bloqueante; Renovate/Dependabot semanal. | **P0** |
| **S6** | Autorización de la UI todo-o-nada y backend sin control por endpoint. | `navigation-access.ts`: módulo `SEGURIDAD` → todas las rutas; botones de escritura visibles siempre. Backend: hallazgo S1 de su blueprint. | Escalamiento de privilegios (el riesgo real está en el backend; la UI no lo agrava, pero tampoco ayuda). | Backend primero (`require_permission`). En el frontend: directiva/guard por permiso (`*appCan="'IDENTITY.USER.BLOCK'"`, `canMatch: [permissionGuard('...')]`) alimentados por el acceso efectivo. | P1 |
| **S7** | Un solo proceso hace de servidor web, BFF y proxy, sin límites coherentes. | `express.json({limit:'16mb'})` por regex de ruta; proxy genérico `/api/v1/*splat` sin lista blanca; `/eph/:token` reenvía cualquier *query* al backend. | Superficie amplia en el componente expuesto. | Lista blanca de prefijos en `ApiController`; límites por ruta documentados; considerar subir archivos directo a Blob con SAS en lugar de base64 por JSON. | P1 |
| **S8** | CORS permisivo por defecto. | `middleware.ts`: si `ALLOWED_ORIGINS` no está definida, `callback(null, true)` para cualquier origen con `credentials: true`. | Una configuración olvidada en un entorno abre lecturas con credenciales desde cualquier origen. | *Fail-fast*: en producción el arranque falla si falta `ALLOWED_ORIGINS` (igual que el backend con `*`). Como la app es *same-origin*, lo normal es no habilitar CORS. | P1 |
| **S9** | Rate limit en memoria y fácil de eludir. | `express-rate-limit` sin *store*; clave `IP + User-Agent`; Redis ya está disponible. | Con varias réplicas no se comparte; rotar el User-Agent lo elude. | `rate-limit-redis`, clave solo por IP (respetando `trust proxy`) y límites específicos para `/api/auth/*`. | P1 |
| **S10** | Formatos de error del BFF distintos al envelope del backend. | `{error:'Internal server error'}`, `{error:true,message}`, `{error:'Too many requests',message}`, `{error:'resource not found'}`. | Un parser más en el cliente; pistas para un atacante. | Mismo envelope que el backend (`{error, message, code, data, correlation_id}` o RFC 9457) en todo el BFF. | P1 |
| **S11** | Descarga de adjuntos sin validar el destino. | `company-detail.component.ts:396`: `window.location.assign(link.url_descarga)`. | Si el backend devolviera una URL manipulada, el navegador navega a cualquier sitio. | Validar que el host pertenezca al dominio de Blob Storage configurado antes de navegar. | P2 |
| **S12** | Redis sin TLS y JWT del BFF sin `iss`/`aud`. | `redis.service.ts`: `redis://`; `auth.ts`: `jwtVerify(..., { algorithms: ['RS256'] })`. | Tráfico de rutas efímeras en claro dentro de la red; tokens de otra audiencia aceptados. | `rediss://`; exigir `issuer` y `audience` (alineado con S2 del backend). | P2 |
| **S13** | `.gitignore` con `.*`. | `git check-ignore --no-index .env.example .dockerignore .eslintrc.json .husky/pre-commit` → todos ignorados por `.gitignore:9`. | Archivos de seguridad y calidad (`.env.example`, `.gitleaks.toml`, `.husky`) no se pueden versionar sin `-f`. | Eliminar `.*` y listar solo lo que se quiere ignorar. | P1 |
| **S14** | Redirección a Nova acepta `http:`. | `nova-return.ts:296-307`. | *Downgrade* a HTTP si el backend firma un origen `http`. | En producción exigir `https:`. | P2 |

## 15. Estructura y diseño

| ID | Hallazgo | Evidencia | Acción | Prio |
|---|---|---|---|---|
| **E1** | Componentes gigantes con lógica de negocio. | `user-detail.component.ts` 1.060 líneas (10 `inject`, 31 signals, ~49 métodos), `user-create` 737, `user-form` 541, `role-list` 493, `user-list` 487, `company-detail` 469; 7 componentes > 400 líneas. | Página = contenedor delgado + componentes presentacionales + *store*/fachada por pantalla. Límite de ~300 líneas por componente (regla de lint `max-lines`). | P1 |
| **E2** | La UI se salta la capa de aplicación y cruza features. | 11 componentes inyectan `*RepositoryPort` directamente; `users` importa puertos de `profiles`, `roles`, `modules`; `organization.page.ts`, `current-user.ts`, `navigation-access.ts` y `nova-return.ts` usan `HttpClient` directamente. | Regla: UI → casos de uso/fachadas → puertos. Lo que otra feature necesita se expone por una API pública (`index.ts`) o se mueve a `shared`. Verificarlo con `eslint-plugin-boundaries`. | P1 |
| **E3** | Contrato y manejo de errores duplicados a mano. | 8 intérpretes de error; `PagedResponse<T>` 4 veces; `readCookie` 4 veces; tres convenciones de paginación (§6.4); política de contraseña duplicada del backend. | `core/api`: tipos generados desde OpenAPI, un `ApiError` + `parseApiError()`, un `Page<T>` con adaptadores por convención mientras el backend unifica. Pedir al backend una sola paginación (`pagina`, `tamanio_pagina`, `total`, como fija su blueprint §17.3). | P1 |
| **E4** | Dos clientes HTTP. | `http-auth.adapter.ts` usa `fetch`; el resto `HttpClient`. | Todo por `HttpClient` (timeouts con `timeout()` de RxJS); así los interceptores (correlation id, errores) aplican a todas las llamadas. | P2 |
| **E5** | Front y BFF en el mismo proyecto sin frontera clara. | `src/app/bff` dentro de `src/app`; `tsconfig.app.json` incluye ambos; `package.json` mezcla `express`, `redis`, `pino` con Angular; los specs del BFF los recoge `ng test` (jsdom) aunque `tsconfig.spec.json` los excluye. | `src/server/` con su propio `tsconfig.server.json`, tests en entorno `node` y dependencias separadas lógicamente. | P2 |
| **E6** | Convenciones irregulares. | `cases/` vs `use-cases/`; `.page.ts` vs `.component.ts`; `auth/ui/routes.ts` y `dashboard/routes.ts` fuera de `routes/`; `companies` sin `application/`. | Unificar según §18 y generar con un *schematic* propio. | P2 |
| **E7** | Código y documentación muertos o desactualizados. | `module.repository.mock.ts` sin referencias; `ephemeral-route-adapter.ts` sin consumidores; `docs/bc01/README.md` y `nova-v5-frontend-alignment.md` describen código que ya no existe; README con plantilla del CLI. | Borrar lo muerto; README verificado en CI (`make check`/scripts iguales al pipeline). | P2 |
| **E8** | Dependencias mal clasificadas o sin uso. | `@types/cors` en `dependencies`; `playwright-core` y `chrome-launcher` sin uso. | Mover a `devDependencies`; eliminar lo que no se use (o usarlo en E2E). | P2 |

## 16. Rendimiento, accesibilidad y UX

| ID | Hallazgo | Evidencia | Acción | Prio |
|---|---|---|---|---|
| **R1** | Fuentes declaradas que no existen. | `public/fonts/` solo tiene `README.md`; 3 `@font-face` en `styles.css`. | Incluir los `.woff2` licenciados (con `preload` del peso 400) o quitar las declaraciones. | P2 |
| **R2** | Sin caché de datos del servidor. | Cada *store* vuelve a pedir al montar; `NavigationAccess` pide `/api/v1/modules?page_size=500` en cada cambio de usuario. | Caché por recurso con invalidación tras escrituras (`httpResource`/`resource()` de Angular, o TanStack Query for Angular). | P2 |
| **R3** | Sin métricas de rendimiento. | Lighthouse no se pudo ejecutar (dependencias de runtime del BFF). | Lighthouse CI contra `dev` con presupuestos (§21). | P2 |
| **R4** | Sin i18n. | Textos en plantillas. | Si el producto es solo en español, documentarlo en un ADR y centralizar los mensajes de error en un catálogo; si no, `@angular/localize`. | P2 |
| **A1** | Accesibilidad sin verificación automática. | Buen marcado (189 `aria-*`, 60 `role`), pero sin axe ni pruebas de teclado. | `@axe-core/playwright` en E2E y regla `@angular-eslint/template/accessibility`. Meta WCAG 2.1 AA. | P1 |
| **A2** | Modales sin gestión de foco. | `role="dialog" aria-modal="true"` + `Escape`, sin *focus trap* ni retorno del foco (`role-list`, `user-list`, `profile-list`, …). | `<dialog>` nativo con `showModal()` o `@angular/cdk/a11y` `cdkTrapFocus`; un componente `app-dialog` compartido. | P1 |
| **A3** | Sin páginas de error. | `**` → `/login`; acceso denegado → `/dashboard` silencioso. | Páginas 404, 403 y 500 con mensaje y acción. | P2 |

## 17. Observabilidad y operación

| ID | Hallazgo | Evidencia | Acción | Prio |
|---|---|---|---|---|
| **O1** | Sin registro de errores del cliente. | No hay `ErrorHandler` propio; `provideBrowserGlobalErrorListeners()` solo escribe en consola. | Application Insights (JS SDK) o Sentry con `ErrorHandler` global, sin PII ni tokens, con *release* = SHA. | P1 |
| **O2** | Sin correlation id hacia el backend. | `exposedHeaders: ['X-Request-ID']` pero nadie lo genera; pino-http asigna `req.id` y no se propaga en `fetch`. | El BFF genera/propaga `X-Request-ID` al backend y lo devuelve; el interceptor lo añade a los errores mostrados ("Código de soporte: …"). Alineado con O1 del backend. | P1 |
| **O3** | Health checks que siempre responden 200. | `app.controller.ts`: `/ready` → 200 sin comprobar Redis ni el backend; montados después de `jwtAuth` y del *rate limit*. | `/ready` 503 si Redis no responde; `HEALTHCHECK` en la imagen; excluirlos del *rate limit* por ruta (ya se hace) y montarlos antes de `jwtAuth`. | P1 |
| **O4** | Imagen etiquetada también como `latest` y sin escaneo. | `docker push ...:latest`. | Desplegar por SHA/tag inmutable; Trivy bloqueante; SBOM. | P2 |
| **O5** | El SSR se ejecuta con Bun. | `CMD ["bun", ...server.mjs]`. | Node LTS en runtime (plataforma soportada por `@angular/ssr`), o documentar la decisión en un ADR con pruebas de humo. | P2 |

---

# PARTE III — ESTÁNDAR OBJETIVO PARA NUEVOS PROYECTOS FRONTEND

## 18. Estructura de repositorio objetivo

```
<aplicativo>-app/
├── src/
│   ├── app/                              # Navegador (Angular)
│   │   ├── app.config.ts                 # Providers globales: router, HttpClient + interceptores, ErrorHandler
│   │   ├── app.routes.ts                 # Solo rutas de primer nivel (lazy) + 404
│   │   ├── core/                         # Infraestructura transversal, sin UI de negocio
│   │   │   ├── api/
│   │   │   │   ├── generated/schema.d.ts # ← generado desde el OpenAPI del backend (no se edita)
│   │   │   │   ├── api-error.ts          # ApiError + parseApiError(): ÚNICO intérprete del envelope
│   │   │   │   ├── page.ts               # Page<T>, PageQuery y adaptadores de paginación
│   │   │   │   └── interceptors/         # auth, csrf, correlation-id, error
│   │   │   ├── auth/                     # Sesión, token en memoria, guards, permisos (can(), permissionGuard)
│   │   │   ├── config/                   # Config de runtime (GET /api/config), sin environments con valores
│   │   │   ├── observability/            # ErrorHandler global + Application Insights/Sentry
│   │   │   └── layout/                   # Shell, menú, cabecera, páginas 403/404/500
│   │   ├── shared/
│   │   │   ├── ui/                       # Componentes presentacionales (dialog, table, form-field, badge…)
│   │   │   └── util/                     # Funciones puras sin dependencias de features
│   │   └── features/
│   │       └── <feature>/
│   │           ├── index.ts              # API pública de la feature (lo único importable desde fuera)
│   │           ├── <feature>.routes.ts   # Rutas + providers de la feature
│   │           ├── domain/               # models (alias de tipos generados), rules (puras), ports
│   │           ├── application/          # use-cases/ y facades/ (estado por pantalla con signals)
│   │           ├── infrastructure/       # adapters/<recurso>.http.ts, providers.ts
│   │           └── ui/
│   │               ├── pages/<pantalla>/ # contenedores delgados (≤ 300 líneas)
│   │               └── components/<x>/   # presentacionales: solo input()/output()
│   ├── server/                           # BFF (Express) — opcional, ver nota
│   │   ├── server.ts                     # composición: headers → static → CSRF → rutas → SSR
│   │   ├── config.ts                     # validación fail-fast de variables (zod)
│   │   ├── http/                         # proxy con lista blanca, envelope de error, correlation id
│   │   ├── security/                     # helmet+CSP, rate limit (Redis), CSRF (valida, no rellena)
│   │   └── health.ts                     # /health y /ready (503 si falla una dependencia)
│   ├── index.html
│   └── styles.css
├── tests/
│   ├── integration/<feature>/*.int.spec.ts   # páginas reales + interceptores + MSW (API simulada)
│   ├── contract/                             # drift OpenAPI ↔ tipos generados; fixtures MSW validados contra el schema
│   ├── msw/handlers.ts                       # handlers compartidos (generados o tipados con el schema)
│   └── fixtures/                             # builders: aUser(), aRole(), aPage()
├── e2e/
│   ├── playwright.config.ts
│   ├── specs/<flujo>.e2e.ts                  # login, refresh al recargar, CRUD, logout, expiración
│   ├── a11y/*.a11y.ts                        # axe por pantalla
│   └── security/*.sec.ts                     # CSRF, headers, sesión, redirecciones
├── public/                                   # favicon, imágenes, fuentes (presentes de verdad)
├── deploy/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── nginx.conf                            # solo si NO hay BFF
├── docs/
│   ├── adr/NNNN-<decision>.md
│   ├── contracts/                            # enlace/versión del OpenAPI consumido (no copias manuales)
│   ├── requests/                             # solicitudes al backend (práctica heredada ✅)
│   └── specs/<feature>/{requirements,design,tasks}.md
├── .gitlab-ci.yml
├── .gitattributes                            # * text=auto eol=lf
├── .gitignore                                # SIN `.*`
├── .gitleaks.toml
├── .env.example                              # todas las variables del BFF, sin valores reales
├── .editorconfig  .prettierrc  eslint.config.js
├── lefthook.yml                              # pre-commit: prettier, eslint, gitleaks
├── angular.json   tsconfig*.json   package.json (con "packageManager")   bun.lock
├── CLAUDE.md / AGENTS.md
└── README.md                                 # cómo levantar, probar y desplegar (los mismos comandos que el CI)
```

> **Decisión sobre la ubicación de los tests.** Las pruebas **unitarias y de componente** se colocan **junto al código** (`*.spec.ts`), porque es la convención que descubre el builder de Angular, mantiene el test al lado de lo que prueba y —a diferencia del backend— el código de prueba **nunca entra al bundle** (solo se empaqueta lo que importa `main.ts`). Las pruebas que **no** pertenecen a un archivo (integración con API simulada, contrato, E2E, accesibilidad y seguridad) viven en carpetas de primer nivel (`tests/`, `e2e/`) donde **el tipo de prueba lo define la carpeta**, igual que en el backend (`tests/<tipo>/`), lo que permite ejecutar cada nivel por separado en las etapas que exige QA.

> **Nota sobre el BFF.** Usar BFF + SSR solo si aporta algo concreto (ocultar el backend, sesiones *server-side*, headers dinámicos con nonce). Si no, servir el build estático con nginx y headers fijos (§22.5) es más simple y seguro. Si hay BFF, debe ser **delgado**: sin lógica de negocio, con lista blanca de rutas y sin tocar la semántica de seguridad del backend.

## 19. Reglas obligatorias

### 19.1 Arquitectura

1. Organización **por feature**; dentro, `domain` / `application` / `infrastructure` / `ui`. Nada de carpetas globales por tipo (`services/`, `models/`).
2. Dependencias permitidas: `ui → application → domain`; `infrastructure → domain`; `application` usa puertos, nunca adaptadores. Una feature solo importa el `index.ts` de otra, `core` o `shared`. `shared` no importa features. **Verificado en CI** con `eslint-plugin-boundaries` (§22.2).
3. **Ningún componente usa `HttpClient`**: solo los adaptadores de `infrastructure/adapters`.
4. Páginas = contenedores delgados (≤ 300 líneas); la lógica de pantalla va a una *facade*/store con signals; los componentes de `ui/components` son presentacionales (solo `input()`/`output()`).
5. Standalone + `OnPush` + zoneless + signals en todo componente. Control de flujo nativo (`@if`, `@for`).
6. Rutas *lazy* por feature con `providers` en la ruta; una ruta `**` hacia una página 404.
7. Toda decisión no obvia (BFF sí/no, modelo de CSRF, caché) se registra en un **ADR**.

### 19.2 Código

- TypeScript `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes` (si el equipo lo asume) + `strictTemplates`. **Prohibido `any`** (regla de lint en error; en tests, `unknown` + *type guards* o tipos generados).
- ESLint (`angular-eslint` + `typescript-eslint` *strict-type-checked*) y Prettier **bloqueantes en CI** y en pre-commit. `.gitattributes` con `eol=lf`.
- Sin `console.*` en código de producción (usar el `Logger`/`ErrorHandler` de `core/observability`).
- **Idioma:** identificadores en inglés; campos del contrato HTTP en español exactamente como el OpenAPI del backend (vienen en los tipos generados); textos de UI y documentación en español; rutas de URL en español.
- Nombres: `<x>.component.ts`, `<x>.page.ts` **no** (una sola convención: `.component.ts`), `<verbo>-<objeto>.use-case.ts`, `<recurso>.http.ts`, `<pantalla>.facade.ts`, `<concepto>.rules.ts`.

### 19.3 Contrato con la API

- **Tipos generados** desde el OpenAPI que publica el backend (`openapi-typescript` → `core/api/generated/schema.d.ts`). Los modelos de dominio son alias (`type User = components['schemas']['UserResponseDto']`) o *mappers* explícitos. **Prohibido** escribir a mano la forma de un request/response.
- Job de CI que regenera los tipos y falla si hay diferencias sin commitear (*drift*).
- **Un único intérprete del envelope** (`parseApiError()` en `core/api/api-error.ts`) que entiende `{error, message, code, data}` y, mientras el backend no unifique (S4 del backend), también `{message, errors}` y `{detail}`. Devuelve un `ApiError` tipado con `status`, `code`, `data`, `fields` y `correlationId`. Las features solo traducen `ApiError` a mensajes de su dominio.
- **Paginación única**: `Page<T> = { items, total, pagina, tamanio_pagina }` y `PageQuery = { pagina, tamanio_pagina, busqueda?, ...filtros }`, que es lo que fija el blueprint backend §17.3. Mientras existan recursos con otra convención, el adaptador la traduce y lo marca con `// TODO(contrato): <ticket>`.
- Los valores que el backend devuelve (`expires_in`, `attempts_remaining`, `retry_after_seconds`, `tamano_maximo_bytes`, `tipos_admitidos`) prevalecen sobre constantes del cliente; las constantes del cliente solo evitan peticiones inútiles.
- Todo cambio de contrato se pide por escrito (`docs/requests/`) y se refleja en el OpenAPI antes de implementarse.

### 19.4 Estado

- Local: `signal`/`computed` en el componente.
- De pantalla: *facade*/store provista en la ruta o el componente, con estados explícitos `loading | error | empty | data` y protección contra respuestas fuera de orden (patrón `requestId` del proyecto base ✅).
- Datos del servidor: `httpResource()`/`resource()` o TanStack Query for Angular, con invalidación tras escrituras. Nada de caché manual en servicios `root`.
- Sesión: solo en `core/auth`, en memoria.

### 19.5 Accesibilidad (WCAG 2.1 AA)

- Componente `app-dialog` compartido con `<dialog>`/`showModal()` o CDK (*focus trap*, retorno del foco, `Escape`, `aria-labelledby`).
- Botones de solo icono con `aria-label`; tablas con `<caption>` y `scope`; mensajes de error con `role="alert"`; foco visible; contraste verificado con los tokens del design system.
- Regla de lint `@angular-eslint/template/accessibility` en error y axe en E2E con 0 violaciones *serious*/*critical*.

### 19.6 i18n

Producto en español: textos en un catálogo por feature (`<feature>.messages.ts`), no dispersos. Si un aplicativo necesita otro idioma, `@angular/localize` desde el inicio. `<html lang="es">` obligatorio.

### 19.7 Rendimiento (presupuestos)

| Métrica | Presupuesto |
|---|---|
| JS+CSS inicial (transferido) | ≤ 150 kB (warn) / 200 kB (error) — el proyecto base: 110 kB ✅ |
| JS+CSS inicial (sin comprimir) | ≤ 500 kB warn / 1 MB error (budgets de `angular.json`) |
| Chunk *lazy* de una pantalla | ≤ 60 kB sin comprimir |
| Estilos por componente | ≤ 4 kB warn / 8 kB error |
| Lighthouse (dev desplegado, móvil) | Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95 |
| Core Web Vitals (p75) | LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 |

Librerías pesadas (Firebase, gráficos, editores) siempre con `import()` dinámico en el flujo que las usa (como hace hoy Firebase ✅).

## 20. Línea base de seguridad (checklist obligatorio por aplicativo)

**Sesión y tokens**
- [ ] Access token **solo en memoria**; nunca en `localStorage`/`sessionStorage`/cookie legible.
- [ ] Refresh token en cookie `HttpOnly; Secure; SameSite=Lax|Strict; Path=/api/auth`, emitida por el backend; el cliente solo llama `POST /api/auth/refresh` con `withCredentials`.
- [ ] Un único refresh concurrente; reintento único tras 401; al fallar, limpiar sesión y volver a `/login` (patrón del proyecto base ✅).
- [ ] Logout limpia estado local aunque el backend falle.

**CSRF**
- [ ] Double-submit **real**: el header `X-CSRF-Token` lo pone el **navegador** leyendo una cookie no-`HttpOnly`, **o** el BFF **valida** un token propio ligado a la sesión. **Nunca** un proxy que copie la cookie al header.
- [ ] Rutas exentas (login, recuperación de contraseña) listadas explícitamente y probadas.

**XSS y CSP**
- [ ] Sin `innerHTML`, `bypassSecurityTrust*`, `insertAdjacentHTML`, `eval`, `new Function` (reglas de lint en error); si un caso lo exige, `DomSanitizer` + ADR.
- [ ] CSP estricta enviada por el servidor (nonce de Angular o hashes con `autoCsp`), **sin `unsafe-inline` ni `unsafe-eval`** en `script-src`; `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`; desplegada primero en `Report-Only`.

**Secretos y configuración**
- [ ] Ningún secreto ni clave privada en el repo, la imagen o el bundle (gitleaks en pre-commit y CI; test que inspecciona `dist/browser`).
- [ ] Configuración por ambiente en **runtime** (BFF `/api/config` o `config.json` montado), nunca valores de un ambiente compilados en el bundle de otro.
- [ ] `.env.example` versionado; validación *fail-fast* de variables del BFF.

**Build y servidor**
- [ ] Source maps de producción **no** publicados (subirlos solo al APM).
- [ ] Headers en **todas** las respuestas (incluidos estáticos): CSP, HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (o `frame-ancestors`), `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`.
- [ ] CORS cerrado (aplicación *same-origin*); si se abre, orígenes explícitos y el arranque falla sin ellos.
- [ ] Rate limit del BFF con Redis y límites específicos en `/api/auth/*`.
- [ ] Imagen no-root, sin claves privadas, tag inmutable, Trivy sin altas/críticas.

**Autorización**
- [ ] Guards de ruta por permiso (`permissionGuard('X.Y.Z')`) y directiva `*appCan` para acciones, alimentados por el acceso efectivo del backend.
- [ ] **La UI nunca sustituye la autorización del backend**: cada operación debe responder 403 sin el permiso aunque el botón esté oculto (verificado en E2E de seguridad).

**Entradas, salidas y navegación**
- [ ] Redirecciones y `postMessage` solo a orígenes en lista blanca o firmados por el backend; solo `https:` en producción.
- [ ] Subida de archivos: validación de tipo/tamaño en cliente, decisión final en el backend; preferir subida directa a Blob con SAS de corta vida.
- [ ] Mensajes de error sin detalles internos (códigos, hosts, IDs de proyecto) en producción.

**Dependencias**
- [ ] Lockfile y `--frozen-lockfile`; `bun audit`/`npm audit` sin altas ni críticas en producción; Renovate/Dependabot activo; actualización del framework dentro del *minor* cada mes.

## 21. Estrategia de pruebas alineada con QA

### 21.1 Pirámide

| Nivel | Qué cubre | Dobles permitidos | Herramientas | Cuándo corre | Meta |
|---|---|---|---|---|---|
| **Unitarias** (`*.spec.ts` junto al código) | Reglas de dominio, casos de uso, *facades*/stores, *mappers*, `parseApiError`, guards, interceptores | *Fakes* de puertos en memoria (preferidos a `vi.fn()` sueltos); `HttpTestingController` en adaptadores | `ng test` (Vitest) | Pre-commit (afectados) y cada MR | < 60 s; cobertura ≥ **90 %** en `domain` y `application` |
| **Componentes** (`*.spec.ts`) | Cada página y componente: estados cargando/error/vacío/datos, acciones, accesibilidad básica (roles, labels) | Casos de uso/facades falsos | `ng test` + TestBed (o Angular Testing Library) | Cada MR | Toda página con al menos un test por estado |
| **Integración con API simulada** (`tests/integration`) | Página real + router + interceptores reales + adaptadores reales contra **MSW**: login → listado → crear → error 422 → 401 → refresh | Solo la red (MSW con respuestas tipadas por el schema) | Vitest + MSW (`msw/node`) | Cada MR | Flujos principales de cada feature; todos los formatos de error del envelope |
| **Contrato** (`tests/contract`) | Tipos generados = OpenAPI publicado (sin *drift*); fixtures de MSW válidos contra el schema | — | `openapi-typescript`, validación de fixtures (Ajv/zod generado) | Cada MR | 0 diferencias no versionadas |
| **E2E** (`e2e/specs`) | Navegador real contra el entorno **desplegado** (`dev`/`qa`): login (cada método disponible en el entorno), recarga con refresh, CRUD por feature, logout, sesión expirada | Ninguno (cuentas de prueba sembradas) | Playwright Test (Chromium + WebKit) | Post-despliegue en `dev`; antes de promover a `qa` | Flujos críticos del documento funcional; < 10 min; 0 tests inestables (los inestables se arreglan o se ponen en cuarentena con ticket) |
| **Accesibilidad** (`e2e/a11y`) | axe en cada pantalla y en modales abiertos; navegación por teclado de los flujos críticos | — | `@axe-core/playwright` | Con E2E | 0 violaciones *serious*/*critical* (WCAG 2.1 AA) |
| **Seguridad** | Ver §21.2 | — | `bun audit`, gitleaks, ESLint *security*, Trivy, OWASP ZAP, Playwright | Estáticas en MR; dinámicas post-despliegue en `dev` | 0 hallazgos altos/críticos |
| **Regresión visual** (opcional) | Capturas de pantallas clave con datos fijos | MSW | Playwright `toHaveScreenshot` | Nocturno | Diferencias revisadas |
| **Rendimiento** (opcional) | Presupuestos de §19.7 | — | Lighthouse CI | Post-despliegue en `dev` | Presupuestos cumplidos |

### 21.2 Pruebas de seguridad mínimas

1. **SCA:** `bun audit --audit-level=high` (o `npm audit --omit=dev --audit-level=high`) bloqueante.
2. **Secretos:** gitleaks en pre-commit y CI sobre el repo **y** sobre `dist/browser` (ninguna clave, `BEGIN PRIVATE KEY`, cadenas de conexión ni configuración de otro ambiente).
3. **SAST:** ESLint con reglas que prohíben `innerHTML`, `bypassSecurityTrust*`, `eval`, `console`; `eslint-plugin-security` en el BFF.
4. **Imagen:** `trivy image --exit-code 1 --severity HIGH,CRITICAL`.
5. **Headers (E2E):** cada respuesta de `/`, de un `.js` y de `/api/...` trae CSP sin `unsafe-inline` en `script-src`, HSTS, `nosniff`, `frame-ancestors 'none'`.
6. **CSRF (E2E/integración del BFF):** `POST/PUT/DELETE` sin `X-CSRF-Token` → 403; con header distinto a la cookie → 403; las rutas exentas siguen funcionando.
7. **Sesión (E2E):** el access token no aparece en `localStorage`, `sessionStorage` ni `document.cookie`; recargar mantiene la sesión vía refresh; tras logout, refresh → 401; token expirado → refresh transparente y reintento único; refresh inválido → `/login`.
8. **Autorización (E2E):** un usuario sin permiso no ve la acción **y** la llamada directa al API responde 403 (matriz por rol, compartida con el backend).
9. **Redirecciones:** `redirect_url`/`origin` manipulados se rechazan; `postMessage` no se envía a orígenes no firmados.
10. **DAST:** OWASP ZAP *baseline* contra `dev` (y *API scan* con el OpenAPI desde el BFF) post-despliegue; altas bloquean la promoción a `qa`.

### 21.3 Reglas para escribir pruebas

- Nombre que describe el comportamiento en español: `it('muestra "Reintentar" cuando el listado responde 500')`.
- Arrange-Act-Assert; un comportamiento por test; nada de tests en una sola línea (Prettier lo impide).
- *Builders* en `tests/fixtures` (`aUser({ estado: 'BLOQUEADO' })`) tipados con los tipos generados.
- Preferir *fakes* que implementen el puerto antes que `vi.fn()` con `as any` (los mocks no detectan cambios de firma). `any` prohibido también en tests.
- Probar a través de la DOM accesible (`getByRole`, `getByLabelText`) en lugar de clases CSS.
- Sin `setTimeout` arbitrarios: `await fixture.whenStable()`, *fake timers* o `expect.poll`.
- Todo bug corregido trae el test que lo reproduce.
- Los tests no dependen de `.env`, red real ni del reloj del sistema (salvo E2E).

## 22. Configuración de referencia

### 22.1 `angular.json` (test con cobertura y umbral; producción sin config de desarrollo)

```jsonc
"build": {
  "builder": "@angular/build:application",
  "options": { "browser": "src/main.ts", "tsConfig": "tsconfig.app.json" /* … */ },
  "configurations": {
    "production": {
      "outputHashing": "all",
      "sourceMap": { "scripts": true, "hidden": true },   // .map solo para subir al APM; no se publican
      "budgets": [
        { "type": "initial", "maximumWarning": "500kB", "maximumError": "1MB" },
        { "type": "anyComponentStyle", "maximumWarning": "4kB", "maximumError": "8kB" }
      ]
    }
  }
},
"test": {
  "builder": "@angular/build:unit-test",
  "options": {
    "runner": "vitest",
    "coverage": true,
    "coverageInclude": ["src/app/**/*.ts"],
    "coverageExclude": ["**/*.spec.ts", "src/app/core/api/generated/**"],
    "coverageReporters": ["text-summary", "cobertura", "html"],
    "coverageThresholds": { "statements": 80, "branches": 75, "functions": 80, "lines": 80 }
  }
}
```

> En el proyecto base el umbral arranca en el valor medido (≈ 30 %) y sube cada sprint; en un proyecto nuevo arranca en 80 %.

### 22.2 `eslint.config.js`

```js
// @ts-check
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import angular from 'angular-eslint';
import boundaries from 'eslint-plugin-boundaries';

export default tseslint.config(
  {
    files: ['src/**/*.ts'],
    extends: [eslint.configs.recommended, ...tseslint.configs.strictTypeChecked, ...angular.configs.tsRecommended],
    languageOptions: { parserOptions: { projectService: true } },
    processor: angular.processInlineTemplates,
    plugins: { boundaries },
    settings: {
      'boundaries/elements': [
        { type: 'core', pattern: 'src/app/core/**' },
        { type: 'shared', pattern: 'src/app/shared/**' },
        { type: 'feature-ui', pattern: 'src/app/features/*/ui/**', capture: ['feature'] },
        { type: 'feature-app', pattern: 'src/app/features/*/application/**', capture: ['feature'] },
        { type: 'feature-domain', pattern: 'src/app/features/*/domain/**', capture: ['feature'] },
        { type: 'feature-infra', pattern: 'src/app/features/*/infrastructure/**', capture: ['feature'] },
        { type: 'feature-api', pattern: 'src/app/features/*/index.ts', capture: ['feature'] },
      ],
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'no-console': 'error',
      'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
      'no-restricted-syntax': [
        'error',
        { selector: "MemberExpression[property.name='innerHTML']", message: 'Prohibido innerHTML' },
        { selector: "CallExpression[callee.property.name=/^bypassSecurityTrust/]", message: 'Prohibido bypassSecurityTrust*' },
      ],
      'no-restricted-imports': ['error', {
        patterns: [{ group: ['@angular/common/http'], importNames: ['HttpClient'],
          message: 'HttpClient solo en infrastructure/adapters y core/api' }],
      }],
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
      'boundaries/element-types': ['error', {
        default: 'disallow',
        rules: [
          { from: 'feature-ui', allow: ['feature-app', 'feature-domain', 'shared', 'core', ['feature-ui', { feature: '${from.feature}' }]] },
          { from: 'feature-app', allow: ['feature-domain', 'core', 'shared'] },
          { from: 'feature-infra', allow: ['feature-domain', 'feature-app', 'core', 'shared'] },
          { from: 'feature-domain', allow: ['shared'] },
          { from: ['feature-ui', 'feature-app', 'feature-infra'], allow: ['feature-api'] }, // otras features solo vía index.ts
          { from: 'shared', allow: ['shared'] },
          { from: 'core', allow: ['core', 'shared'] },
        ],
      }],
    },
  },
  {
    files: ['src/app/**/infrastructure/adapters/**', 'src/app/core/**'],
    rules: { 'no-restricted-imports': 'off' },
  },
  {
    files: ['src/**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
  },
);
```

### 22.3 `tsconfig.json` (estricto)

```jsonc
{
  "compilerOptions": {
    "strict": true,
    "noImplicitOverride": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noPropertyAccessFromIndexSignature": true,
    "noUncheckedIndexedAccess": true,
    "useUnknownInCatchVariables": true,
    "forceConsistentCasingInFileNames": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "target": "ES2022",
    "module": "preserve"
  },
  "angularCompilerOptions": {
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true,
    "extendedDiagnostics": { "defaultCategory": "error" }
  }
}
```

Generación de tipos desde el OpenAPI del backend (`package.json`):

```json
"scripts": {
  "api:types": "openapi-typescript $OPENAPI_URL -o src/app/core/api/generated/schema.d.ts",
  "api:check": "bun run api:types && git diff --exit-code src/app/core/api/generated",
  "lint": "eslint .",
  "format:check": "prettier --check .",
  "typecheck": "tsc --noEmit -p tsconfig.app.json && tsc --noEmit -p tsconfig.spec.json",
  "test": "ng test --watch=false",
  "test:int": "vitest run --config tests/vitest.integration.config.ts",
  "e2e": "playwright test -c e2e/playwright.config.ts",
  "check": "bun run format:check && bun run lint && bun run typecheck && bun run test && bun run build"
},
"packageManager": "bun@1.3.14"
```

`.gitattributes`:

```
* text=auto eol=lf
*.png binary
*.woff2 binary
```

### 22.4 Pipeline de referencia (GitLab CI)

```yaml
stages: [quality, test, security, build, deploy, verify]

variables:
  BUN_IMAGE: oven/bun:1.3.14            # versión exacta; misma que "packageManager"
  NODE_IMAGE: node:24.11-bookworm-slim  # Node LTS exacto para Playwright/Lighthouse

workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH == "developer" || $CI_COMMIT_BRANCH =~ /^release-/
    - if: $CI_COMMIT_TAG =~ /^v\d+\.\d+\.\d+$/ && $CI_COMMIT_REF_PROTECTED == "true"

.bun: &bun
  image: $BUN_IMAGE
  cache: { key: { files: [bun.lock] }, paths: [node_modules/] }
  before_script:
    - bun install --frozen-lockfile

lint_format_types:
  <<: *bun
  stage: quality
  script:
    - bun run format:check
    - bun run lint
    - bun run typecheck
    - bun run api:check            # drift del contrato

unit_component:
  <<: *bun
  stage: test
  script:
    - bunx ng test --watch=false --coverage --reporters=default --reporters=junit --output-file=junit.xml
  coverage: '/Lines\s*:\s*(\d+\.?\d*)%/'
  artifacts:
    when: always
    reports:
      junit: junit.xml
      coverage_report: { coverage_format: cobertura, path: coverage/**/cobertura-coverage.xml }

integration_contract:
  <<: *bun
  stage: test
  script:
    - bun run test:int --reporter=junit --outputFile=integration.xml
  artifacts: { when: always, reports: { junit: integration.xml } }

sca_secrets:
  <<: *bun
  stage: security
  script:
    - bun audit --audit-level=high
    - bunx gitleaks detect --no-banner --redact

build_image:
  stage: build
  image: docker:27
  services: [docker:27-dind]
  script:
    - docker build -f deploy/Dockerfile -t $ACR/$IMAGE:$CI_COMMIT_SHORT_SHA .
    - docker run --rm aquasec/trivy:latest image --exit-code 1 --severity HIGH,CRITICAL $ACR/$IMAGE:$CI_COMMIT_SHORT_SHA
    - docker run --rm $ACR/$IMAGE:$CI_COMMIT_SHORT_SHA sh -c '! grep -rE "BEGIN (RSA )?PRIVATE KEY" /app'
    - docker push $ACR/$IMAGE:$CI_COMMIT_SHORT_SHA   # sin :latest
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"   # en MR: build y escaneo, sin push
      variables: { PUSH: "false" }
    - when: on_success

deploy_dev:
  stage: deploy
  trigger: { project: $DEPLOY_PROJECT, branch: develop, strategy: depend }
  rules: [{ if: $CI_COMMIT_BRANCH == "developer" }]

e2e_a11y_security:
  stage: verify
  image: mcr.microsoft.com/playwright:v1.56.0-noble
  script:
    - npx playwright test -c e2e/playwright.config.ts   # BASE_URL=$DEV_URL; incluye a11y y security
  artifacts: { when: always, paths: [e2e/report], reports: { junit: e2e/junit.xml } }
  rules: [{ if: $CI_COMMIT_BRANCH == "developer" }]

dast_lighthouse:
  stage: verify
  image: ghcr.io/zaproxy/zaproxy:stable
  script:
    - zap-baseline.py -t $DEV_URL -c deploy/zap-rules.tsv -I    # -I solo mientras se calibra; luego bloqueante
    # Lighthouse CI en un job hermano con presupuestos de §19.7
  rules: [{ if: $CI_COMMIT_BRANCH == "developer" }]
```

Reglas del pipeline: **sin `|| true`**; cualquier etapa roja bloquea el merge; en un MR corren `quality`, `test`, `security` y `build` (sin push); los umbrales de cobertura solo suben; el filtro `changes:` (si se usa) incluye `package.json`, el lockfile y toda la configuración.

### 22.5 Imagen y servidor web

**Con BFF (Node):**

```dockerfile
# deploy/Dockerfile
FROM oven/bun:1.3.14 AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM deps AS build
COPY . .
RUN bun run build                     # sin .env: la configuración es de runtime

FROM node:24.11-bookworm-slim AS runtime
ENV NODE_ENV=production PORT=5010
WORKDIR /app
RUN groupadd -g 10001 app && useradd -u 10001 -g app -M -s /usr/sbin/nologin app
COPY --from=build --chown=app:app /app/dist ./dist
USER app
EXPOSE 5010
HEALTHCHECK --interval=30s --timeout=3s CMD node -e "fetch('http://127.0.0.1:5010/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "dist/<app>/server/server.mjs"]
# La clave PÚBLICA JWT y los secretos se montan en runtime (Key Vault / secret volume), nunca con COPY.
```

Orden de middlewares del BFF:

```ts
app.disable('x-powered-by');
app.use(correlationId());                 // X-Request-ID: genera o propaga
app.use(securityHeaders());               // helmet con CSP+nonce ANTES de express.static
app.use(express.static(browserDist, { maxAge: '1y', index: false, immutable: true }));
app.use('/health', health); app.use('/ready', ready);
app.use(rateLimit({ store: new RedisStore(...), keyGenerator: (r) => r.ip }));
app.use('/api', csrfValidate(), apiProxy({ allow: ['/v1/users', '/v1/roles', ...] }));
app.use(ssr());
app.use(errorEnvelope());                 // { error, message, code, data, correlation_id }
```

**Sin BFF (nginx con build estático):**

```nginx
server {
  listen 8080;
  root /usr/share/nginx/html;
  server_tokens off;

  add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: https://*.blob.core.windows.net; connect-src 'self' https://<api>; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'" always;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header X-Frame-Options "DENY" always;
  add_header Referrer-Policy "strict-origin-when-cross-origin" always;
  add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
  add_header Cross-Origin-Opener-Policy "same-origin" always;

  location ~* \.(?:js|css|woff2|svg|png|jpg|webp)$ { expires 1y; add_header Cache-Control "public, immutable" always; try_files $uri =404; }
  location = /index.html { add_header Cache-Control "no-store" always; }
  location / { try_files $uri /index.html; }
  location ~ \.map$ { return 404; }
}
```

> Con `style-src 'self'` Angular necesita que los estilos no se inyecten en línea: usar `autoCsp`/nonce de Angular cuando hay SSR, o validar en `Report-Only` antes de activar.

**`.dockerignore`:**

```
.git
node_modules
dist
coverage
.angular
.env
.env.*
!.env.example
keys/
**/*.pem
docs/
e2e/
tests/
**/*.spec.ts
*.md
.vscode
.idea
```

## 23. Definition of Done (por historia o merge request)

- [ ] Spec de la historia actualizada (`docs/specs/<feature>/requirements.md → design.md → tasks.md`) y trazabilidad requisito ↔ test.
- [ ] Tipos de la API regenerados desde el OpenAPI si cambió el contrato (`api:check` en verde); solicitud al backend registrada en `docs/requests/` si hizo falta.
- [ ] Respeta la arquitectura: sin `HttpClient` en componentes, sin imports entre features salvo `index.ts`, página ≤ 300 líneas, `OnPush`.
- [ ] Errores tratados con `parseApiError()`; estados cargando/error/vacío/datos visibles; mensajes en español sin detalles internos.
- [ ] Ruta nueva con `permissionGuard` y acciones con `*appCan`; la operación responde 403 en el backend sin el permiso.
- [ ] Pruebas: unitarias + de componente del cambio; integración con MSW si toca un flujo; E2E actualizado si cambia un flujo crítico; bug corregido = test que lo reproduce.
- [ ] Accesibilidad: lint de plantillas en verde, axe sin *serious/critical*, foco y teclado verificados en modales.
- [ ] Seguridad: sin `innerHTML`/`bypassSecurityTrust*`, sin secretos, `bun audit` sin altas, CSP sin nuevas excepciones.
- [ ] Presupuestos de bundle cumplidos.
- [ ] Pipeline completo en verde (quality, test, security, build) sin bajar la cobertura.
- [ ] README/ADR actualizados si cambió cómo se levanta, se configura o se decide algo.

## 24. Hoja de ruta priorizada para corregir ESTE proyecto

| Orden | Acción | Hallazgos |
|---|---|---|
| 1 (P0, inmediato) | **Rotar el par RSA** de `keys/` en todo entorno donde se haya usado; sacarlo del repo (y del historial) y de la imagen; corregir `.gitignore` (`/keys/`, quitar `.*`); montar solo la clave pública en runtime; añadir gitleaks | S1, S13 |
| 2 (P0) | Quitar la copia cookie→header de CSRF en `api.controller.ts`, `auth.controller.ts` y `proxy.conf.cjs`; acordar con el backend el modelo de CSRF (ADR) y añadir la prueba "POST sin header → 403" | S3 |
| 3 (P0) | `fileReplacements` (o configuración solo de runtime) para que producción no use `environment.ts`; test que inspeccione el bundle | S2 |
| 4 (P0) | `bun update` de Angular a ≥ 21.2.25, `express`/`proxy-addr`, `body-parser`, `qs`; job `bun audit --audit-level=high` bloqueante | S5 |
| 5 (P0) | CI de pruebas correcto: `ng test --watch=false --coverage` con `@vitest/coverage-v8`, sin `|| true`, sin `parse-report.js`, umbral inicial 30 % (líneas) que sube cada sprint; job `quality` con build, `tsc` y Prettier en MR; incluir `package.json`/`bun.lock` en `changes:` | T1, T2, T3, T4, T9 |
| 6 (P0) | CSP con el nonce que ya existe (primero `Report-Only`), `helmet` antes de `express.static` | S4 |
| 7 (P1) | ESLint (angular-eslint + boundaries + a11y), `.gitattributes` LF, formatear todo el repo en un único commit, pre-commit con lefthook | T4, E2 |
| 8 (P1) | `core/api`: `parseApiError()` único, `Page<T>` único, tipos generados desde el OpenAPI; pedir al backend la paginación única | E3, T6 |
| 9 (P1) | Playwright: E2E de login/refresh/logout y CRUD de usuarios y roles contra `dev`, con axe y pruebas de seguridad (headers, CSRF, sesión) | T5, A1, S6 |
| 10 (P1) | Partir `user-detail`, `user-create`, `user-form`, `role-list`, `user-list`, `company-detail` en contenedor + presentacionales + facade, con pruebas de componente | E1, E2, T7 |
| 11 (P1) | BFF: CORS *fail-fast*, rate limit en Redis, lista blanca del proxy, envelope de error único, `X-Request-ID`, `/ready` real, `HEALTHCHECK` | S7, S8, S9, S10, O2, O3 |
| 12 (P1) | `ErrorHandler` + Application Insights; autorización por permiso en UI (`permissionGuard`, `*appCan`) cuando el backend tenga `require_permission` | O1, S6 |
| 13 (P1) | Fijar versiones de Bun/Node en CI y Docker, `--frozen-lockfile`, runtime en Node; eliminar `vitest.config.ts`/`test-setup.ts` o activarlos | T10, T8, O5 |
| 14 (P2) | Diálogo accesible compartido, páginas 404/403/500, fuentes reales, caché de datos, limpieza de código y docs muertos, README verificado, `CLAUDE.md` | A2, A3, R1, R2, E6, E7, E8 |

## 25. Prompt para agentes de IA

> Copiar este bloque en `CLAUDE.md` / `AGENTS.md` del frontend nuevo, o pegarlo al inicio de la conversación con el agente.

```text
Eres el desarrollador frontend de un aplicativo de la plataforma NOVA (TASA). Debes construirlo
siguiendo el documento "Blueprint de Arquitectura Frontend — Angular 21 + BFF", que tiene
prioridad sobre cualquier otra convención, y respetar el contrato del "Blueprint de Arquitectura
Backend — Python / FastAPI". Si la Parte I (estado del proyecto base) y la Parte III (estándar
objetivo) discrepan, aplica la Parte III.

Reglas no negociables:
1. Angular standalone, zoneless, signals y OnPush. Organización por feature con
   domain/application/infrastructure/ui; otras features solo se importan por su index.ts.
   Los componentes nunca usan HttpClient: solo los adaptadores en infrastructure/adapters.
2. Páginas delgadas (<= 300 líneas); la lógica de pantalla va en una facade/store con estados
   loading | error | empty | data y protección contra respuestas fuera de orden.
3. Contrato: tipos generados desde el OpenAPI del backend (nunca escritos a mano); un único
   parseApiError() para el envelope {error, message, code, data}; un único Page<T>
   (pagina, tamanio_pagina, total). Identificadores en inglés, campos del contrato en español
   tal como el OpenAPI, textos de UI en español.
4. Sesión: access token solo en memoria; refresh en cookie HttpOnly emitida por el backend;
   un único refresh concurrente y un único reintento tras 401. CSRF double-submit real: nunca un
   proxy/BFF que copie la cookie al header.
5. Seguridad: sin innerHTML ni bypassSecurityTrust; CSP estricta sin unsafe-inline en script-src;
   headers de seguridad en todas las respuestas; ningún secreto ni clave privada en el repo, la
   imagen o el bundle; configuración por ambiente en runtime; bun audit sin altas/críticas.
   La UI oculta lo que no se puede hacer, pero la autorización la decide siempre el backend.
6. Accesibilidad WCAG 2.1 AA: lint de plantillas, axe sin violaciones serious/critical, modales
   con focus trap y retorno de foco.
7. Pruebas: unitarias y de componente junto al código (*.spec.ts, ng test con Vitest);
   integración con MSW en tests/integration; contrato en tests/contract; E2E, a11y y seguridad
   con Playwright en e2e/ contra el entorno desplegado. Cobertura >= 80 % global y >= 90 % en
   domain/application. Todo bug corregido trae su test. Prohibido any, también en tests.
8. Calidad: prettier --check, eslint, tsc --noEmit, ng test --coverage y ng build deben pasar
   localmente (bun run check) y en CI. El pipeline no usa `|| true`.
9. Presupuestos: inicial <= 150 kB transferidos; librerías pesadas con import() dinámico.
10. Antes de implementar, crea o actualiza docs/specs/<feature>/requirements.md, design.md y
    tasks.md; si necesitas un cambio del backend, regístralo en docs/requests/.

Al terminar cada tarea, verifica la Definition of Done (sección 23) ítem por ítem y reporta qué
quedó cubierto, qué no y por qué. Ejecuta `bun run check` y adjunta el resultado.
```
