# APUNTASA API

Backend del módulo APUNTASA (plataforma NOVA, TASA). Python 3.13 + FastAPI, arquitectura hexagonal +
DDD con un paquete por bounded context, según la Parte III de
`documentos/update/BLUEPRINT_ARQUITECTURA_BACKEND_PYTHON.md`.

## Requisitos

- [uv](https://docs.astral.sh/uv/) 0.13 o superior. `uv` instala Python 3.13 si no está (`.python-version`).
- Para las pruebas de integración con base de datos: SQL Server 2022 en contenedor (lo levanta el CI).

## Comandos

Los mismos que ejecuta el pipeline (`Makefile` y `.gitlab-ci.yml`):

| Objetivo | Comando |
| --- | --- |
| Instalar | `uv sync --frozen --all-groups` |
| Levantar en local | `uv run uvicorn --factory apuntasa_api.main:create_app --reload --port 8000` |
| Lint y tipos | `uv run ruff check .`, `uv run ruff format --check .`, `uv run mypy`, `uv run lint-imports` |
| Pruebas | `uv run pytest --cov --cov-report=term` |
| Seguridad estática | `uv run bandit -c pyproject.toml -r src`, `uv run pip-audit` |
| Publicar el OpenAPI | `uv run python scripts/export_openapi.py` |
| Todo (equivale al CI) | `make check` |

Con `APP_ENV=development`, Swagger queda en `http://localhost:8000/docs` y el contrato en
`/openapi.json`. En producción esas rutas no existen. El contrato versionado para el frontend está en
`docs/technical/openapi.yaml`.

Antes del primer arranque: `cp .env.example .env` y completar los valores.

## Estructura

```
src/apuntasa_api/
├── main.py                  # crea la app; sin lógica
├── bootstrap/               # composition root, un registrador por contexto, orden explícito
├── shared/                  # shared kernel (domain + infrastructure transversal)
├── operational_structure/   # APU-BC01 Estructura Operativa
├── form_management/         # APU-BC02 Gestión Formularios
├── result_recording/        # APU-BC03 Registro Resultados (incluye Resumen, Reportes y Gráficos)
├── data_scope/              # APU-BC04 Alcance Datos
├── functional_audit/        # APU-BC05 Auditoría Funcional
└── offline_sync/            # APU-BC06 Sincronización Offline
tests/{unit,integration,contract,architecture,security,e2e}/
db/{migrations,seeds}/       # DDL versionado y catálogos sembrados
deploy/                      # Dockerfile
docs/{functional,technical,specs}/
```

Cada contexto tiene `domain/`, `application/` e `infrastructure/`. Las reglas de dependencia las
verifican `lint-imports` (`.importlinter`) y la suite `tests/architecture`.

## Documentación

- Reglas para quien desarrolla (persona o agente): [AGENTS.md](AGENTS.md).
- Specs por feature y hoja de ruta: [docs/specs/README.md](docs/specs/README.md).
- Decisiones de arquitectura: [docs/technical/adr/](docs/technical/adr/).
- Fuente funcional: `documentos/specs/` (desglose del Documento Funcional V4.2.0). El modelo físico
  normativo es `documentos/specs/modelo-de-datos/00-modelo-fisico-vigente.md`.
