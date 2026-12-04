"""Crea la aplicación FastAPI. No contiene lógica de negocio.

Arranque: `uvicorn --factory apuntasa_api.main:create_app`.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from apuntasa_api import __version__
from apuntasa_api.bootstrap import build_container
from apuntasa_api.shared.infrastructure.config.config_validator import validate_and_fail_fast
from apuntasa_api.shared.infrastructure.config.settings import Settings, get_settings
from apuntasa_api.shared.infrastructure.http import health_router

API_PREFIX = "/api/v1"


def create_app(settings: Settings | None = None) -> FastAPI:
    settings = settings or get_settings()
    validate_and_fail_fast(settings)

    app = FastAPI(
        title="APUNTASA API",
        version=__version__,
        summary="Control operativo de Formularios, Resultados y alcance de datos (NOVA / TASA).",
        docs_url="/docs" if settings.docs_enabled else None,
        redoc_url="/redoc" if settings.docs_enabled else None,
        openapi_url="/openapi.json" if settings.docs_enabled else None,
    )
    app.state.container = build_container(settings)

    if settings.cors_allowed_origins:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=settings.cors_allowed_origins,
            allow_credentials=True,
            allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
            allow_headers=["Authorization", "Content-Type", "X-CSRF-Token", "X-Request-ID"],
        )

    app.include_router(health_router.router)
    return app
