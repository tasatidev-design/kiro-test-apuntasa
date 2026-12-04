import os
from collections.abc import Callable

import pytest
from pydantic import ValidationError

from apuntasa_api.shared.infrastructure.config.settings import AppEnv, Settings, get_settings

MakeSettings = Callable[..., Settings]


def test_las_pruebas_no_heredan_el_entorno_del_desarrollador() -> None:
    assert not {"APP_ENV", "LOG_LEVEL", "CORS_ALLOWED_ORIGINS"} & set(os.environ)


def test_por_defecto_es_desarrollo_con_documentacion_y_sin_cors() -> None:
    settings = Settings(_env_file=None)
    assert settings.app_env is AppEnv.DEVELOPMENT
    assert settings.docs_enabled is True
    assert settings.cors_allowed_origins == []
    assert settings.log_level == "INFO"


def test_lee_las_variables_de_entorno(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("APP_ENV", "qa")
    monkeypatch.setenv("CORS_ALLOWED_ORIGINS", "https://a.tasa.com.pe")
    settings = get_settings()
    assert settings.app_env is AppEnv.QA
    assert settings.cors_allowed_origins == ["https://a.tasa.com.pe"]
    assert get_settings() is settings


def test_los_origenes_cors_se_separan_por_coma_y_se_limpian(make_settings: MakeSettings) -> None:
    settings = make_settings(
        CORS_ALLOWED_ORIGINS=" https://a.tasa.com.pe , ,https://b.tasa.com.pe "
    )
    assert settings.cors_allowed_origins == ["https://a.tasa.com.pe", "https://b.tasa.com.pe"]


def test_en_produccion_no_hay_documentacion_interactiva(make_settings: MakeSettings) -> None:
    settings = make_settings(APP_ENV="production")
    assert settings.is_production is True
    assert settings.docs_enabled is False


def test_el_nivel_de_log_se_normaliza(make_settings: MakeSettings) -> None:
    assert make_settings(LOG_LEVEL=" debug ").log_level == "DEBUG"


def test_un_entorno_desconocido_se_rechaza(make_settings: MakeSettings) -> None:
    with pytest.raises(ValidationError):
        make_settings(APP_ENV="staging")


def test_la_configuracion_es_inmutable(make_settings: MakeSettings) -> None:
    settings = make_settings()
    with pytest.raises(ValidationError):
        settings.log_level = "DEBUG"  # type: ignore[misc]
