"""Composition root de APU-BC06 Sincronización Offline."""

from typing import Any

from apuntasa_api.shared.infrastructure.config.settings import Settings


def register(container: Any, settings: Settings) -> None:
    """Registra repositorios, adaptadores y casos de uso del contexto por su puerto.

    Aún no hay dependencias: se agregan al implementar el contexto (docs/specs/README.md).
    """
