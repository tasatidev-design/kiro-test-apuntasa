"""Publica el contrato OpenAPI versionado en `docs/technical/openapi.yaml` (blueprint §17.3).

El frontend genera sus tipos desde ese archivo. `tests/contract/test_openapi_contract.py` falla
si el contrato generado difiere del publicado: al cambiar la API, ejecutar este script y subir la
versión de `pyproject.toml` si el cambio rompe a los consumidores.

Uso: `uv run python scripts/export_openapi.py`
"""

from pathlib import Path
from typing import Any

import yaml

from apuntasa_api.main import create_app
from apuntasa_api.shared.infrastructure.config.settings import Settings

PUBLISHED = Path(__file__).resolve().parents[1] / "docs" / "technical" / "openapi.yaml"


def generate() -> dict[str, Any]:
    # Valores fijos: el contrato no puede depender del entorno de quien lo genera.
    settings = Settings(
        _env_file=None, APP_ENV="development", LOG_LEVEL="INFO", CORS_ALLOWED_ORIGINS=""
    )
    return create_app(settings).openapi()


def render(schema: dict[str, Any]) -> str:
    return yaml.safe_dump(schema, sort_keys=False, allow_unicode=True, width=100)


def main() -> None:
    PUBLISHED.parent.mkdir(parents=True, exist_ok=True)
    PUBLISHED.write_text(render(generate()), encoding="utf-8")


if __name__ == "__main__":
    main()
