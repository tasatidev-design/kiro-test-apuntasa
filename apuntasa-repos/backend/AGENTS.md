# Instrucciones para desarrollar APUNTASA API

Vale para personas y agentes de IA. La fuente de estas reglas es la Parte III de
`documentos/update/BLUEPRINT_ARQUITECTURA_BACKEND_PYTHON.md`; si la Parte I (proyecto de referencia
`tasa-security-api`) y la Parte III discrepan, aplica la Parte III. Si este archivo y el blueprint
discrepan, se corrige este archivo.

## Fuentes de verdad

| Tema | Dónde |
| --- | --- |
| Reglas de negocio, casos de uso, mensajes `MSG-*` | `documentos/specs/` (Documento Funcional V4.2.0 desglosado) |
| Tablas, columnas y tipos | `documentos/specs/modelo-de-datos/00-modelo-fisico-vigente.md` (normativo; el MER draw.io es solo informativo) |
| Roles y capacidades (`ALCANCES_ADMINISTRAR`, …) | `documentos/specs/01-dominio/06-roles-capacidades-matriz-acciones.md` |
| Lo que ya consume el frontend | `apuntasa-repos/frontend/docs/specs/<feature>/` y sus puertos en `src/app/features/<feature>/domain/ports` |
| Decisiones técnicas | `docs/technical/adr/` |

## Mapa de contextos

| Paquete | Bounded context | Spec funcional |
| --- | --- | --- |
| `operational_structure` | APU-BC01 Estructura Operativa | `bounded-contexts/apu-bc01-estructura-operativa` |
| `form_management` | APU-BC02 Gestión Formularios | `bounded-contexts/apu-bc02-gestion-formularios` |
| `result_recording` | APU-BC03 Registro Resultados (Resumen, Reportes y Gráficos son lecturas de este contexto) | `bounded-contexts/apu-bc03-registro-resultados` |
| `data_scope` | APU-BC04 Alcance Datos | `bounded-contexts/apu-bc04-alcance-datos` |
| `functional_audit` | APU-BC05 Auditoría Funcional | `bounded-contexts/apu-bc05-auditoria-funcional` |
| `offline_sync` | APU-BC06 Sincronización Offline | `bounded-contexts/apu-bc06-sincronizacion-offline` |

Seguridad NOVA y la API corporativa de Sedes son sistemas externos: se consumen detrás de puertos
(ADR 0002) y nunca se replican como tablas propias.

## Reglas no negociables

1. Hexagonal + DDD: cada contexto con `domain/`, `application/` e `infrastructure/`. El dominio no
   importa frameworks. Los contextos colaboran solo mediante puertos (`shared/domain/ports`, o el
   puerto que define el consumidor con un ADR y una entrada en `ALLOWED_CROSS_CONTEXT`).
2. Un caso de uso = una clase, un archivo, `execute(dto)` que devuelve `ApplicationResult`;
   dependencias por constructor tipadas con puertos. Los eventos los registra el agregado y se
   publican por el borde; la auditoría va por outbox.
3. Controladores delgados en `infrastructure/http`; endpoints con E/S síncrona como `def`; toda ruta
   de negocio declara `require_permission(...)` y se deniega por defecto.
4. SQL parametrizado, sin `SELECT *`, sin `DELETE` físico, tablas desde `TableNames`, catálogos
   resueltos por código con test de contrato contra el DDL y los seeds. Migraciones versionadas.
5. Un único formato de error con `correlation_id`; nunca stack traces ni valores enviados.
6. Seguridad: checklist del blueprint §18 completo.
7. Pruebas en `tests/{unit,integration,contract,architecture,security,e2e}`: la carpeta define el
   tipo. Fakes en memoria antes que `MagicMock`; Hypothesis para invariantes. Cobertura ≥ 85 % global
   (meta ≥ 90 % en `domain` y `application`). Todo bug corregido trae su test.
8. Calidad: `make check` en verde (ruff, ruff format, mypy --strict, import-linter, pytest con
   cobertura, bandit, pip-audit). El pipeline no usa `|| true`.
9. Idioma: identificadores de código en inglés; columnas y campos del contrato HTTP en español, iguales
   a la BD y al documento funcional; mensajes al usuario con el texto literal del catálogo `MSG-*`.
10. Antes de implementar una funcionalidad, crear o actualizar `docs/specs/<feature>/requirements.md`,
    `design.md` y `tasks.md`, con trazabilidad requisito → tarea → test.
11. Al cambiar la API: `make openapi` y, si rompe a los consumidores, subir la versión en
    `pyproject.toml`. El frontend genera sus tipos desde `docs/technical/openapi.yaml`.

## Comandos

| Para | Comando |
| --- | --- |
| Instalar | `uv sync --frozen --all-groups` |
| Levantar | `make run` (o `uv run uvicorn --factory apuntasa_api.main:create_app --reload`) |
| Validar todo | `make check` |
| Solo pruebas rápidas | `make test-fast` |

Al terminar cada tarea, verificar la Definition of Done del blueprint (§21) y reportar qué ítems
quedaron cubiertos y cuáles no.
