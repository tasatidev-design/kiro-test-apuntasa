"""Liveness (`/health`) y readiness (`/ready`).

Fuera de `/api/v1` y sin autenticación: los consume el orquestador. `/ready` responde 503 cuando una
dependencia crítica no está disponible (blueprint S8).
"""

from typing import Annotated

from fastapi import APIRouter, Depends, Request, Response, status
from pydantic import BaseModel

from apuntasa_api.shared.infrastructure.di import container_of, resolve
from apuntasa_api.shared.infrastructure.observability.readiness import ReadinessRegistry

router = APIRouter(tags=["health"])


class HealthResponse(BaseModel):
    estado: str


class CheckResponse(BaseModel):
    nombre: str
    disponible: bool


class ReadinessResponse(BaseModel):
    estado: str
    verificaciones: list[CheckResponse]


def get_readiness_registry(request: Request) -> ReadinessRegistry:
    return resolve(container_of(request), ReadinessRegistry)


@router.get("/health", summary="El proceso está vivo")
def health() -> HealthResponse:
    return HealthResponse(estado="ok")


@router.get(
    "/ready",
    summary="La réplica puede recibir tráfico",
    responses={status.HTTP_503_SERVICE_UNAVAILABLE: {"model": ReadinessResponse}},
)
def ready(
    response: Response,
    registry: Annotated[ReadinessRegistry, Depends(get_readiness_registry)],
) -> ReadinessResponse:
    results = registry.run()
    available = all(result.available for result in results)
    if not available:
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
    return ReadinessResponse(
        estado="listo" if available else "no_disponible",
        verificaciones=[CheckResponse(nombre=r.name, disponible=r.available) for r in results],
    )
