from collections.abc import Callable

import pytest

from apuntasa_api.shared.infrastructure.config.config_validator import (
    ConfigurationError,
    validate_and_fail_fast,
)
from apuntasa_api.shared.infrastructure.config.settings import Settings

MakeSettings = Callable[..., Settings]


def test_una_configuracion_valida_no_lanza(make_settings: MakeSettings) -> None:
    validate_and_fail_fast(
        make_settings(APP_ENV="production", CORS_ALLOWED_ORIGINS="https://apuntasa.tasa.com.pe")
    )


def test_cors_comodin_se_permite_fuera_de_produccion(make_settings: MakeSettings) -> None:
    validate_and_fail_fast(make_settings(APP_ENV="development", CORS_ALLOWED_ORIGINS="*"))


def test_cors_comodin_en_produccion_aborta_el_arranque(make_settings: MakeSettings) -> None:
    with pytest.raises(ConfigurationError, match="no puede contener '\\*' en producción"):
        validate_and_fail_fast(make_settings(APP_ENV="production", CORS_ALLOWED_ORIGINS="*"))


def test_reporta_todos_los_problemas_juntos(make_settings: MakeSettings) -> None:
    settings = make_settings(APP_ENV="production", CORS_ALLOWED_ORIGINS="*", LOG_LEVEL="ruidoso")
    with pytest.raises(ConfigurationError) as error:
        validate_and_fail_fast(settings)
    assert error.value.problems == [
        "LOG_LEVEL desconocido: RUIDOSO",
        "CORS_ALLOWED_ORIGINS no puede contener '*' en producción",
    ]
