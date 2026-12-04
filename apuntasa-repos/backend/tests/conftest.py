"""Fixtures globales. El tipo de prueba lo define la carpeta (blueprint §16 y §20.1)."""

from collections.abc import Callable, Iterator
from typing import Any

import pytest

from apuntasa_api.shared.infrastructure.config.settings import Settings, get_settings

LEVELS = ("unit", "integration", "contract", "architecture", "security", "e2e")


def pytest_collection_modifyitems(items: list[pytest.Item]) -> None:
    for item in items:
        path = item.path.as_posix()
        for level in LEVELS:
            if f"/tests/{level}/" in path:
                item.add_marker(getattr(pytest.mark, level))


SETTINGS_VARIABLES = tuple(
    field.alias for field in Settings.model_fields.values() if field.alias is not None
)


@pytest.fixture(autouse=True)
def _isolated_settings(monkeypatch: pytest.MonkeyPatch) -> Iterator[None]:
    """Ninguna prueba hereda las variables del CI o del desarrollador, ni la caché de Settings."""
    for name in SETTINGS_VARIABLES:
        monkeypatch.delenv(name, raising=False)
    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


@pytest.fixture
def make_settings() -> Callable[..., Settings]:
    """Settings con los valores dados, sin leer `.env`."""

    def build(**values: Any) -> Settings:
        return Settings(_env_file=None, **{"APP_ENV": "test", **values})

    return build
