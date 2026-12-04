"""Validación fail-fast de la configuración al arrancar (blueprint §6.11 y §18)."""

import logging

from apuntasa_api.shared.infrastructure.config.settings import Settings

_LOG_LEVELS = frozenset(logging.getLevelNamesMapping())


class ConfigurationError(RuntimeError):
    """La configuración no permite arrancar el aplicativo de forma segura."""

    def __init__(self, problems: list[str]) -> None:
        self.problems = problems
        super().__init__("Configuración inválida: " + "; ".join(problems))


def validate_and_fail_fast(settings: Settings) -> None:
    problems: list[str] = []
    if settings.log_level not in _LOG_LEVELS:
        problems.append(f"LOG_LEVEL desconocido: {settings.log_level}")
    if settings.is_production and "*" in settings.cors_allowed_origins:
        problems.append("CORS_ALLOWED_ORIGINS no puede contener '*' en producción")
    if problems:
        raise ConfigurationError(problems)
