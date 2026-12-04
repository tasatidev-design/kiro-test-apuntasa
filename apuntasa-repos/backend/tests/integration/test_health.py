"""Routers con la app completa (sin base de datos)."""

from collections.abc import Callable

from fastapi.testclient import TestClient

from apuntasa_api.main import create_app
from apuntasa_api.shared.infrastructure.config.settings import Settings
from apuntasa_api.shared.infrastructure.di import resolve
from apuntasa_api.shared.infrastructure.observability.readiness import (
    ReadinessCheck,
    ReadinessRegistry,
)


class FixedCheck(ReadinessCheck):
    def __init__(self, name: str, available: bool) -> None:
        self.name = name
        self._available = available

    def is_available(self) -> bool:
        return self._available


def client_with(make_settings: Callable[..., Settings], *checks: ReadinessCheck) -> TestClient:
    app = create_app(make_settings())
    registry = resolve(app.state.container, ReadinessRegistry)
    for check in checks:
        registry.add(check)
    return TestClient(app)


def test_health_responde_ok(make_settings: Callable[..., Settings]) -> None:
    response = client_with(make_settings).get("/health")
    assert response.status_code == 200
    assert response.json() == {"estado": "ok"}


def test_ready_sin_dependencias_esta_listo(make_settings: Callable[..., Settings]) -> None:
    response = client_with(make_settings).get("/ready")
    assert response.status_code == 200
    assert response.json() == {"estado": "listo", "verificaciones": []}


def test_ready_responde_503_si_una_dependencia_critica_falla(
    make_settings: Callable[..., Settings],
) -> None:
    client = client_with(
        make_settings, FixedCheck("base_de_datos", True), FixedCheck("seguridad_nova", False)
    )
    response = client.get("/ready")
    assert response.status_code == 503
    assert response.json() == {
        "estado": "no_disponible",
        "verificaciones": [
            {"nombre": "base_de_datos", "disponible": True},
            {"nombre": "seguridad_nova", "disponible": False},
        ],
    }


def test_una_ruta_inexistente_responde_404(make_settings: Callable[..., Settings]) -> None:
    assert client_with(make_settings).get("/api/v1/no-existe").status_code == 404
