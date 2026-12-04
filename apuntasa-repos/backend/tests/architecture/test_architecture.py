"""Suite de arquitectura tipo trinquete (blueprint §3.2).

`KNOWN_DEBT` lista, comentada, cada violación aceptada temporalmente. Un test falla ante cualquier
violación nueva y también cuando una excepción de la lista quedó obsoleta, para que la deuda solo
pueda bajar. Hoy la lista está vacía y debe seguir así salvo decisión explícita con ticket.
"""

import importlib
import pkgutil
from pathlib import Path

import pytest

from tests.architecture.guards import CONTEXTS, GUARDS, ROOT_PACKAGE, load_modules, run_guard

SRC = Path(__file__).resolve().parents[2] / "src"
MODULES = load_modules(SRC)

KNOWN_DEBT: dict[str, set[str]] = {name: set() for name in GUARDS}

LAYERS = {
    "domain": {
        "entities",
        "value_objects",
        "services",
        "events",
        "exceptions",
        "repositories",
        "ports",
    },
    "application": {"dtos", "services", "use_cases"},
    "infrastructure": {"http", "persistence", "adapters", "catalogs", "mappers", "read_models"},
}


def test_la_suite_analiza_el_codigo_real() -> None:
    names = {module.name for module in MODULES}
    assert f"{ROOT_PACKAGE}.main" in names
    assert len(MODULES) > 100


@pytest.mark.parametrize("guard", sorted(GUARDS))
def test_no_hay_violaciones_nuevas(guard: str) -> None:
    new = run_guard(guard, MODULES) - KNOWN_DEBT[guard]
    assert not new, "Violaciones nuevas:\n" + "\n".join(sorted(new))


@pytest.mark.parametrize("guard", sorted(GUARDS))
def test_la_deuda_conocida_no_esta_obsoleta(guard: str) -> None:
    obsolete = KNOWN_DEBT[guard] - run_guard(guard, MODULES)
    assert not obsolete, "Deuda pagada; retírala de KNOWN_DEBT:\n" + "\n".join(sorted(obsolete))


@pytest.mark.parametrize("context", CONTEXTS)
def test_cada_contexto_tiene_las_tres_capas_canonicas(context: str) -> None:
    package = importlib.import_module(f"{ROOT_PACKAGE}.{context}")
    layers = {info.name for info in pkgutil.iter_modules(package.__path__) if info.ispkg}
    assert layers == set(LAYERS)
    for layer, expected in LAYERS.items():
        sub = importlib.import_module(f"{ROOT_PACKAGE}.{context}.{layer}")
        present = {info.name for info in pkgutil.iter_modules(sub.__path__) if info.ispkg}
        assert expected <= present, f"{context}.{layer} sin {sorted(expected - present)}"


def test_no_hay_paquetes_horizontales_fuera_de_los_contextos() -> None:
    package = importlib.import_module(ROOT_PACKAGE)
    top = {info.name for info in pkgutil.iter_modules(package.__path__)}
    assert top == {*CONTEXTS, "shared", "bootstrap", "main"}
