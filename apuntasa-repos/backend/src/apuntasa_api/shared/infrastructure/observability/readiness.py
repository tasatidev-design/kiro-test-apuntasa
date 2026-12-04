"""Verificaciones de disponibilidad para `/ready` (blueprint §18: 503 si falla una dependencia).

Cada dependencia crítica (base de datos, Seguridad NOVA, API corporativa) registra su verificación
en el `ReadinessRegistry` desde su bootstrap.
"""

import logging
from abc import ABC, abstractmethod
from dataclasses import dataclass

logger = logging.getLogger(__name__)


class ReadinessCheck(ABC):
    """Una dependencia crítica cuya caída debe sacar a la réplica del balanceo."""

    name: str

    @abstractmethod
    def is_available(self) -> bool: ...


@dataclass(frozen=True)
class CheckResult:
    name: str
    available: bool


class ReadinessRegistry:
    def __init__(self) -> None:
        self._checks: list[ReadinessCheck] = []

    def add(self, check: ReadinessCheck) -> None:
        self._checks.append(check)

    def run(self) -> list[CheckResult]:
        return [CheckResult(check.name, self._safe_run(check)) for check in self._checks]

    @staticmethod
    def _safe_run(check: ReadinessCheck) -> bool:
        try:
            return check.is_available()
        except Exception:
            # Una verificación que falla cuenta como no disponible; nunca tumba el endpoint.
            logger.exception("La verificación de disponibilidad %s falló", check.name)
            return False
