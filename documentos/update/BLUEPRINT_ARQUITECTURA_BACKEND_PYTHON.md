# Blueprint de Arquitectura Backend — Python / FastAPI (Hexagonal + DDD)

> **Proyecto de referencia:** `tasa-security-api` (NOVA Seguridad), primer aplicativo construido con este formato.
> **Propósito:** describir con detalle cómo está hecho el proyecto de referencia, qué brechas tiene y cuál es el estándar objetivo para los más de 30 aplicativos que vienen después, de modo que cada uno sea igual o mejor que este en estructura, buenas prácticas, seguridad y facilidad de prueba.
> **Fecha del análisis:** 2026-11-30 · rama analizada: `feature/v5-f10-cleanup`.

---

## 0. Cómo usar este documento

El documento tiene tres partes:

| Parte | Contenido | Para qué sirve |
|---|---|---|
| **I. Estado actual** | Cómo está construido hoy el proyecto de referencia, con rutas reales y fragmentos de código. | Entender y replicar lo que ya funciona bien. |
| **II. Diagnóstico** | Brechas encontradas (con evidencia verificada) en estructura, calidad, seguridad, pruebas, CI/CD y observabilidad. | Saber qué **no** copiar tal cual y qué corregir en el proyecto base. |
| **III. Estándar objetivo** | Plantilla de repositorio, reglas obligatorias, pirámide de pruebas (unitarias, integración, E2E y seguridad), pipeline de referencia, Definition of Done y un prompt para agentes de IA. | Arrancar un proyecto nuevo ya mejorado. |

**Regla para un agente de IA que lea este archivo:** cuando la Parte I y la Parte III discrepen, **manda la Parte III**. La Parte I describe el proyecto tal como está; la Parte III es el estándar que deben cumplir los proyectos nuevos.

Convención de etiquetas en este documento:

- ✅ **Práctica a conservar**: replicarla tal cual.
- ⚠️ **Práctica a mejorar**: existe, pero con defectos; ver Parte II.
- ❌ **Ausente**: no existe en el proyecto de referencia y debe existir en los nuevos.

---

# PARTE I — ESTADO ACTUAL DEL PROYECTO DE REFERENCIA

## 1. Resumen ejecutivo

| Aspecto | Decisión actual |
|---|---|
| Lenguaje | Python (declara `>=3.13`; CI y Docker usan 3.14) ⚠️ |
| Framework HTTP | FastAPI + Starlette + Uvicorn |
| Arquitectura | Hexagonal (Ports & Adapters) + DDD táctico, organizada en **bounded contexts** (módulos verticales) ✅ |
| Inyección de dependencias | `kink` (contenedor global `di`), registrado en un `bootstrap.py` por contexto ✅/⚠️ |
| Persistencia | SQL Server / Azure SQL mediante `pyodbc`, **sin ORM**, SQL parametrizado escrito a mano ✅ |
| Validación de entrada | Pydantic v2 (requests HTTP) + validación de dominio en entidades/VO ✅ |
| Configuración | `pydantic-settings` + `.env` + secretos montados en archivos (`SECRETS_PATH`) ✅ |
| Seguridad | JWT RS256 + JWKS, refresh token en cookie HttpOnly, CSRF double-submit, headers de seguridad, CORS validado, rate limiting, bcrypt ✅ |
| Eventos | Eventos de dominio acumulados en el agregado y publicados desde el controlador (bus en proceso + REST externo) ✅/⚠️ |
| Pruebas | 6.791 tests de pytest **colocados junto al código** (99,79 % aprobados, 93 % de cobertura de líneas), con Hypothesis (property-based), `TestClient`, tests de contrato contra el DDL y una suite global de arquitectura tipo "trinquete" ✅/⚠️ |
| Calidad estática | ruff (incluye reglas de seguridad `S`), mypy `strict`, bandit, pre-commit ⚠️ (no se ejecutan en CI) |
| CI/CD | GitLab CI: `info → test → build-and-push (ACR) → trigger-deploy (pipeline multi-proyecto)` ⚠️ |
| Contenedor | Dockerfile multi-stage, usuario no-root, ODBC Driver 18 ✅ |
| Documentación | Documentación funcional por contexto (`docs/`), contratos para el frontend (`tecnica/contratos/`), specs SDD (`.kiro/specs/`), skills para agentes de IA (`skills/`) ✅ |

---

## 2. Estructura del repositorio (raíz)

```
tasa-security-api/
├── src/                         # Código fuente: un paquete por bounded context + shared
│   ├── main.py                  # Composition root HTTP: app FastAPI, middlewares, routers, handlers
│   ├── shared/                  # Shared kernel (dominio e infraestructura transversal)
│   ├── authentication/          # BC: login, sesiones, OTP, refresh, reset de contraseña, Entra ID
│   ├── identity/                # BC: usuarios, cuentas externas, foto de perfil
│   ├── authorization/           # BC: roles, permisos, asignaciones, acceso efectivo
│   ├── profile/                 # BC: perfiles
│   ├── organizational_structure/# BC: nodos organizacionales (gerencias) y asignaciones
│   ├── application_structure/   # BC: módulos e interfaces (navegación)
│   ├── company/                 # BC: empresas, adjuntos, vínculos usuario-empresa
│   ├── audit/                   # BC: eventos y operaciones de auditoría
│   └── health/                  # Liveness / readiness
├── conftest.py                  # Fixtures globales de pytest (limpia caché de settings y singletons)
├── pyproject.toml               # Metadatos, dependencias, ruff, mypy, pytest, coverage, bandit
├── pytest.ini                   # ⚠️ Anula la sección pytest de pyproject.toml (ver Parte II, T1)
├── requirements.txt             # Dependencias fijadas (prod + dev mezcladas) ⚠️
├── .gitlab-ci.yml               # Pipeline
├── ci-config/check_pass_rate.py # Gate de % de tests aprobados
├── cloud/Dockerfile             # Imagen de producción (multi-stage, no-root)
├── cloud/Dockerfile.dockerignore
├── .env.example                 # Plantilla de variables (sin valores reales) ✅
├── .pre-commit-config.yaml      # ruff, ruff-format, mypy, bandit ⚠️ versiones antiguas
├── .editorconfig                # LF, UTF-8, 4 espacios en .py
├── Makefile                     # ⚠️ Desactualizado (comandos que ya no aplican)
├── migrations/                  # Scripts SQL incrementales (NNN_descripcion.sql) ⚠️ sin herramienta
├── scripts/                     # Seeds, utilidades de desarrollo, diagnósticos SQL
├── docs/                        # Documentación FUNCIONAL por contexto + baseline de pruebas
├── tecnica/                     # Documentación TÉCNICA: DDL, contratos frontend, colecciones Postman
├── .kiro/specs/<feature>/       # Spec-driven development: requirements.md, design.md, tasks.md
├── skills/                      # Instrucciones para agentes de IA por capa (architecture, domain, ...)
└── keys/                        # Claves RSA de desarrollo (en .gitignore) ✅
```

Archivos que **no** deberían estar en la raíz (ver Parte II, E7): `DER - Seguridad V8_*.sql`, `google-services.json`, `__pycache__/`, y la duplicidad `docs/` vs `documents/` vs `tecnica/`.

---

## 3. Arquitectura

### 3.1 Estilo: Hexagonal + DDD + Bounded Contexts

Cada bounded context (BC) es un **módulo vertical** con las tres capas hexagonales dentro. No hay capas horizontales globales (`src/controllers`, `src/models`, …): la unidad de organización es el **contexto de negocio**.

```
                 ┌───────────────────────────────────────────────┐
  HTTP  ───────► │ infrastructure/controllers  (FastAPI Router)  │  ◄── adaptador primario (driving)
                 │ infrastructure/dtos         (Pydantic request)│
                 └───────────────┬───────────────────────────────┘
                                 │ construye DTO de aplicación
                 ┌───────────────▼───────────────────────────────┐
                 │ application/use_cases  (orquestación)         │
                 │ application/dtos       (comandos y respuestas)│
                 │ application/services   (servicios de aplicación)
                 └───────────────┬───────────────────────────────┘
                                 │ usa entidades, VO y PUERTOS
                 ┌───────────────▼───────────────────────────────┐
                 │ domain/entities, value_objects, services,     │  ◄── núcleo puro, sin frameworks
                 │ domain/events, exceptions                     │
                 │ domain/repositories, ports  (interfaces ABC)  │
                 └───────────────▲───────────────────────────────┘
                                 │ implementan los puertos
                 ┌───────────────┴───────────────────────────────┐
                 │ infrastructure/repositories (SQL pyodbc)      │  ◄── adaptadores secundarios (driven)
                 │ infrastructure/adapters  (Azure, SMTP, SAP…)  │
                 │ infrastructure/catalogs  (resolución de catálogos)
                 │ infrastructure/mappers   (columna ↔ atributo) │
                 └───────────────────────────────────────────────┘
```

### 3.2 Regla de dependencias (obligatoria)

1. `domain` **no importa** nada de `application` ni de `infrastructure`, ni frameworks (`fastapi`, `pydantic`, `pyodbc`, `kink`, `starlette`). Solo stdlib y `src.shared.domain`.
2. `application` importa `domain` (propio y `shared.domain`). No importa `infrastructure`.
3. `infrastructure` importa todo lo anterior e implementa los puertos.
4. Un BC **no importa el `infrastructure` de otro BC**. La colaboración entre contextos se hace con **puertos** (ver §6.9).
5. Solo `bootstrap.py` y `main.py` conocen las clases concretas (composition root).

Esto se vigila con **tests de arquitectura** en dos niveles, ambos basados en `ast` (no en regex):

- **Global:** `src/test_architecture.py` (+ `src/testing_architecture_support.py`) revisa los nueve contextos, `shared` y `health` a la vez. Guardas: A dominio puro · B aplicación pura · C controladores sin SQL · D solo tablas que existen en el DDL · E SQL parametrizado · F sin `DELETE` físico y temporalidad con `fecha_fin IS NULL` · G transacciones solo en `shared/database` y repositorios · H coherencia de `AuditMetadata` con el DDL · I matriz de dependencias entre contextos · J producción sin referencias a código de prueba.
- **Por contexto:** `src/<bc>/test_architecture.py` (hoy en `audit`, `authentication`, `authorization`, `company`, `organizational_structure`) con reglas propias, por ejemplo que nadie haga `UPDATE`/`DELETE` sobre la tabla inmutable de auditoría.

La suite global sigue el patrón **trinquete (ratchet)** ✅: acepta una lista explícita y comentada de deuda conocida, falla ante cualquier violación **nueva** y también cuando una excepción de la lista quedó **obsoleta** (la deuda se pagó y hay que retirarla). Así la deuda solo puede bajar. ⚠️ Hoy tiene 10 tests en rojo que el CI no detecta (ver Parte II, T2 y T10).

### 3.3 Mapa de bounded contexts y orden de arranque

El orden de `bootstrap()` en `src/main.py` (dentro del `lifespan`) importa, porque unos contextos consumen puertos registrados por otros:

```
validate_and_fail_fast()            # valida configuración; aborta si falta algo en producción
bootstrap_shared_infrastructure()   # DatabaseHelper, CatalogResolver, StatusTranslator, hasher...
di[EventPort] = InProcessEventBus(delegates=[RestEventAdapter()])
bootstrap_authentication()          # registra SessionRevocationPort (lo consume identity)
bootstrap_organizational_structure()# registra OrganizationalNodeLookup (lo consume identity)
bootstrap_identity()
bootstrap_application_structure()   # registra Module/InterfaceRepository (lo consume authorization)
bootstrap_authorization()
bootstrap_profile()
bootstrap_company()
bootstrap_audit()                   # se suscribe a los eventos del resto
```

⚠️ El orden está documentado solo en comentarios. Ver Parte II, E2.

---

## 4. Anatomía de un bounded context

Estructura canónica (tomada de `src/identity`, `src/authentication` y `src/company`):

```
src/<contexto>/
├── __init__.py
├── bootstrap.py                     # Registra repositorios, adaptadores y casos de uso en `di`
├── conftest.py                      # Fixtures de prueba propias del contexto (opcional)
├── test_architecture.py             # Guardas estructurales del contexto
├── domain/
│   ├── entities/        <entidad>.py            # Agregados y entidades (dataclasses + AggregateRoot)
│   ├── value_objects/   <concepto>.py           # VO inmutables con validación (estado, documento, código…)
│   ├── services/        <regla>.py              # Lógica de dominio pura que no pertenece a una entidad
│   ├── events/          <contexto>_events.py    # Tipos y builders de eventos de dominio
│   ├── exceptions/      <contexto>_exceptions.py# Excepciones de negocio (heredan de DomainException)
│   ├── repositories/    <entidad>_repository.py # Puertos de persistencia (ABC)
│   └── ports/           <capacidad>.py          # Otros puertos: catálogos, correo, SAP, almacenamiento…
├── application/
│   ├── dtos/            <contexto>_dtos.py      # Comandos de entrada y DTO de respuesta (dataclasses)
│   ├── services/        <servicio>.py           # Servicios de aplicación reutilizables entre casos de uso
│   └── use_cases/       <verbo>_<objeto>_use_case.py  # Un caso de uso = una clase con `execute()`
└── infrastructure/
    ├── controllers/     <recurso>_controller.py # APIRouter de FastAPI
    ├── dtos/            <contexto>_requests.py  # Modelos Pydantic del body HTTP
    ├── repositories/    sql_<entidad>_repository.py   # Implementación SQL de los puertos
    ├── adapters/        <proveedor>_adapter.py  # Azure Blob, SMTP, Firebase, SAP, Graph…
    ├── catalogs/        catalog_<x>_adapter.py  # Traduce códigos de dominio ↔ ids de catálogos
    ├── mappers/         column_mappings.py      # Nombre de columna ↔ atributo de entidad
    └── read_models/     sql_<consulta>_reader.py# Consultas de lectura optimizadas (CQRS ligero)
```

### 4.1 Convenciones de nombres

| Elemento | Convención | Ejemplo real |
|---|---|---|
| Caso de uso | `<Verbo><Objeto>UseCase`, archivo `<verbo>_<objeto>_use_case.py`, método único `execute(dto)` | `BlockUserUseCase.execute(BlockUserDTO)` |
| Puerto de repositorio | `<Entidad>Repository(ABC)` | `UserRepository` |
| Implementación SQL | `Sql<Entidad>Repository` | `SqlUserRepository` |
| Otros puertos | `<Capacidad>Port` o `<Cosa>Catalog` | `SessionRevocationPort`, `EmailPort`, `OriginCatalog` |
| Adaptadores | `<Proveedor><Capacidad>Adapter` | `AzureBlobStorageAdapter`, `SmtpEmailAdapter` |
| Request HTTP | `<Accion><Objeto>Request` (Pydantic) | `BlockUserRequest`, `ChangePasswordRequest` |
| DTO de aplicación | `<Accion><Objeto>DTO` / `<Objeto>ResponseDto` | `CreateUserDTO`, `UserResponseDto` |
| Excepción | `<Situacion>Exception` | `UserAlreadyBlockedException` |
| Evento | `"<contexto>.<agregado>.<hecho_en_pasado>"` | `"identity.user.password_changed"` |
| Test | `test_<lo_que_prueba>.py`, colocado junto al archivo probado | `test_block_user_use_case.py` |

**Idioma:** clases, métodos y variables en inglés; **atributos de datos, columnas y contrato HTTP en español** (siguen el documento funcional y la base de datos: `codigo_usuario_nova`, `motivo_bloqueo`, `contrasenia_actual`). ⚠️ La regla no se cumple de forma uniforme (hay controladores con nombre en español: `rol_controller.py`, `permiso_controller.py`). Ver Parte II, E3.

---

## 5. Shared kernel (`src/shared`)

Todo lo transversal vive aquí. Ningún BC duplica estas piezas.

| Ruta | Qué contiene |
|---|---|
| `shared/domain/entities/aggregate_root.py` | `AggregateRoot` con `_record(event)` y `pull_events()` |
| `shared/domain/entities/application_result.py` | `ApplicationResult[T](value, events)`: lo que devuelve todo caso de uso que escribe |
| `shared/domain/entities/events.py` | `Event`, `EventMetadata`, `Actor`, `create_event(...)` |
| `shared/domain/exceptions/domain_exception.py` | Jerarquía de excepciones con código HTTP (`NotFound` 404, `Conflict` 409, `BusinessRule` 422, `Forbidden` 403, …) y `data` opcional |
| `shared/domain/value_objects/` | `IdField`, `UUIDField`, `EmailField`, `DateField`, `Password`, `IPAddress`, `AuditMetadata`, `CodigoNegocio`, … |
| `shared/domain/ports/` | `EventPort`, `HasherPort`, `TokenPort`, `StoragePort`, `SessionRevocationPort` |
| `shared/domain/services/password_policy.py` | Política única de contraseña robusta |
| `shared/infrastructure/config/` | `settings.py` (pydantic-settings con `@lru_cache`), `config_validator.py` (fail-fast), `storage_settings.py` |
| `shared/infrastructure/database/` | `DatabaseConnection`, `DatabaseHelper` (context managers, `unit_of_work`, `execute_insert_returning_id`), `TableNames` (enum de tablas), `error_translator.py` (errores SQL → excepciones de dominio), DDL de pruebas |
| `shared/infrastructure/middleware/` | `jwt_validator.py`, `actor_provider.py` (`get_current_actor` → `AuditMetadata`), `csrf_middleware.py`, `security_headers_middleware.py` |
| `shared/infrastructure/adapters/` | JWT (`jwt_adapter`, `jwks_provider`, `rsa_jwk`), bcrypt (`hasher_adapter`), eventos (`in_process_event_bus`, `rest_event_adapter`, `dispatch_events`) |
| `shared/infrastructure/catalogs/` | `CatalogResolver` / `StatusTranslator`: código de dominio ↔ id de `ref.cat_*`, con caché |
| `shared/infrastructure/circuit_breaker/` | Circuit breaker + decorador para llamadas externas |
| `shared/infrastructure/logging/sanitizer.py` | Enmascarado de ids, correos y tokens antes de loguear |
| `shared/infrastructure/rate_limit/limiter.py` | `Limiter` de slowapi compartido |
| `shared/infrastructure/secrets/secrets_utils.py` | Lectura de secretos montados como archivos (`SECRETS_PATH/<nombre>`) con fallback a variable de entorno |
| `shared/infrastructure/storage/` | Adaptador Azure Blob + almacenamiento en memoria para pruebas |

---

## 6. Patrones clave (con ejemplos reales)

### 6.1 Flujo completo de una petición

```
POST /api/v1/users/{codigo}/block
  │
  ├─ Middlewares: SecurityHeaders → CSRF (double-submit) → CORS → rate limit
  ├─ Depends(get_current_user_id)  → valida JWT RS256 (exp, sub, type=access_token, IP)
  ├─ Pydantic valida BlockUserRequest   (400 con envelope si falla)
  ├─ Controller arma BlockUserDTO y obtiene el caso de uso de `di`
  ├─ BlockUserUseCase.execute(dto)
  │     ├─ repo.find_by_codigo()           (puerto → SqlUserRepository)
  │     ├─ reglas de dominio: user.block(motivo)   → el agregado registra el evento
  │     ├─ repo.update_estado(...)
  │     ├─ session_revocation.revoke_on_block()    (puerto hacia authentication, best-effort)
  │     └─ return ApplicationResult(to_user_response(user), user.pull_events())
  ├─ Controller: await dispatch_events(di[EventPort], result.events)   (best-effort)
  └─ return result.value   → JSON
         └─ si hubo DomainException → handler global → {"error", "message", "code", "data"}
```

### 6.2 Entidad / agregado

Las entidades son `@dataclass` que heredan de `AggregateRoot`. Tienen un constructor de fábrica `create(...)` (valida invariantes y deja el id como transitorio) y `from_db(...)` (rehidratación). Los cambios de estado son **métodos con nombre de negocio** que validan y registran el evento:

```python
@dataclass
class User(AggregateRoot):
    id: IdField
    codigo_usuario_nova: str
    status_id: UserStatus
    bloqueado: bool = False
    motivo_bloqueo: str | None = None
    ...

    @classmethod
    def create(cls, codigo_usuario_nova: str, person: Person, ...) -> "User":
        codigo = (codigo_usuario_nova or "").strip().upper()
        if not codigo:
            raise ValueError("codigo_usuario_nova es obligatorio")
        ...
        return cls(id=IdField.transient(), status_id=UserStatus.ACTIVE, ...)

    def block(self, motivo: str) -> None:
        # valida el motivo, cambia el estado y registra el evento
        ...
        self._record(build_user_event(USER_BLOCKED_EVENT, self))
```

`AggregateRoot` **no publica**: solo acumula. Publicar es responsabilidad del borde HTTP después de que la escritura terminó.

### 6.3 Caso de uso

- Una clase por caso de uso, dependencias **por constructor** (puertos, nunca clases concretas).
- Un solo método público `execute(dto) -> ApplicationResult[ResponseDto]` (o el DTO directo en lecturas).
- Los eventos viajan en el resultado, **no** en `self`, porque `kink` registra una sola instancia y guardar estado en `self` mezclaría peticiones concurrentes.
- Los efectos secundarios no críticos (revocar sesiones, publicar eventos) se ejecutan **después** de la escritura principal y sus fallos se registran con `logger.exception` sin revertir la operación.

```python
class BlockUserUseCase:
    def __init__(self, user_repo: UserRepository,
                 session_revocation: SessionRevocationPort | None = None) -> None:
        self._user_repo = user_repo
        self._session_revocation = session_revocation

    def execute(self, dto: BlockUserDTO) -> ApplicationResult[UserResponseDto]:
        user = self._user_repo.find_by_codigo(dto.user_code)
        if user is None:
            raise UserNotFoundException(dto.user_code)
        if user.is_blocked():
            raise UserAlreadyBlockedException(dto.user_code)

        user.block(dto.motivo)
        self._user_repo.update_estado(str(user.id), user.status_id,
                                      user.motivo_bloqueo, bloqueado=user.bloqueado)

        if self._session_revocation is not None:
            try:
                self._session_revocation.revoke_on_block(str(user.id))
            except Exception:
                logger.exception("No se pudieron cerrar las sesiones de %s", user.codigo_usuario_nova)

        return ApplicationResult(to_user_response(user), user.pull_events())
```

### 6.4 Tres tipos de DTO (no mezclarlos)

| Tipo | Capa | Tecnología | Responsabilidad |
|---|---|---|---|
| **Request** | `infrastructure/dtos` | Pydantic `BaseModel` | Forma y validación sintáctica del body HTTP (tipos, longitudes, formato). |
| **Comando / DTO de aplicación** | `application/dtos` | `@dataclass` | Entrada del caso de uso, independiente de HTTP. |
| **Response DTO** | `application/dtos` | `@dataclass` / TypedDict + función `to_<x>_response(entity)` | Lo que se serializa al cliente. Nunca se expone la entidad (p. ej. `password_hash` jamás sale). |

### 6.5 Controlador

```python
router = APIRouter(tags=["identity-users"])

def _get_block_user_use_case() -> BlockUserUseCase:
    return di[BlockUserUseCase]

async def _finish(result: ApplicationResult[_T]) -> _T:
    await dispatch_events(di[EventPort], result.events)
    return result.value

@router.put("/users/{codigo_usuario_nova}/block")
async def block_user(
    codigo_usuario_nova: str,
    body: BlockUserRequest,
    use_case: BlockUserUseCase = Depends(_get_block_user_use_case),
    current_user: Any = Depends(get_current_user_id),
) -> UserResponseDto:
    return await _finish(use_case.execute(
        BlockUserDTO(user_code=codigo_usuario_nova, motivo=body.motivo)))
```

Reglas: el controlador **no contiene lógica de negocio** ni accede a la base de datos; solo traduce HTTP ↔ DTO, resuelve dependencias y publica eventos. Las escrituras reciben el actor con `Depends(get_current_actor)` (devuelve `AuditMetadata` con el `user_code` del token) para registrar la autoría.

⚠️ Los endpoints son `async def` pero llaman a casos de uso **síncronos** que usan `pyodbc` (bloqueante). Ver Parte II, E6.

### 6.6 Repositorio SQL (sin ORM)

- Implementa el puerto del dominio. Recibe `DatabaseHelper` por constructor.
- SQL **siempre parametrizado** con `?`. Prohibido `SELECT *`: columnas explícitas.
- Nombres de tabla desde el enum `TableNames` (nunca strings sueltos) y nombres de columna desde `mappers/column_mappings.py`.
- Códigos de catálogo (estados, tipos) se resuelven a ids con `CatalogResolver`/`StatusTranslator`, **con alcance por entidad** (`to_uuid(status, entidad_codigo="USER")`), porque el mismo código (`ACTIVO`) existe para varias entidades.
- `DatabaseHelper.unit_of_work()` comparte una transacción entre varias sentencias (patrón "cerrar vigencia anterior y abrir la nueva").
- Altas con PK `BIGINT IDENTITY`: `build_insert_returning_id(table, columns)` genera `INSERT ... OUTPUT INSERTED.id INTO @nova_ids ...`, válido incluso con triggers.
- Errores de SQL Server (unique, FK) se traducen a excepciones de dominio en `error_translator.py`.

Convención de tablas en la base de datos:

| Prefijo | Tipo | Clave |
|---|---|---|
| `cat_*` | Catálogo de referencia (sembrado) | sin IDENTITY |
| `ms_*` | Maestro | `BIGINT IDENTITY` |
| `config_*` | Asociación, normalmente historizada (`fecha_inicio`/`fecha_fin`) | `BIGINT IDENTITY` |
| `h_*` | Histórico de alto volumen | `BIGINT IDENTITY` |

Esquemas: `ref`, `auth`, `sec`, `rbac`, `org`, `audit` (uno por área funcional).

### 6.7 Excepciones y envelope de error

Toda excepción de negocio hereda de `DomainException(message, code, data)`. Un handler global en `main.py` la convierte en:

```json
{ "error": true, "message": "El usuario ya está bloqueado", "code": 422, "data": null }
```

`data` permite detalles estructurados (por ejemplo `{"attempts_remaining": 2}` o `{"retry_after_seconds": 3600}`). Las excepciones no controladas devuelven un 500 genérico sin stack trace. Los errores de validación de Pydantic devuelven 400 **sin** reflejar el valor enviado (`input`/`ctx` se eliminan para no devolver contraseñas).

⚠️ No todas las rutas usan el mismo envelope. Ver Parte II, S4.

### 6.8 Eventos de dominio

1. El agregado registra (`_record`) el evento con metadatos (`event_id`, `event_type`, `occurred_on`, `version`, `actor`).
2. El caso de uso los devuelve en `ApplicationResult.events`.
3. El controlador los publica con `dispatch_events(EventPort, events)`.
4. `InProcessEventBus` los entrega a los suscriptores locales (p. ej. `audit`) y delega al `RestEventAdapter` (servicio de eventos externo, con circuit breaker).

⚠️ La publicación es *best-effort* y ocurre después del commit, sin outbox. Ver Parte II, S9.

### 6.9 Colaboración entre contextos mediante puertos

Ejemplo: `identity` necesita cerrar sesiones (que pertenecen a `authentication`) al bloquear o inactivar a un usuario. En lugar de importar el repositorio de sesiones:

1. El puerto `SessionRevocationPort` vive en `shared/domain/ports`.
2. `authentication/bootstrap.py` registra su implementación (`SessionRevocationService`).
3. `identity` la recibe por constructor.

Lo mismo aplica a `OrganizationalNodeLookup` (identity → organizational_structure) y `UserAccountBlockPort` (authentication → identity).

### 6.10 Bootstrap e inyección de dependencias

```python
def bootstrap() -> None:
    db_helper = di[DatabaseHelper] if DatabaseHelper in di else DatabaseHelper()
    user_repo = SqlUserRepository(status_translator=di[StatusTranslator], db_helper=db_helper)
    di[UserRepository] = user_repo                       # se registra por la INTERFAZ
    di[BlockUserUseCase] = BlockUserUseCase(
        user_repo=user_repo, session_revocation=get_session_revocation())
```

Las dependencias se registran por su **tipo abstracto** (puerto), lo que permite sustituirlas en pruebas (`di[UserRepository] = FakeRepo()`).

### 6.11 Configuración

- `Settings` (pydantic-settings) centraliza **todas** las variables, con alias en mayúsculas (`AZURE_SQL_SERVER`, `JWT_EXPIRE_MINUTES`, …) y `get_settings()` cacheado con `@lru_cache`.
- `config_validator.validate_and_fail_fast()` aborta el arranque en producción si falta una variable crítica.
- Los secretos se leen primero de archivos montados (`SECRETS_PATH/db-password`, típico de Kubernetes/Container Apps) y, si no existen, de la variable de entorno (útil en desarrollo).
- `.env.example` documenta todas las variables sin valores reales. `.env` y `keys/` están en `.gitignore`.
- Los parámetros de negocio sensibles (TTL de códigos, intentos máximos, bloqueos) son **configurables** y, cuando el frontend los necesita, se devuelven en la respuesta (`expires_in`, `attempts_remaining`, `retry_after_seconds`) para no codificarlos dos veces.

---

## 7. Seguridad implementada

| Control | Implementación | Estado |
|---|---|---|
| Autenticación de API | JWT **RS256** (asimétrico); clave privada solo en el emisor; pública expuesta en `/.well-known/jwks.json` con `kid` | ✅ |
| Validación del token | Firma, `exp` y `sub` obligatorios, `type == access_token`, IP del token = IP del request, `leeway` acotado; mensaje de error genérico | ✅ (⚠️ no valida `aud`/`iss`) |
| Algoritmos permitidos | Lista blanca; aborta si `JWT_ALGORITHM` no está permitido | ✅ |
| Refresh token | Opaco, en cookie `HttpOnly` + `Secure` + `SameSite`, almacenado como HMAC, rotación en cada refresh | ✅ |
| CSRF | Double-submit (cookie + header) para métodos no seguros; exenciones explícitas por prefijo solo para rutas sin sesión | ✅ |
| Headers | CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS | ✅ (⚠️ aplicado en dos middlewares) |
| CORS | Orígenes explícitos; en producción el arranque falla si hay `*` | ✅ |
| Fuerza bruta | Rate limit en endpoints de autenticación; bloqueo por intentos fallidos; presupuesto global de intentos en verificación de códigos con bloqueo temporal | ✅ (⚠️ en memoria) |
| Contraseñas | bcrypt; política única (≥8, mayúscula, minúscula, dígito, especial); cambio exige contraseña actual y solo sobre la propia cuenta (anti-IDOR); revoca sesiones | ✅ |
| Enumeración de usuarios | Mensajes idénticos para "no existe" y "credenciales inválidas" en login; logs internos con el motivo real | ✅ |
| Logs | `sanitizer.py` enmascara ids, correos y tokens; no se loguean contraseñas | ✅ |
| Errores | Sin stack traces al cliente; 400 de validación sin eco del valor enviado | ✅ |
| Endpoints de diagnóstico | `/circuit-breakers` solo con `APP_ENV=development` | ✅ |
| Contenedor | Multi-stage, usuario no-root (UID 10001), sin bytecode | ✅ |
| Análisis estático de seguridad | ruff reglas `S` + bandit en pre-commit | ⚠️ no corre en CI |
| **Autorización por endpoint (RBAC)** | No hay verificación de permisos por ruta | ❌ ver S1 |

---

## 8. Pruebas (estado actual)

### 8.1 Organización

- **Colocadas junto al código**: `src/<bc>/<capa>/<carpeta>/test_<archivo>.py`. `testpaths = ["src"]`.
- **Volumen** (medido el 2026-11-30): **6.791 tests recolectados**, 268 archivos de test, 44 archivos con Hypothesis, 58 con `TestClient`/`AsyncClient`.
- Fixtures globales en `conftest.py` (raíz): limpia `get_settings.cache_clear()` y el singleton `JwtValidator` entre tests. Cada contexto puede tener su `conftest.py` (p. ej. `identity/conftest.py` aísla variables de Azure Storage).
- Dobles de prueba reutilizables: `FakeDatabaseHelper` (enruta consultas por tabla y registra el SQL emitido), `testing_memory_storage.py`, `authentication/testing_fakes.py`, `testing_ddl_v5.py` (parsea el DDL real).

### 8.2 Tipos de prueba existentes

| Tipo | Qué valida | Ejemplo |
|---|---|---|
| Unitarias de dominio | Entidades, VO, servicios de dominio | `identity/domain/value_objects/test_document_identity.py` |
| Unitarias de caso de uso | Orquestación con repositorios falsos/mocks | `identity/application/use_cases/test_block_user_use_case.py` |
| **Property-based (Hypothesis)** | Invariantes para cualquier entrada: "reactivar a un inactivo conserva el bloqueo", "ida y vuelta inactivar/reactivar solo cambia estado y fecha" | `test_reactivate_user_properties.py` |
| Router HTTP ("integración" en memoria) | Router real + casos de uso reales + repositorios SQL reales sobre `FakeDatabaseHelper`; afirma status, envelope y SQL emitido | `identity/infrastructure/controllers/test_user_router_integration.py` |
| **Contrato contra el DDL** | `TableNames`, columnas y traducción de errores coinciden con el script DDL real | `shared/infrastructure/database/test_table_names_vs_ddl.py` |
| **Arquitectura (trinquete)** | Capas puras, controladores sin SQL, SQL parametrizado, solo tablas del DDL, sin DELETE físico, transacciones acotadas, matriz de dependencias entre contextos | `src/test_architecture.py` (global), `audit/test_architecture.py` |
| Preservación / regresión | Comportamiento que no debe cambiar tras un refactor | `identity/test_preservation_baseline.py` |
| Contrato de eventos | Forma de los eventos publicados | `identity/test_published_events_contract.py` |
| Integración real con Azure (opt-in) | Azure Blob real, marcador `azure_integration` y variable `RUN_AZURE_BLOB_INTEGRATION_TESTS=1` | `shared/infrastructure/storage/test_azure_blob_integration.py` |

### 8.3 Resultado medido (2026-11-30, `pytest --cov=src`, Python 3.14)

| Métrica | Valor |
|---|---|
| Tests recolectados | 6.791 |
| Aprobados / fallidos / omitidos | 6.773 / **14** / 4 |
| % de aprobados | 99,79 % |
| Cobertura de líneas (`src`, sin tests) | **93 %** (16.981 sentencias, 1.262 sin cubrir) |
| Duración | ~4 min 37 s |

Los 14 fallos:

- **10 de la suite global de arquitectura** (`src/test_architecture.py`): 11 interpolaciones nuevas de valores en SQL (guarda E), 20 importaciones nuevas `application → otro contexto` y 1 `infrastructure → otro contexto` (guarda I), 2 pares bidireccionales entre contextos no documentados, 4 tablas no declaradas en el DDL y 4 referencias a objetos del modelo V8 (guarda D), 2 consultas de vigencia sin `fecha_fin IS NULL` (guarda F), 2 incoherencias de `AuditMetadata` (guarda H) y 18 excepciones obsoletas que ya pueden retirarse de la lista de deuda (guarda B).
- **4 de `test_jwt_validator.py`**: el validador ahora devuelve un mensaje genérico ("Could not validate credentials") y el test todavía espera el mensaje detallado anterior. Es un test desactualizado, no un fallo de seguridad.

Ninguno de los 14 bloqueó el pipeline (ver T2). La lección: **las guardas existen y detectan exactamente lo que deben, pero si el CI no las hace obligatorias no protegen nada.**

### 8.4 Lo que no existe hoy

❌ Integración contra una base de datos real · ❌ E2E contra un entorno desplegado (hay un plan en `docs/NOVA_V5_PLAN_PRUEBAS_E2E.md`) · ❌ Pruebas de seguridad automatizadas (DAST, SCA, secretos, contenedor, matriz de autorización) · ❌ Pruebas de carga/rendimiento · ⚠️ Marcadores `unit`/`integration`/`e2e` declarados pero **no usados ni registrados** (ver T1).

---

## 9. Calidad estática

| Herramienta | Configuración | Dónde corre |
|---|---|---|
| **ruff** | `line-length=100`, `py313`, reglas `E F S B I UP ASYNC C4 DTZ ERA PIE RET SIM T20`; excepciones razonadas para tests y scripts | pre-commit (v0.4.0 ⚠️ desfasado) |
| **ruff format** | comillas dobles, espacios | pre-commit |
| **mypy** | `strict = true`, plugin pydantic | pre-commit (v1.9.0 ⚠️) |
| **bandit** | severidad/confianza media, `-ll -r src/` | pre-commit (1.7.8 ⚠️) |
| **coverage** | `source=src`, excluye tests | CI (sin umbral ⚠️) |
| **.editorconfig** | LF, UTF-8, 4 espacios en Python, 2 en YAML/JSON | IDE |

Medición actual: `ruff check src` reporta **226 hallazgos** (182 auto-corregibles); bandit reporta **103** `B608` (SQL construido con f-strings a partir de constantes; mayormente falsos positivos que ocultan los reales).

---

## 10. CI/CD (GitLab)

```
stages: info → test → build-and-push → trigger-deploy
```

| Job | Qué hace |
|---|---|
| `info` | Imprime variables del pipeline |
| `run_tests` | `python:3.14-alpine`, compila dependencias, ejecuta `pytest -m unit`, `pytest -m integration` y `pytest` completo (todos con `|| true`), genera `report.xml` (JUnit) y `coverage.xml` (Cobertura) y aplica `check_pass_rate.py $MIN_PASS_RATE` (hoy 30 %) |
| `build_and_push_acr` | `docker build -f cloud/Dockerfile`, push a Azure Container Registry con tag `$CI_COMMIT_SHORT_SHA` y `latest` |
| `trigger_deploy` | Dispara el pipeline del proyecto de despliegue (`$DEPLOY_PROJECT`, `strategy: depend`) con imagen y entorno |

Entornos: MR/push a `developer` → `dev`; `release-*` → `qa`; tag `vX.Y.Z` protegido → `prd`. El pipeline solo corre si cambian `src/**`, `cloud/**` o `.gitlab-ci.yml`.

---

## 11. Documentación y forma de trabajo

| Carpeta | Contenido | Valor |
|---|---|---|
| `docs/` | Documentación **funcional** por contexto (visión, reglas, requisitos no funcionales, interacciones entre contextos, modelo transversal) | ✅ Fuente de verdad del negocio |
| `tecnica/contratos/` | Contratos para el frontend (`frontend-api-contract.yml` OpenAPI 3.1 generado desde `/openapi.json`), guías de integración, rupturas de contrato | ✅ |
| `tecnica/database/` | DDL autoritativo del modelo | ✅ (lo leen los tests de contrato) |
| `tecnica/postman/` | Colecciones por contexto | ✅ |
| `.kiro/specs/<feature>/` | Spec-driven development: `requirements.md` → `design.md` → `tasks.md` | ✅ Trazabilidad requisito → tarea → test (los tests citan "Requisito 19.4", "tarea 15.1") |
| `skills/` | Instrucciones para agentes de IA por capa: `architecture`, `domain-layer`, `application-layer`, `infrastructure-layer`, `best-code` | ✅ (⚠️ algunas reglas desfasadas: la skill pide `black` 88 col y la carpeta `repository/`, el código usa ruff 100 col y `repositories/`) |
| `docs/NOVA_V5_*.md` | Baseline de pruebas, catálogos requeridos, decisiones pendientes, plan E2E, recomendaciones al DBA | ✅ |

Convenciones de commits: Conventional Commits con scope (`feat(auth): ...`, `feat(authentication): ...`). Flujo de ramas: `feature/*` → `developer` → `release-*` → tag `vX.Y.Z`.

### 11.1 Comandos locales

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env            # completar valores
uvicorn src.main:app --reload --host localhost --port 8000
# Swagger: http://localhost:8000/docs  ·  ReDoc: /redoc  ·  OpenAPI: /openapi.json
pytest                             # toda la suite
pytest src/identity                # un contexto
pytest --cov=src --cov-report=html
```

---

# PARTE II — DIAGNÓSTICO: BRECHAS Y OPORTUNIDADES DE MEJORA

Cada hallazgo indica **evidencia**, **riesgo** y **acción**. Prioridad: **P0** (bloqueante, corregir ya), **P1** (antes de replicar en nuevos proyectos), **P2** (mejora continua).

## 12. Pruebas y CI

| ID | Hallazgo | Evidencia | Riesgo | Acción | Prio |
|---|---|---|---|---|---|
| **T1** | `pytest.ini` anula `[tool.pytest.ini_options]` de `pyproject.toml`: pytest usa **un solo** archivo de configuración y `pytest.ini` tiene prioridad. Se pierden `testpaths`, `addopts --strict-markers` y los marcadores `unit`, `integration`, `e2e`, `slow`. | `pytest --markers` solo muestra `azure_integration`; `pytest -m unit` → *"no tests collected (6791 deselected)"*. | Los pasos "unitarias" e "integración" del CI **no ejecutan nada**; la separación por tipo de prueba es ficticia. | Eliminar `pytest.ini` y mover `asyncio_mode` y `azure_integration` a `pyproject.toml`. Marcar los tests por carpeta (ver §20) o con `pytestmark`. | P0 |
| **T2** | Todos los `pytest` del CI terminan en `|| true` y el gate exige solo 30 % de aprobados. | `.gitlab-ci.yml`, `MIN_PASS_RATE: "30"`. Hoy hay 14 tests en rojo (10 de arquitectura) y el pipeline pasa. | Se puede desplegar con 70 % de tests fallando; las guardas de arquitectura y seguridad no protegen. Un test rojo deja de significar algo. | Meta: **100 % de aprobados** (los tests inestables se arreglan o se marcan `xfail` con ticket). Subir el umbral por sprint hasta llegar a 100 y agregar umbral de **cobertura** (`--cov-fail-under`). | P0 |
| **T3** | ruff, mypy y bandit no se ejecutan en CI; pre-commit usa versiones de hace años (ruff 0.4 vs 0.16; mypy 1.9 vs 2.3). | `.pre-commit-config.yaml`; 226 hallazgos de ruff en `src`. | La calidad depende de que cada desarrollador tenga pre-commit instalado. | Job `quality` en CI: `ruff check`, `ruff format --check`, `mypy src`, `bandit`. Alinear versiones de pre-commit con `requirements`. | P0 |
| **T4** | No hay pruebas contra una base de datos real; todo usa `FakeDatabaseHelper`. | Errores encontrados en desarrollo solo detectables con BD real: número de marcadores `?` distinto al de parámetros, columnas inexistentes, códigos de catálogo renombrados, tipos `varbinary`. | Fallos que llegan a QA/producción. | Pruebas de integración con **SQL Server en contenedor** (Testcontainers o `services:` de GitLab con `mcr.microsoft.com/mssql/server`), aplicando DDL + migraciones + seeds. | P1 |
| **T5** | No hay pruebas E2E automatizadas. | Solo el plan `docs/NOVA_V5_PLAN_PRUEBAS_E2E.md` y colecciones Postman manuales. | Regresiones de flujo completo (login → refresh → operación → logout). | Suite E2E (pytest + httpx, o Newman con las colecciones Postman) que corre contra `dev` tras el despliegue. | P1 |
| **T6** | No hay pruebas de seguridad automatizadas. | Sin SCA, DAST, escaneo de secretos ni de contenedor; sin matriz de autorización. | Vulnerabilidades en dependencias, secretos filtrados, IDOR. | Ver §21 (SCA, SAST, secretos, contenedor, DAST, matriz de autorización). | P1 |
| **T7** | Los tests colocados junto al código terminan dentro de la imagen Docker. | `Dockerfile.dockerignore` no excluye `test_*.py`, `conftest.py`, `testing_*.py`, `tecnica/`, `migrations/`, `.kiro/`. | Imagen más grande, superficie innecesaria. | Excluirlos en `.dockerignore`, o adoptar el árbol `tests/` del estándar (§16). | P1 |
| **T8** | Versión de Python inconsistente. | `pyproject`: `>=3.13`, ruff/mypy `py313`; venv local, CI y Docker: 3.14. | Código válido en 3.14 que el linter no detecta, o viceversa. | Fijar **una** versión (`.python-version`, `requires-python`, imagen de CI, imagen Docker, ruff/mypy target). | P1 |
| **T9** | Archivos de test gigantes. | `test_create_user_use_case.py` 2.072 líneas, `test_update_user_use_case.py` 1.569. | Difícil de mantener y revisar. | Dividir por comportamiento; extraer builders/fixtures (`UserMother`, `make_user(...)`). | P2 |
| **T10** | La suite global de arquitectura está en rojo. | 10 fallos en `src/test_architecture.py`: 11 interpolaciones nuevas en SQL, 21 dependencias nuevas entre contextos, 4 tablas fuera del DDL, entre otros (§8.3). | La arquitectura se está erosionando sin que nadie lo note; las interpolaciones en SQL son potenciales inyecciones. | Corregir o documentar cada violación como deuda en la lista del trinquete, retirar las 18 excepciones obsoletas y ejecutar la suite como job **bloqueante** separado (`pytest src/test_architecture.py src/*/test_architecture.py`). | **P0** |

## 13. Seguridad

| ID | Hallazgo | Evidencia | Riesgo | Acción | Prio |
|---|---|---|---|---|---|
| **S1** | **No hay autorización por endpoint.** Las rutas solo exigen un JWT válido; no verifican rol ni permiso. | Ningún controlador valida permisos; solo `get_current_user_id`. Los endpoints de crear/bloquear usuarios y crear roles/permisos los puede invocar cualquier usuario autenticado. | **Crítico** en un módulo de seguridad: escalamiento de privilegios. | Dependencia `require_permission("IDENTITY.USER.BLOCK")` que consulte el acceso efectivo (ya existe en `authorization`), **denegar por defecto**, y un test que falle si una ruta no declara su política. | **P0** |
| **S2** | El JWT no valida `aud` ni `iss`. | `jwt_validator.py`: `"verify_aud": False`, sin `issuer=`. | Un token emitido para otra audiencia/sistema con la misma clave sería aceptado. | Emitir y exigir `iss` y `aud` por aplicativo. | P1 |
| **S3** | Estado de seguridad en memoria del proceso: rate limiter (3 instancias distintas de `Limiter`: `main.py`, `health_controller.py` y `shared/rate_limit`), almacén de códigos de reset, challenges OTP en memoria como alternativa. | `Limiter(key_func=get_remote_address)` repetido; `InMemoryPasswordResetStore`. | Con varias réplicas los límites y bloqueos no se comparten; un reinicio los borra. | Un único `Limiter` con `storage_uri` en **Redis**; stores de reset/OTP en Redis; `config_validator` debe fallar en producción si se usa un store en memoria. | P1 |
| **S4** | Envelope de error inconsistente. | `DomainException` → `{error,message,code,data}`; `HTTPException` (JWT) → `{detail}`; CSRF → `{detail}`; validación → `{message,errors,code,data}` sin `error`; rate limit → formato de slowapi. | El frontend necesita varios parsers; se filtran diferencias que dan pistas a un atacante. | Un único formato (recomendado **RFC 9457 `application/problem+json`** o el envelope propio) para **todas** las respuestas de error, con `correlation_id`. | P1 |
| **S5** | `google-services.json` versionado en el repositorio con una API key de Firebase. | `git ls-files` lo incluye. | Las claves de cliente Android no son secretas por diseño, pero sin restricciones de API/app pueden abusarse. | Sacarlo del repo backend, restringir la clave en Google Cloud y cargar credenciales de servidor como secreto. | P1 |
| **S6** | Headers de seguridad aplicados en dos middlewares (`CsrfMiddleware` y `SecurityHeadersMiddleware`) con CSP distintas. | `_SECURITY_HEADERS` en `csrf_middleware.py`. | Divergencia silenciosa de políticas. | Un solo middleware de headers; CSRF solo valida CSRF. | P2 |
| **S7** | 103 hallazgos `B608` de bandit por SQL armado con f-strings (tabla/columna desde constantes). | `bandit -ll`. | El ruido oculta una inyección real cuando aparezca. | Centralizar la construcción de SQL en un query builder interno que solo acepte `TableNames`/columnas mapeadas y justificar `# nosec B608` **solo** ahí. Cualquier `B608` nuevo fuera del builder rompe el CI. | P1 |
| **S8** | `/ready` responde **200** aunque la base de datos no esté disponible. | `health_controller.py` devuelve `{"status": "not ready"}` con 200. | El orquestador envía tráfico a una réplica rota. | Responder **503** cuando no está listo. | P1 |
| **S9** | Eventos (incluida la auditoría) publicados después del commit, *best-effort*, sin outbox. | `dispatch_events` registra el error y continúa. | Pérdida silenciosa de eventos de auditoría: incumplimiento en un módulo de seguridad. | **Transactional outbox**: guardar el evento en una tabla `outbox` en la misma transacción y publicarlo con un worker con reintentos. | P1 |
| **S10** | Dependencias redundantes o sin uso en la imagen de producción: `python-jose` **y** `pyjwt`; `requests` **y** `httpx` **y** `aiohttp` (sin uso); `sqlalchemy` (sin uso); pytest/ruff/mypy/bandit dentro de `requirements.txt`. | `grep` sobre `src`. | Mayor superficie de ataque y de CVE; `python-jose` tiene mantenimiento escaso. | Un solo cliente JWT (`pyjwt`), un solo cliente HTTP (`httpx`); separar dependencias de prod y dev. | P1 |
| **S11** | Secretos en archivos o variables, sin bóveda. | `SECRETS_PATH` + `.env`. | Rotación manual. | Azure Key Vault + Managed Identity (también para Azure SQL: autenticación con Entra ID en lugar de usuario/contraseña). | P2 |

## 14. Estructura y diseño

| ID | Hallazgo | Evidencia | Acción | Prio |
|---|---|---|---|---|
| **E1** | Códigos de catálogo como literales en el SQL. | Subconsultas con `'SESSION_AUTH'`, `'ACCOUNT_EXT_USER'`, `'SISTEMA'`; un renombrado del catálogo provocó un 500 en el login. | Enums/constantes únicas por entidad de catálogo + **test de contrato contra los seeds** (igual que `TableNames` contra el DDL). | P1 |
| **E2** | El orden de arranque de los contextos depende de comentarios; los controladores usan `di[...]` como service locator. | `main.py` (comentarios sobre el orden), controladores con `di[EventPort]`. | Un composition root explícito, un test de arranque que resuelva **todas** las dependencias de **todas** las rutas, y dependencias de FastAPI tipadas en lugar de `di[...]` dentro del cuerpo. | P2 |
| **E3** | Mezcla de idiomas sin regla escrita. | `rol_controller.py`, `permiso_controller.py`, `asignacion_controller.py` frente a `user_controller.py`. | Regla única (ver §17.2). | P2 |
| **E4** | Ubicación irregular. | Casos de uso de identity en `use_cases/` y `use_cases/user/`; `delete_user_use_case.py` contiene `DeactivateUserUseCase` y un alias `DeleteUserUseCase`. | Un archivo por caso de uso con el mismo nombre que la clase; borrar alias tras migrar. | P2 |
| **E5** | Archivos grandes. | `user_controller.py` 863 líneas. | Un router por recurso/subrecurso (`users`, `users/photo`, `users/status`, …). | P2 |
| **E6** | **E/S bloqueante en endpoints `async`.** 126 endpoints `async def` llaman a casos de uso síncronos con `pyodbc`; solo 5 usan `run_in_threadpool`. | `get_user` llama `use_case.execute(...)` directamente dentro de `async def`. | Cada consulta bloquea el event loop: con carga, toda la API se serializa. | Declarar los endpoints que hacen E/S síncrona como `def` (FastAPI los ejecuta en el threadpool) o envolverlos siempre en `run_in_threadpool`. A futuro: driver asíncrono. | **P0** |
| **E7** | Raíz desordenada y documentación dispersa. | `DER - Seguridad V8_*.sql` y `google-services.json` en la raíz; `docs/`, `documents/`, `tecnica/`; el test de `TableNames` cita `docs/database/...` pero el DDL está en `tecnica/database/`. | Estructura de §16. | P2 |
| **E8** | Migraciones sin herramienta ni control de versión aplicada. | `migrations/007_nuevo_modelo_12oct.sql` y `007_usuario_tasa_metodo.sql` (prefijo duplicado). | Flyway, sqlpackage (dacpac) o Alembic en modo SQL puro, con tabla de historial y ejecución en el pipeline. | P1 |
| **E9** | `Makefile` y `README.md` desactualizados. | `uvicorn main:app`, `flake8`, `black`, `isort`, `requirements-dev.txt` y `ias/Dockerfile` (no existen). | Un `Makefile`/`justfile` vigente probado en CI (`make check` = lo que corre el pipeline). | P1 |
| **E10** | Las *skills* para IA contradicen la configuración real. | `best-code/skill.md`: black 88 columnas, carpeta `repository/`. | Sincronizarlas con este blueprint; una sola fuente. | P1 |

## 15. Observabilidad y operación

| ID | Hallazgo | Acción | Prio |
|---|---|---|---|
| **O1** | Logs en texto plano (`logging.basicConfig`), sin `correlation_id`. | Logs **JSON** estructurados; middleware `X-Request-ID` que propague el id a logs, eventos y respuestas de error. | P1 |
| **O2** | Sin métricas ni trazas. | OpenTelemetry (FastAPI, pyodbc, httpx) exportando a Azure Monitor / Application Insights. Métricas mínimas: latencia p95 por ruta, tasa de 5xx, logins fallidos, bloqueos. | P1 |
| **O3** | Imagen basada en Alpine que compila dependencias (rust/cargo) en cada build. | `python:3.x-slim` (Debian, wheels precompilados y ODBC oficial) y caché de capas. | P2 |
| **O4** | Imagen etiquetada también como `latest`. | Desplegar siempre por SHA/tag inmutable; firmar la imagen (cosign) y generar SBOM. | P2 |

---

# PARTE III — ESTÁNDAR OBJETIVO PARA NUEVOS PROYECTOS

## 16. Estructura de repositorio objetivo

```
<aplicativo>-api/
├── src/
│   └── <paquete>/                     # p. ej. nova_seguridad (paquete instalable)
│       ├── main.py                    # crea la app; NO contiene lógica
│       ├── bootstrap/                 # composition root: registro de dependencias por contexto
│       ├── shared/                    # shared kernel (copiar del proyecto base y versionar)
│       │   ├── domain/
│       │   └── infrastructure/
│       │       ├── http/              # envelope de error, handlers, correlation id, paginación
│       │       ├── security/          # JWT, CSRF, headers, require_permission, rate limit
│       │       ├── persistence/       # DatabaseHelper, query builder, unit of work, outbox
│       │       ├── observability/     # logging JSON, OpenTelemetry
│       │       └── config/
│       └── <contexto>/
│           ├── domain/{entities,value_objects,services,events,exceptions,repositories,ports}
│           ├── application/{dtos,services,use_cases}
│           └── infrastructure/{http,persistence,adapters,catalogs,mappers,read_models}
├── tests/
│   ├── conftest.py
│   ├── unit/<contexto>/...            # sin E/S; espejo de src/
│   ├── integration/<contexto>/...     # BD real en contenedor, adaptadores reales
│   ├── contract/                      # OpenAPI vs contrato publicado, DDL, catálogos, eventos
│   ├── architecture/                  # import-linter + guardas ast
│   ├── security/                      # matriz de autorización, CSRF, JWT, rate limit, headers
│   ├── e2e/                           # contra un entorno desplegado
│   └── performance/                   # Locust/k6 (opcional por aplicativo)
├── db/
│   ├── migrations/V001__init.sql      # Flyway (o la herramienta elegida)
│   └── seeds/                         # catálogos sembrados, idempotentes
├── deploy/
│   ├── Dockerfile
│   └── .dockerignore
├── docs/
│   ├── functional/                    # documento funcional por contexto
│   ├── technical/                     # ADRs, contratos, diagramas, DDL
│   │   └── adr/NNNN-<decision>.md
│   ├── specs/<feature>/{requirements,design,tasks}.md
│   └── ai/                            # skills / instrucciones para agentes (sincronizadas con este blueprint)
├── postman/                           # colecciones + environment (ejecutables con Newman en CI)
├── scripts/
├── .github|.gitlab/                   # plantillas de MR e issues
├── .gitlab-ci.yml
├── .pre-commit-config.yaml
├── .importlinter
├── .env.example
├── .python-version
├── pyproject.toml                     # ÚNICA configuración: deps, ruff, mypy, pytest, coverage, bandit
├── uv.lock (o requirements*.txt generados con pip-compile)
├── Makefile / justfile                # mismos comandos que el CI
├── CLAUDE.md / AGENTS.md              # instrucciones de proyecto para agentes de IA
└── README.md                          # cómo levantar, probar y desplegar (verificado)
```

> **Decisión sobre la ubicación de los tests.** El proyecto base colocó los tests junto al código, lo que da mucha cercanía pero mezcla código de prueba en la imagen y hace que el tipo de prueba dependa de marcadores que nadie pone. Para los nuevos proyectos se recomienda `tests/<tipo>/<contexto>/`: el **tipo de prueba lo define la carpeta**, lo que permite ejecutar `pytest tests/unit` en segundos, `tests/integration` con BD, etc., y alinearse con las etapas que exige QA. Si un equipo prefiere mantener la colocación, debe (a) aplicar marcadores automáticamente desde `conftest.py` según la ruta y (b) excluir los tests del `.dockerignore`.

## 17. Reglas obligatorias

### 17.1 Arquitectura

1. Un bounded context por subdominio del documento funcional; nada de carpetas horizontales globales.
2. Regla de dependencias de §3.2, **verificada en CI de forma bloqueante**: import-linter para capas e independencia de contextos, más una suite AST tipo **trinquete** copiada del proyecto base (`src/test_architecture.py`) para lo que import-linter no ve (SQL parametrizado, solo tablas del DDL, sin DELETE físico, transacciones, coherencia con el DDL).
3. Cada caso de uso: una clase, un archivo, `execute(dto)`, dependencias por constructor y tipadas con puertos.
4. Entidades con fábricas `create`/`from_db`, invariantes en el dominio y cambios de estado mediante métodos de negocio que registran eventos.
5. Los controladores solo traducen HTTP ↔ DTO; jamás contienen SQL ni reglas de negocio.
6. Comunicación entre contextos solo por puertos (`shared/domain/ports` o el contexto consumidor define el puerto y el proveedor lo implementa).
7. Lecturas complejas (listados con filtros, joins) en `read_models/`, no forzando el agregado.
8. Toda decisión de arquitectura no obvia se registra en un **ADR** (`docs/technical/adr`).

### 17.2 Código

- Python fijado en **una** versión en todo el ciclo (local, CI, Docker, ruff, mypy).
- `ruff` (lint + formato), `mypy --strict`, sin `print`, sin `import *`, sin `eval/exec`, sin `SELECT *`, SQL siempre parametrizado.
- **Idioma:** identificadores de código (clases, funciones, módulos, archivos) en **inglés**; atributos que mapean columnas y campos del contrato HTTP en **español**, iguales a la base de datos y al documento funcional. Documentación y mensajes al usuario en español.
- Archivos de menos de ~400 líneas (controladores divididos por recurso).
- Endpoints que ejecutan E/S síncrona se declaran `def` (no `async def`).
- Comentarios solo para el *por qué* no obvio.

### 17.3 API y contrato

- Prefijo `/api/v1`, recursos en plural, identificadores públicos estables (códigos de negocio, no ids internos).
- **Un solo formato de error** para todo (incluye 401/403/404/422/429/500, CSRF, validación y rate limit), con `correlation_id`.
- Paginación obligatoria en listados (`pagina`, `tamanio_pagina`, total).
- OpenAPI generado y **versionado** (`docs/technical/openapi.yaml`); un test de contrato falla si el OpenAPI generado difiere del publicado sin actualizar la versión.
- Los parámetros configurables que el frontend necesita (TTL, intentos restantes, reintentar en) se devuelven en la respuesta.

### 17.4 Persistencia

- Migraciones con herramienta (Flyway / sqlpackage / Alembic-SQL) ejecutadas por el pipeline; nunca a mano en QA/PRD.
- `TableNames`, columnas y **códigos de catálogo** centralizados y verificados con tests de contrato contra DDL **y** seeds.
- Transacciones explícitas (`unit_of_work`) en operaciones de varias sentencias.
- **Outbox** para eventos que no se pueden perder (auditoría).

## 18. Línea base de seguridad (checklist obligatorio por aplicativo)

**Autenticación y sesión**
- [ ] JWT RS256 con `kid`, JWKS publicado, rotación de claves documentada.
- [ ] Validar `exp`, `sub`, `iss`, **`aud`**, `type`; leeway ≤ 30 s; lista blanca de algoritmos.
- [ ] Access token de vida corta (5–15 min); refresh opaco en cookie `HttpOnly; Secure; SameSite`, rotado y revocable.
- [ ] CSRF double-submit en métodos no seguros cuando hay cookies.

**Autorización**
- [ ] `require_permission(...)` en **todas** las rutas de negocio; denegar por defecto.
- [ ] Test de arquitectura: ninguna ruta sin política declarada (salvo lista blanca explícita: health, login, JWKS).
- [ ] Verificación de propiedad del recurso (anti-IDOR) en operaciones "sobre mí mismo".

**Entrada y salida**
- [ ] Validación Pydantic con longitudes máximas; tamaño máximo de body y de archivos.
- [ ] Sin stack traces ni eco de valores enviados en errores.
- [ ] Headers de seguridad en un solo middleware; CORS con orígenes explícitos (el arranque falla con `*` en producción).

**Abuso**
- [ ] Rate limiting con almacenamiento compartido (Redis) en login, OTP, reset y endpoints costosos.
- [ ] Bloqueos/lockouts en almacenamiento compartido y configurables.
- [ ] Mensajes que no permiten enumerar usuarios.

**Secretos y configuración**
- [ ] Ningún secreto en el repositorio (gitleaks en pre-commit y CI).
- [ ] Key Vault + Managed Identity en QA/PRD; `.env` solo en local.
- [ ] Validación fail-fast de configuración al arrancar.

**Datos y trazabilidad**
- [ ] Contraseñas con bcrypt/argon2; política centralizada.
- [ ] Logs sin datos sensibles (sanitizador) y en JSON con `correlation_id`.
- [ ] Auditoría de operaciones sensibles con outbox (no se pierde).

**Cadena de suministro y contenedor**
- [ ] Dependencias fijadas con lock; prod y dev separadas; sin librerías sin uso.
- [ ] SCA (`pip-audit`), SAST (`bandit`, `ruff S`, Semgrep opcional), escaneo de imagen (Trivy), SBOM.
- [ ] Imagen slim, usuario no-root, sin tests ni documentación dentro, tag inmutable.

**Operación**
- [ ] `/health` (liveness) y `/ready` (readiness, **503** si una dependencia crítica falla).
- [ ] Endpoints de diagnóstico solo en desarrollo.

## 19. Estrategia de pruebas (alineada con QA: unitarias, integración, E2E y seguridad)

### 19.1 Pirámide y definición de cada nivel

| Nivel | Qué cubre | Dobles permitidos | Herramientas | Cuándo corre | Meta |
|---|---|---|---|---|---|
| **Unitarias** (`tests/unit`) | Entidades, VO, servicios de dominio, casos de uso | Repositorios/puertos falsos en memoria (preferibles a `MagicMock`) | pytest, **Hypothesis** para invariantes | Cada commit (pre-commit opcional) y cada MR | < 60 s; cobertura ≥ **90 %** en `domain` y `application` |
| **Integración** (`tests/integration`) | Repositorios SQL contra **SQL Server real en contenedor**; adaptadores (Azure Blob con Azurite, Redis real, SMTP con MailHog/smtp4dev); routers con la app completa | Solo servicios externos de terceros no emulables (SAP, Entra ID → WireMock/respx) | pytest, Testcontainers o `services:` de GitLab, `httpx.AsyncClient`/`TestClient` | Cada MR | Toda consulta SQL ejercitada al menos una vez; DDL + migraciones + seeds aplicados en el contenedor |
| **Contrato** (`tests/contract`) | OpenAPI generado vs publicado; `TableNames`/columnas/catálogos vs DDL y seeds; forma de eventos publicados | — | pytest, schemathesis (opcional) | Cada MR | 0 diferencias no versionadas |
| **Arquitectura** (`tests/architecture`) | Capas, independencia de contextos, rutas con política de autorización, SQL parametrizado, tablas inmutables | — | import-linter + suite AST trinquete (heredada del proyecto base) | Cada MR, bloqueante | 0 violaciones nuevas; la lista de deuda solo baja |
| **Seguridad** (`tests/security` + jobs) | Ver §19.2 | — | pytest, pip-audit, bandit, gitleaks, Trivy, OWASP ZAP | MR (estáticas) y post-despliegue en `dev` (DAST) | 0 hallazgos altos/críticos |
| **E2E** (`tests/e2e`) | Flujos completos contra un entorno desplegado: login → operación → refresh → logout; reset de contraseña; bloqueo por intentos | Ninguno | pytest + httpx o Newman (colecciones Postman) | Post-despliegue en `dev`/`qa` | Flujos críticos del documento funcional cubiertos |
| **Rendimiento** (opcional) | Latencia y throughput de endpoints críticos | — | k6 / Locust | Antes de release | p95 dentro del SLO definido |

### 19.2 Pruebas de seguridad mínimas

1. **Matriz de autorización** (parametrizada): para cada ruta × rol, el código esperado (200/403). Detecta S1 e IDOR.
2. **JWT:** token expirado, firma inválida, `alg: none`, algoritmo no permitido, `aud`/`iss` incorrectos, `type=refresh` usado como bearer → 401.
3. **CSRF:** POST/PUT/DELETE sin header, con header distinto a la cookie → 403; rutas exentas siguen funcionando.
4. **Rate limit y lockout:** N+1 intentos → 429 con `retry_after`; el bloqueo se comparte entre dos instancias (Redis).
5. **Errores:** ninguna respuesta contiene stack trace, SQL, rutas internas ni el valor enviado de una contraseña.
6. **Headers:** presencia y valor de CSP, HSTS, `nosniff`, `X-Frame-Options` en todas las respuestas.
7. **Inyección:** entradas maliciosas (`' OR 1=1 --`, Unicode, longitudes extremas) generadas con Hypothesis contra los repositorios en integración.
8. **Estáticas en CI:** `pip-audit`, `bandit`, `ruff S`, `gitleaks`, `trivy image`.
9. **DAST:** OWASP ZAP baseline/API scan contra `dev` usando el OpenAPI.

### 19.3 Reglas de escritura de pruebas

- Nombre que describa el comportamiento (`test_bloquear_a_un_bloqueado_responde_422_sin_escribir`).
- Arrange-Act-Assert; un comportamiento por test.
- Builders/Object Mothers en `tests/<nivel>/builders.py` para no repetir setup.
- Preferir **fakes** en memoria que implementen el puerto antes que `MagicMock` (los mocks no detectan cambios de firma).
- Hypothesis para invariantes de dominio y validadores; `@settings(deadline=None)` solo si es necesario.
- Toda corrección de bug incluye el test que lo reproduce.
- Los tests no dependen de `.env` ni de servicios reales salvo en `integration/` y `e2e/` (fixtures que aíslan el entorno, como hace hoy `identity/conftest.py`).

## 20. Configuración de referencia

### 20.1 `pyproject.toml` (fragmento de pytest y coverage; sin `pytest.ini`)

```toml
[tool.pytest.ini_options]
testpaths = ["tests"]
addopts = "-ra --strict-markers --strict-config --tb=short"
asyncio_mode = "auto"
markers = [
  "unit: sin E/S",
  "integration: requiere BD/Redis/Azurite en contenedor",
  "contract: contratos OpenAPI/DDL/catálogos/eventos",
  "architecture: reglas de capas",
  "security: pruebas de seguridad",
  "e2e: contra un entorno desplegado",
  "slow: lentas",
]

[tool.coverage.run]
source = ["src"]
branch = true

[tool.coverage.report]
fail_under = 85
show_missing = true
```

`tests/conftest.py` (marca automáticamente por carpeta):

```python
import pytest

def pytest_collection_modifyitems(items: list[pytest.Item]) -> None:
    for item in items:
        for level in ("unit", "integration", "contract", "architecture", "security", "e2e"):
            if f"/tests/{level}/" in item.path.as_posix():
                item.add_marker(getattr(pytest.mark, level))
```

### 20.2 `.importlinter`

```ini
[importlinter]
root_package = nova_app

[importlinter:contract:layers]
name = Capas hexagonales por contexto
type = layers
containers =
    nova_app.identity
    nova_app.authentication
layers =
    infrastructure
    application
    domain

[importlinter:contract:domain-pure]
name = El dominio no depende de frameworks
type = forbidden
source_modules = nova_app.*.domain
forbidden_modules = fastapi, starlette, pydantic, pyodbc, kink, httpx

[importlinter:contract:independent-contexts]
name = Los contextos no importan la infraestructura de otros
type = independence
modules =
    nova_app.identity.infrastructure
    nova_app.authentication.infrastructure
```

### 20.3 Pipeline de referencia (GitLab CI)

```yaml
stages: [quality, test, security, build, deploy, verify]

variables:
  PYTHON_IMAGE: python:3.13-slim

.python: &python
  image: $PYTHON_IMAGE
  before_script:
    - pip install uv && uv sync --frozen --all-groups

lint_type:
  <<: *python
  stage: quality
  script:
    - ruff check .
    - ruff format --check .
    - mypy src
    - lint-imports

unit:
  <<: *python
  stage: test
  script:
    - pytest tests/unit tests/architecture tests/contract --junitxml=unit.xml
        --cov=src --cov-report=xml:coverage.xml --cov-fail-under=85
  coverage: '/TOTAL.*\s(\d+%)$/'
  artifacts:
    when: always
    reports:
      junit: unit.xml
      coverage_report: { coverage_format: cobertura, path: coverage.xml }

integration:
  <<: *python
  stage: test
  services:
    - name: mcr.microsoft.com/mssql/server:2022-latest
      alias: mssql
    - name: redis:7
      alias: redis
  variables:
    ACCEPT_EULA: "Y"
    MSSQL_SA_PASSWORD: $CI_MSSQL_SA_PASSWORD   # variable enmascarada de CI
  script:
    - ./scripts/wait_for_db.sh && ./scripts/apply_migrations.sh
    - pytest tests/integration tests/security --junitxml=integration.xml
  artifacts: { when: always, reports: { junit: integration.xml } }

sca_sast_secrets:
  <<: *python
  stage: security
  script:
    - pip-audit --strict
    - bandit -r src -ll
    - gitleaks detect --no-banner --redact

build_image:
  stage: build
  # docker build + trivy image --exit-code 1 --severity HIGH,CRITICAL + push por SHA (sin latest)

deploy_dev:
  stage: deploy
  # trigger del proyecto de despliegue (como hoy)

e2e_dast:
  stage: verify
  # pytest tests/e2e contra dev + OWASP ZAP API scan con el OpenAPI publicado
```

Reglas del pipeline: **sin `|| true`**, cualquier etapa roja bloquea el merge; el umbral de cobertura solo sube.

### 20.4 `.dockerignore` mínimo

```
.git
**/__pycache__
**/*.pyc
.env
.env.*
keys/
tests/
**/test_*.py
**/conftest.py
docs/
postman/
scripts/
.kiro/
*.md
```

## 21. Definition of Done (por historia / merge request)

- [ ] Spec actualizada (`requirements` → `design` → `tasks`) y trazabilidad requisito ↔ test.
- [ ] Tests unitarios + integración del cambio; bug corregido = test que lo reproduce.
- [ ] Ruta nueva con `require_permission` y fila en la matriz de autorización.
- [ ] Contrato OpenAPI y guía de frontend actualizados si cambia la API; colección Postman actualizada.
- [ ] Migración versionada y seeds idempotentes si cambia la BD; tests de contrato DDL/catálogo en verde.
- [ ] Pipeline completo en verde (calidad, tests, seguridad); sin bajar cobertura.
- [ ] Sin secretos, sin `print`, sin TODO sin ticket.
- [ ] ADR si se tomó una decisión de arquitectura.

## 22. Hoja de ruta para el proyecto base

| Orden | Acción | Hallazgos |
|---|---|---|
| 1 (P0) | Poner en verde los 14 tests rojos (10 de arquitectura, 4 de JWT desactualizados), eliminar `pytest.ini`, registrar marcadores, quitar `|| true`, agregar jobs bloqueantes de calidad (ruff/mypy/bandit) y de arquitectura. Con 99,79 % de aprobados hoy, `MIN_PASS_RATE` puede pasar a 100 % en cuanto se corrijan los 14 | T1, T2, T3, T10 |
| 2 (P0) | Autorización por endpoint con `require_permission` + matriz de autorización | S1 |
| 3 (P0) | Endpoints con E/S síncrona como `def` (o `run_in_threadpool`) | E6 |
| 4 (P1) | Integración con SQL Server en contenedor + migraciones con herramienta | T4, E8 |
| 5 (P1) | Redis para rate limit, lockouts, reset y OTP; un solo `Limiter` | S3 |
| 6 (P1) | Envelope de error único + `correlation_id` + logs JSON + OpenTelemetry | S4, O1, O2 |
| 7 (P1) | `aud`/`iss` en JWT; `/ready` con 503; outbox para auditoría | S2, S8, S9 |
| 8 (P1) | Limpiar dependencias, separar prod/dev, fijar versión de Python, `.dockerignore` | S10, T7, T8 |
| 9 (P1) | Jobs de seguridad: pip-audit, gitleaks, Trivy, ZAP; suite E2E post-despliegue | T5, T6 |
| 10 (P1) | Catálogos centralizados con test contra seeds; import-linter global | E1, T10 |
| 11 (P2) | Reorganizar raíz/docs, dividir controladores y tests grandes, actualizar Makefile/README/skills | E3–E5, E7, E9, E10, T9 |

---

## 23. Prompt para agentes de IA

> Copiar este bloque en `CLAUDE.md` / `AGENTS.md` del proyecto nuevo, o pegarlo al inicio de la conversación con el agente.

```text
Eres el desarrollador backend de un aplicativo de la plataforma NOVA (TASA). Debes construirlo
siguiendo el documento "Blueprint de Arquitectura Backend — Python / FastAPI", que tiene
prioridad sobre cualquier otra convención. Si la Parte I (estado del proyecto base) y la
Parte III (estándar objetivo) discrepan, aplica la Parte III.

Reglas no negociables:
1. Arquitectura hexagonal + DDD, un paquete por bounded context con domain/application/infrastructure.
   El dominio no importa frameworks. Los contextos colaboran solo mediante puertos.
2. Un caso de uso = una clase con execute(dto) que devuelve ApplicationResult; dependencias por
   constructor tipadas con puertos; eventos registrados por el agregado y publicados por el borde
   (outbox para auditoría).
3. Controladores delgados; endpoints con E/S síncrona como `def`; toda ruta de negocio declara
   require_permission(...) y se deniega por defecto.
4. SQL parametrizado, sin SELECT *, tablas desde TableNames, catálogos desde constantes con test
   de contrato contra DDL y seeds. Migraciones versionadas con herramienta.
5. Un único formato de error con correlation_id; nunca devolver stack traces ni valores sensibles.
6. Seguridad: checklist de la sección 18 completo (JWT RS256 con aud/iss, CSRF, headers, CORS
   explícito, rate limit en Redis, bcrypt, secretos en Key Vault, logs sanitizados en JSON).
7. Pruebas en tests/{unit,integration,contract,architecture,security,e2e}; unitarias con fakes y
   Hypothesis; integración contra SQL Server en contenedor; matriz de autorización; cobertura
   >= 85 % global y >= 90 % en domain/application. Todo bug corregido trae su test.
8. Calidad: ruff, ruff format, mypy --strict, import-linter, bandit, pip-audit y gitleaks deben
   pasar. El pipeline no usa `|| true`.
9. Identificadores de código en inglés; columnas y contrato HTTP en español, iguales a la BD y al
   documento funcional.
10. Antes de implementar una funcionalidad, crea o actualiza docs/specs/<feature>/requirements.md,
    design.md y tasks.md, y mantén la trazabilidad requisito → tarea → test.

Al terminar cada tarea, verifica la Definition of Done (sección 21) y reporta qué ítems quedaron
cubiertos y cuáles no.
```
