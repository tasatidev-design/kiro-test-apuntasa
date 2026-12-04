"""El contrato publicado para el frontend coincide con el que genera la API (blueprint §17.3)."""

from typing import Any

import yaml

from apuntasa_api import __version__
from scripts.export_openapi import PUBLISHED, generate

PUBLIC_OPERATIONAL_ROUTES = {"/health", "/ready"}


def published() -> dict[str, Any]:
    loaded: dict[str, Any] = yaml.safe_load(PUBLISHED.read_text(encoding="utf-8"))
    return loaded


def test_el_contrato_publicado_esta_al_dia() -> None:
    assert published() == generate(), (
        "El OpenAPI cambió: ejecuta `uv run python scripts/export_openapi.py` y, si el cambio "
        "rompe a los consumidores, sube la versión en pyproject.toml."
    )


def test_el_contrato_lleva_la_version_del_paquete() -> None:
    assert published()["info"]["version"] == __version__


def test_las_rutas_de_negocio_viven_bajo_api_v1() -> None:
    paths = set(generate()["paths"])
    assert {p for p in paths if not p.startswith("/api/v1/")} == PUBLIC_OPERATIONAL_ROUTES
