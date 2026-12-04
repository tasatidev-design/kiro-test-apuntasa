"""Composition root: el único lugar, junto con `main.py`, que conoce las clases concretas.

El orden de `BOOTSTRAP_ORDER` es explícito y lo verifica un test (blueprint E2): cada contexto se
registra después de los contextos cuyos puertos consume, según la matriz de relaciones del documento
funcional (2.1.2):

- BC01 Estructura Operativa provee contexto y catálogos a BC02, BC03 y BC04.
- BC02 Gestión Formularios provee el Formulario a BC03 y BC04.
- BC04 Alcance Datos confirma el alcance vigente a BC03.
- BC06 Sincronización Offline delega la aplicación de acciones en BC03.
- BC05 Auditoría Funcional va al final porque recibe los hechos de todos los anteriores.
"""

from collections.abc import Callable
from typing import Any

from apuntasa_api.bootstrap import (
    data_scope,
    form_management,
    functional_audit,
    offline_sync,
    operational_structure,
    result_recording,
    shared,
)
from apuntasa_api.shared.infrastructure.config.settings import Settings
from apuntasa_api.shared.infrastructure.di import new_container

type Registrar = Callable[[Any, Settings], None]

BOOTSTRAP_ORDER: tuple[tuple[str, Registrar], ...] = (
    ("shared", shared.register),
    ("operational_structure", operational_structure.register),
    ("form_management", form_management.register),
    ("data_scope", data_scope.register),
    ("result_recording", result_recording.register),
    ("offline_sync", offline_sync.register),
    ("functional_audit", functional_audit.register),
)


def build_container(settings: Settings) -> Any:
    container = new_container()
    for _name, register in BOOTSTRAP_ORDER:
        register(container, settings)
    return container
