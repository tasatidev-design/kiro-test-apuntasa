import logging

import pytest

from apuntasa_api.shared.infrastructure.observability.readiness import (
    CheckResult,
    ReadinessCheck,
    ReadinessRegistry,
)


class StubCheck(ReadinessCheck):
    def __init__(self, name: str, outcome: bool | Exception) -> None:
        self.name = name
        self._outcome = outcome

    def is_available(self) -> bool:
        if isinstance(self._outcome, Exception):
            raise self._outcome
        return self._outcome


def test_sin_verificaciones_no_hay_resultados() -> None:
    assert ReadinessRegistry().run() == []


def test_informa_cada_verificacion_en_orden() -> None:
    registry = ReadinessRegistry()
    registry.add(StubCheck("base_de_datos", True))
    registry.add(StubCheck("seguridad_nova", False))
    assert registry.run() == [
        CheckResult("base_de_datos", True),
        CheckResult("seguridad_nova", False),
    ]


def test_una_verificacion_que_lanza_cuenta_como_no_disponible_y_se_registra(
    caplog: pytest.LogCaptureFixture,
) -> None:
    registry = ReadinessRegistry()
    registry.add(StubCheck("api_corporativa", RuntimeError("timeout")))
    with caplog.at_level(logging.ERROR):
        assert registry.run() == [CheckResult("api_corporativa", False)]
    assert "api_corporativa" in caplog.text
