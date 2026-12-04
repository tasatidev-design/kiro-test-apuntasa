from collections.abc import Callable

from apuntasa_api.bootstrap import BOOTSTRAP_ORDER, build_container
from apuntasa_api.shared.infrastructure.config.settings import Settings
from apuntasa_api.shared.infrastructure.di import resolve
from apuntasa_api.shared.infrastructure.observability.readiness import ReadinessRegistry
from tests.architecture.guards import CONTEXTS

ORDER = [name for name, _ in BOOTSTRAP_ORDER]

# Matriz de relaciones del documento funcional (2.1.2), como proveedor del puerto -> consumidores.
# BC06 -> BC03 se invierte: BC06 entrega la acción validada y BC03 la aplica, así que BC06 consume
# el puerto de aplicación que provee BC03.
PROVIDES_TO = {
    "operational_structure": {"form_management", "result_recording", "data_scope"},
    "form_management": {"result_recording", "data_scope"},
    "data_scope": {"result_recording"},
    "result_recording": {"offline_sync"},
}


def test_cada_contexto_se_registra_una_sola_vez_despues_del_shared_kernel() -> None:
    assert ORDER[0] == "shared"
    assert sorted(ORDER[1:]) == sorted(CONTEXTS)


def test_cada_proveedor_se_registra_antes_que_sus_consumidores() -> None:
    for provider, consumers in PROVIDES_TO.items():
        for consumer in consumers:
            assert ORDER.index(provider) < ORDER.index(consumer), f"{provider} -> {consumer}"


def test_la_auditoria_va_al_final_porque_recibe_los_hechos_de_todos() -> None:
    assert ORDER[-1] == "functional_audit"


def test_el_contenedor_resuelve_las_dependencias_compartidas(
    make_settings: Callable[..., Settings],
) -> None:
    settings = make_settings()
    container = build_container(settings)
    assert resolve(container, Settings) is settings
    assert isinstance(resolve(container, ReadinessRegistry), ReadinessRegistry)


def test_cada_aplicacion_tiene_su_propio_contenedor(make_settings: Callable[..., Settings]) -> None:
    first = build_container(make_settings())
    second = build_container(make_settings())
    assert resolve(first, ReadinessRegistry) is not resolve(second, ReadinessRegistry)
