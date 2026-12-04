"""Guardas AST de arquitectura (blueprint §3.2 y §17.1).

Cubren lo que import-linter no ve: SQL armado por interpolación, `SELECT *`, borrado físico, SQL en
controladores y código de prueba en producción. También repiten, con una regla más estricta, la
pureza de `domain` y `application` (solo stdlib y el dominio propio o compartido).

Cada guarda es una función pura `Module -> set[str]` que devuelve claves de violación estables
(`"<módulo>: <detalle>"`). El trinquete de `test_architecture.py` compara esas claves con la lista
de deuda conocida.
"""

import ast
import re
import sys
from collections.abc import Callable, Iterable
from dataclasses import dataclass
from pathlib import Path

ROOT_PACKAGE = "apuntasa_api"
CONTEXTS = (
    "operational_structure",
    "form_management",
    "result_recording",
    "data_scope",
    "functional_audit",
    "offline_sync",
)
FRAMEWORKS = frozenset(
    {"fastapi", "starlette", "pydantic", "pydantic_settings", "kink", "uvicorn", "httpx", "pyodbc"}
)
TEST_ONLY = frozenset({"tests", "pytest", "hypothesis", "_pytest"})

# El único módulo que podrá armar SQL a partir de TableNames y columnas mapeadas (blueprint S7).
SQL_BUILDER_MODULES = frozenset({f"{ROOT_PACKAGE}.shared.infrastructure.persistence.query_builder"})

# Puertos que un contexto puede consumir de otro sin pasar por shared (blueprint §6.9: el consumidor
# define el puerto y el proveedor lo implementa). Formato: (contexto_que_importa, módulo_importado).
# Cada entrada nueva requiere un ADR.
ALLOWED_CROSS_CONTEXT: frozenset[tuple[str, str]] = frozenset()

_SQL_STATEMENT = re.compile(
    r"\b(SELECT\b[\s\S]*\bFROM|INSERT\s+INTO|UPDATE\b[\s\S]*\bSET|DELETE\s+FROM|MERGE\s+INTO)\b",
    re.IGNORECASE,
)
_SELECT_STAR = re.compile(r"\bSELECT\s+(TOP\s*\(?\s*\d+\s*\)?\s+)?(DISTINCT\s+)?\*", re.IGNORECASE)
_DELETE = re.compile(r"\bDELETE\s+FROM\b", re.IGNORECASE)


@dataclass(frozen=True)
class Module:
    name: str
    tree: ast.Module
    is_package: bool = False

    @classmethod
    def parse(cls, name: str, source: str, *, is_package: bool = False) -> "Module":
        return cls(name, ast.parse(source), is_package)

    @property
    def parts(self) -> tuple[str, ...]:
        return tuple(self.name.split("."))

    @property
    def area(self) -> str:
        """Contexto, `shared`, `bootstrap` o `main`."""
        return self.parts[1] if len(self.parts) > 1 else ""

    @property
    def layer(self) -> str | None:
        return self.parts[2] if len(self.parts) > 2 else None


def load_modules(src: Path) -> list[Module]:
    modules = []
    for path in sorted((src / ROOT_PACKAGE).rglob("*.py")):
        relative = path.relative_to(src).with_suffix("")
        parts = list(relative.parts)
        is_package = parts[-1] == "__init__"
        if is_package:
            parts.pop()
        source = path.read_text(encoding="utf-8")
        modules.append(Module.parse(".".join(parts), source, is_package=is_package))
    return modules


# --------------------------------------------------------------------------- utilidades


def _imports(module: Module) -> Iterable[str]:
    for node in ast.walk(module.tree):
        if isinstance(node, ast.Import):
            yield from (alias.name for alias in node.names)
        elif isinstance(node, ast.ImportFrom) and node.module and node.level == 0:
            yield node.module
        elif isinstance(node, ast.ImportFrom) and node.level > 0:
            # Un paquete (`__init__`) resuelve `.` como sí mismo; un módulo, como su paquete.
            keep = len(module.parts) - node.level + (1 if module.is_package else 0)
            base = list(module.parts[:keep])
            yield ".".join([*base, node.module] if node.module else base)


def _top(name: str) -> str:
    return name.split(".")[0]


def _strings(module: Module) -> Iterable[tuple[ast.AST, str]]:
    for node in ast.walk(module.tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            yield node, node.value


def _is_docstring_owner(node: ast.AST) -> bool:
    return isinstance(node, ast.Module | ast.ClassDef | ast.FunctionDef | ast.AsyncFunctionDef)


def _docstrings(module: Module) -> set[int]:
    ids: set[int] = set()
    for node in ast.walk(module.tree):
        if _is_docstring_owner(node):
            body = getattr(node, "body", [])
            if body and isinstance(body[0], ast.Expr) and isinstance(body[0].value, ast.Constant):
                ids.add(id(body[0].value))
    return ids


def _code_strings(module: Module) -> Iterable[str]:
    docs = _docstrings(module)
    for node, text in _strings(module):
        if id(node) not in docs:
            yield text


# --------------------------------------------------------------------------- guardas


def _allowed_pure_import(module: Module, imported: str, *, allow_application: bool) -> bool:
    if _top(imported) in sys.stdlib_module_names:
        return True
    shared_domain = f"{ROOT_PACKAGE}.shared.domain"
    own_domain = f"{ROOT_PACKAGE}.{module.area}.domain"
    own_application = f"{ROOT_PACKAGE}.{module.area}.application"
    allowed = [shared_domain, own_domain]
    if allow_application:
        allowed.append(own_application)
    return any(imported == prefix or imported.startswith(prefix + ".") for prefix in allowed)


def domain_is_pure(module: Module) -> set[str]:
    """A. `domain` solo importa stdlib, su propio dominio y `shared.domain`."""
    if module.layer != "domain":
        return set()
    return {
        f"{module.name}: importa {imported}"
        for imported in _imports(module)
        if not _allowed_pure_import(module, imported, allow_application=False)
    }


def application_is_pure(module: Module) -> set[str]:
    """B. `application` solo importa stdlib, su dominio, su aplicación y `shared.domain`."""
    if module.layer != "application":
        return set()
    return {
        f"{module.name}: importa {imported}"
        for imported in _imports(module)
        if not _allowed_pure_import(module, imported, allow_application=True)
    }


def contexts_are_isolated(module: Module) -> set[str]:
    """C. Un contexto no importa a otro; `shared` no importa a ningún contexto."""
    if module.area not in (*CONTEXTS, "shared"):
        return set()
    violations = set()
    for imported in _imports(module):
        parts = imported.split(".")
        if parts[0] != ROOT_PACKAGE or len(parts) < 2:
            continue
        target = parts[1]
        if target in CONTEXTS and target != module.area:
            if (module.area, imported) not in ALLOWED_CROSS_CONTEXT:
                violations.add(f"{module.name}: importa {imported}")
        elif module.area == "shared" and target in ("bootstrap", "main"):
            violations.add(f"{module.name}: importa {imported}")
    return violations


def no_select_star(module: Module) -> set[str]:
    """D. Prohibido `SELECT *`: columnas siempre explícitas."""
    return {
        f"{module.name}: SELECT * en «{_preview(text)}»"
        for text in _code_strings(module)
        if _SELECT_STAR.search(text)
    }


def sql_is_parametrized(module: Module) -> set[str]:
    """E. El SQL no se arma con f-strings, `%` ni `.format()` fuera del query builder."""
    if module.name in SQL_BUILDER_MODULES:
        return set()
    violations = set()
    for node in ast.walk(module.tree):
        if isinstance(node, ast.JoinedStr):
            literal = "".join(
                part.value
                for part in node.values
                if isinstance(part, ast.Constant) and isinstance(part.value, str)
            )
            if _SQL_STATEMENT.search(literal):
                violations.add(f"{module.name}: f-string con SQL «{_preview(literal)}»")
        elif (
            isinstance(node, ast.BinOp)
            and isinstance(node.op, ast.Mod | ast.Add)
            and _sql_constant(node.left)
        ):
            violations.add(f"{module.name}: SQL concatenado «{_preview(_sql_constant(node.left))}»")
        elif (
            isinstance(node, ast.Call)
            and isinstance(node.func, ast.Attribute)
            and node.func.attr == "format"
            and _sql_constant(node.func.value)
        ):
            violations.add(
                f"{module.name}: SQL con .format() «{_preview(_sql_constant(node.func.value))}»"
            )
    return violations


def no_physical_delete(module: Module) -> set[str]:
    """F. Sin `DELETE` físico: las vigencias se cierran y los registros se inactivan."""
    return {
        f"{module.name}: DELETE físico en «{_preview(text)}»"
        for text in _code_strings(module)
        if _DELETE.search(text)
    }


def http_has_no_sql(module: Module) -> set[str]:
    """G. Los controladores (`infrastructure/http`) no contienen SQL."""
    if len(module.parts) < 4 or module.parts[2:4] != ("infrastructure", "http"):
        return set()
    return {
        f"{module.name}: SQL en un controlador «{_preview(text)}»"
        for text in _code_strings(module)
        if _SQL_STATEMENT.search(text)
    }


def no_test_code_in_production(module: Module) -> set[str]:
    """H. El código de producción no importa pruebas ni librerías de prueba."""
    return {
        f"{module.name}: importa {imported}"
        for imported in _imports(module)
        if _top(imported) in TEST_ONLY
        or any(part.startswith(("testing", "fake")) for part in imported.split(".")[1:])
    }


GUARDS: dict[str, Callable[[Module], set[str]]] = {
    "A_domain_is_pure": domain_is_pure,
    "B_application_is_pure": application_is_pure,
    "C_contexts_are_isolated": contexts_are_isolated,
    "D_no_select_star": no_select_star,
    "E_sql_is_parametrized": sql_is_parametrized,
    "F_no_physical_delete": no_physical_delete,
    "G_http_has_no_sql": http_has_no_sql,
    "H_no_test_code_in_production": no_test_code_in_production,
}


def run_guard(name: str, modules: Iterable[Module]) -> set[str]:
    guard = GUARDS[name]
    return set().union(*(guard(module) for module in modules))


def _sql_constant(node: ast.AST) -> str:
    if (
        isinstance(node, ast.Constant)
        and isinstance(node.value, str)
        and _SQL_STATEMENT.search(node.value)
    ):
        return node.value
    return ""


def _preview(text: str) -> str:
    compact = " ".join(text.split())
    return compact if len(compact) <= 60 else compact[:57] + "..."
