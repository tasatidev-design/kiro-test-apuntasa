"""Superficie expuesta según el entorno (blueprint §18: diagnóstico solo en desarrollo, CORS)."""

from collections.abc import Callable

import pytest
from fastapi.testclient import TestClient

from apuntasa_api.main import create_app
from apuntasa_api.shared.infrastructure.config.config_validator import ConfigurationError
from apuntasa_api.shared.infrastructure.config.settings import Settings

MakeSettings = Callable[..., Settings]
DOC_ROUTES = ("/docs", "/redoc", "/openapi.json")


@pytest.mark.parametrize("route", DOC_ROUTES)
def test_produccion_no_expone_documentacion_ni_contrato(
    make_settings: MakeSettings, route: str
) -> None:
    client = TestClient(create_app(make_settings(APP_ENV="production")))
    assert client.get(route).status_code == 404


@pytest.mark.parametrize("route", DOC_ROUTES)
def test_desarrollo_expone_documentacion(make_settings: MakeSettings, route: str) -> None:
    client = TestClient(create_app(make_settings(APP_ENV="development")))
    assert client.get(route).status_code == 200


def test_produccion_con_cors_comodin_no_arranca(make_settings: MakeSettings) -> None:
    with pytest.raises(ConfigurationError):
        create_app(make_settings(APP_ENV="production", CORS_ALLOWED_ORIGINS="*"))


def test_cors_solo_responde_a_los_origenes_permitidos(make_settings: MakeSettings) -> None:
    allowed = "https://apuntasa.tasa.com.pe"
    client = TestClient(create_app(make_settings(CORS_ALLOWED_ORIGINS=allowed)))
    preflight = {"Access-Control-Request-Method": "GET"}

    ok = client.options("/health", headers={"Origin": allowed, **preflight})
    assert ok.headers.get("access-control-allow-origin") == allowed

    other = client.options("/health", headers={"Origin": "https://evil.example", **preflight})
    assert "access-control-allow-origin" not in other.headers


def test_sin_origenes_configurados_no_se_emiten_cabeceras_cors(make_settings: MakeSettings) -> None:
    client = TestClient(create_app(make_settings()))
    response = client.get("/health", headers={"Origin": "https://apuntasa.tasa.com.pe"})
    assert "access-control-allow-origin" not in response.headers
