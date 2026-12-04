"""Composition root del shared kernel."""

from typing import Any

from apuntasa_api.shared.infrastructure.config.settings import Settings
from apuntasa_api.shared.infrastructure.observability.readiness import ReadinessRegistry


def register(container: Any, settings: Settings) -> None:
    container[Settings] = settings
    container[ReadinessRegistry] = ReadinessRegistry()
