"""Las guardas detectan lo que deben.

Con el código casi vacío, una guarda rota pasaría sin que nadie lo note. Estas pruebas le dan código
de ejemplo con y sin la violación.
"""

import pytest

from tests.architecture.guards import (
    Module,
    application_is_pure,
    contexts_are_isolated,
    domain_is_pure,
    http_has_no_sql,
    no_physical_delete,
    no_select_star,
    no_test_code_in_production,
    sql_is_parametrized,
)

DOMAIN = "apuntasa_api.data_scope.domain.entities.assignment"
APPLICATION = "apuntasa_api.data_scope.application.use_cases.save_scope_use_case"
REPOSITORY = "apuntasa_api.data_scope.infrastructure.persistence.sql_assignment_repository"
CONTROLLER = "apuntasa_api.data_scope.infrastructure.http.scope_router"


def module(name: str, source: str, *, is_package: bool = False) -> Module:
    return Module.parse(name, source, is_package=is_package)


class TestDominioPuro:
    def test_acepta_stdlib_su_dominio_y_el_dominio_compartido(self) -> None:
        source = (
            "import datetime\nfrom dataclasses import dataclass\n"
            "from apuntasa_api.shared.domain.entities import aggregate_root\n"
            "from apuntasa_api.data_scope.domain.value_objects import period\n"
        )
        assert domain_is_pure(module(DOMAIN, source)) == set()

    @pytest.mark.parametrize(
        "imported",
        [
            "pydantic",
            "fastapi",
            "apuntasa_api.data_scope.application.dtos",
            "apuntasa_api.data_scope.infrastructure.persistence",
            "apuntasa_api.shared.infrastructure.config.settings",
        ],
    )
    def test_rechaza_frameworks_y_capas_superiores(self, imported: str) -> None:
        assert domain_is_pure(module(DOMAIN, f"import {imported}\n")) == {
            f"{DOMAIN}: importa {imported}"
        }

    def test_resuelve_imports_relativos(self) -> None:
        found = domain_is_pure(module(DOMAIN, "from ...application import dtos\n"))
        assert found == {f"{DOMAIN}: importa apuntasa_api.data_scope.application"}

    def test_un_paquete_resuelve_el_punto_como_si_mismo(self) -> None:
        package = "apuntasa_api.data_scope.domain"
        found = domain_is_pure(
            module(package, "from ..infrastructure import http\n", is_package=True)
        )
        assert found == {f"{package}: importa apuntasa_api.data_scope.infrastructure"}


class TestAplicacionPura:
    def test_acepta_su_dominio_y_su_aplicacion(self) -> None:
        source = (
            "from apuntasa_api.data_scope.domain.repositories import x\n"
            "from apuntasa_api.data_scope.application.dtos import y\n"
        )
        assert application_is_pure(module(APPLICATION, source)) == set()

    def test_rechaza_infraestructura_y_frameworks(self) -> None:
        source = "import kink\nfrom apuntasa_api.data_scope.infrastructure.http import router\n"
        assert application_is_pure(module(APPLICATION, source)) == {
            f"{APPLICATION}: importa kink",
            f"{APPLICATION}: importa apuntasa_api.data_scope.infrastructure.http",
        }


class TestContextosAislados:
    def test_rechaza_importar_otro_contexto(self) -> None:
        source = "from apuntasa_api.form_management.domain.entities import form\n"
        assert contexts_are_isolated(module(REPOSITORY, source)) == {
            f"{REPOSITORY}: importa apuntasa_api.form_management.domain.entities"
        }

    def test_shared_no_importa_contextos_ni_el_composition_root(self) -> None:
        name = "apuntasa_api.shared.infrastructure.http.errors"
        source = (
            "import apuntasa_api.data_scope\nfrom apuntasa_api.bootstrap import build_container\n"
        )
        assert contexts_are_isolated(module(name, source)) == {
            f"{name}: importa apuntasa_api.data_scope",
            f"{name}: importa apuntasa_api.bootstrap",
        }

    def test_el_composition_root_si_conoce_a_todos(self) -> None:
        source = "from apuntasa_api.data_scope.infrastructure import persistence\n"
        assert contexts_are_isolated(module("apuntasa_api.bootstrap.data_scope", source)) == set()


class TestSql:
    def test_select_star(self) -> None:
        found = no_select_star(module(REPOSITORY, 'SQL = "SELECT TOP 10 * FROM t"\n'))
        assert len(found) == 1
        assert no_select_star(module(REPOSITORY, 'SQL = "SELECT id, nombre FROM t"\n')) == set()

    @pytest.mark.parametrize(
        "source",
        [
            'q = f"SELECT id FROM t WHERE id = {x}"\n',
            'q = "UPDATE t SET a = %s" % x\n',
            'q = "INSERT INTO t (a) VALUES (" + x + ")"\n',
            'q = "DELETE FROM t WHERE id = {}".format(x)\n',
        ],
    )
    def test_detecta_sql_interpolado(self, source: str) -> None:
        assert len(sql_is_parametrized(module(REPOSITORY, source))) == 1

    def test_acepta_sql_parametrizado_y_fstrings_sin_sql(self) -> None:
        source = 'q = "SELECT id FROM t WHERE id = ?"\nmsg = f"Usuario {x} seleccionado"\n'
        assert sql_is_parametrized(module(REPOSITORY, source)) == set()

    def test_el_query_builder_puede_interpolar_identificadores(self) -> None:
        name = "apuntasa_api.shared.infrastructure.persistence.query_builder"
        source = 'q = f"SELECT {cols} FROM {table} WHERE id = ?"\n'
        assert sql_is_parametrized(module(name, source)) == set()

    def test_delete_fisico(self) -> None:
        assert (
            len(no_physical_delete(module(REPOSITORY, 'q = "DELETE FROM t WHERE id = ?"\n'))) == 1
        )

    def test_los_docstrings_no_cuentan_como_sql(self) -> None:
        source = '"""Nunca se hace DELETE FROM ni SELECT * FROM en este módulo."""\n'
        assert no_physical_delete(module(REPOSITORY, source)) == set()
        assert no_select_star(module(REPOSITORY, source)) == set()

    def test_controlador_sin_sql(self) -> None:
        assert len(http_has_no_sql(module(CONTROLLER, 'q = "SELECT id FROM t"\n'))) == 1
        assert http_has_no_sql(module(REPOSITORY, 'q = "SELECT id FROM t"\n')) == set()


def test_codigo_de_prueba_fuera_de_produccion() -> None:
    source = "import pytest\nfrom apuntasa_api.data_scope.testing_fakes import FakeRepo\n"
    assert no_test_code_in_production(module(REPOSITORY, source)) == {
        f"{REPOSITORY}: importa pytest",
        f"{REPOSITORY}: importa apuntasa_api.data_scope.testing_fakes",
    }
