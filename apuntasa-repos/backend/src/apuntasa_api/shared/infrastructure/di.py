"""Acceso tipado al contenedor de dependencias.

Cada aplicación crea su propio `kink.Container` (no el `di` global) y lo guarda en
`app.state.container`. Así cada prueba arranca aislada y los controladores reciben sus
dependencias con `Depends(...)` tipado, sin usar el contenedor como service locator (blueprint E2).
"""

from typing import Any, cast

from fastapi import Request
from kink import Container


def new_container() -> Any:
    return Container()


def resolve[T](container: Any, kind: type[T]) -> T:
    return cast(T, container[kind])


def container_of(request: Request) -> Any:
    return request.app.state.container
