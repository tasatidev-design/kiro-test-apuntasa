"""APUNTASA API: backend del módulo APUNTASA de la plataforma NOVA (TASA)."""

from importlib.metadata import PackageNotFoundError, version

try:
    __version__ = version("apuntasa-api")
except PackageNotFoundError:  # pragma: no cover - solo ocurre sin instalar el paquete
    __version__ = "0.0.0"
