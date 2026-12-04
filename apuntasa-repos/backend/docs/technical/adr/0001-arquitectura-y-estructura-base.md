# ADR 0001 — Arquitectura y estructura base

- Estado: Aceptado
- Fecha: 2026-12-04

## Contexto

APUNTASA necesita un backend que siga el estándar NOVA para APIs Python
(`BLUEPRINT_ARQUITECTURA_BACKEND_PYTHON.md`, Parte III) y que sea reconocible para quien ya conoce
`tasa-security-api`. El documento funcional define seis bounded contexts (2.1.1) y una matriz de
relaciones entre ellos (2.1.2). El motor de base de datos es SQL Server, como en Seguridad NOVA.

## Decisión

1. **Python 3.13** fijado en `.python-version`, `requires-python`, ruff, mypy, imagen de CI e imagen
   Docker (blueprint T8). Gestor de entorno y lock: **uv** (`uv.lock`).
2. **Un paquete instalable** `apuntasa_api` en `src/`, con `main.py` (crea la app), `bootstrap/`
   (composition root), `shared/` (shared kernel) y un paquete por contexto con los nombres en inglés:
   `operational_structure` (BC01), `form_management` (BC02), `result_recording` (BC03), `data_scope`
   (BC04), `functional_audit` (BC05) y `offline_sync` (BC06). Resumen, Reportes y Gráficos son
   lecturas de BC03 (`read_models`), no contextos propios (2.1.2).
3. **Capas** `domain/{entities,value_objects,services,events,exceptions,repositories,ports}`,
   `application/{dtos,services,use_cases}` e
   `infrastructure/{http,persistence,adapters,catalogs,mappers,read_models}` en cada contexto.
4. **Orden de arranque explícito** en `bootstrap.BOOTSTRAP_ORDER`, verificado por un test contra la
   matriz 2.1.2: BC01 → BC02 → BC04 → BC03 → BC06, con BC05 al final.
5. **Contenedor por aplicación.** `create_app()` crea su propio `kink.Container` y lo guarda en
   `app.state.container`; los routers reciben dependencias con `Depends(...)` tipado. Se conserva
   `kink` como en el proyecto de referencia, pero sin el `di` global, para que cada prueba arranque
   aislada y no haya service locator en los controladores (blueprint E2).
6. **Pruebas por carpeta** `tests/{unit,integration,contract,architecture,security,e2e}`; el marcador
   lo asigna `tests/conftest.py` según la ruta. Las pruebas de integración contra SQL Server real
   corren en el CI (en este entorno de desarrollo no hay contenedores).
7. **Arquitectura verificada en dos niveles:** import-linter (`.importlinter`: capas, dominio y
   aplicación sin frameworks, contextos independientes, shared sin contextos) y la suite AST tipo
   trinquete `tests/architecture` (SQL parametrizado, sin `SELECT *`, sin `DELETE` físico, sin SQL en
   controladores, sin código de prueba en producción). Las guardas tienen sus propias pruebas con
   código de ejemplo para no pasar en vacío.
8. **Contrato publicado** en `docs/technical/openapi.yaml`; un test de contrato falla si difiere del
   generado. `/docs`, `/redoc` y `/openapi.json` solo existen fuera de producción.

## Consecuencias

- Agregar un contexto o una capa nueva exige actualizar `.importlinter`, `BOOTSTRAP_ORDER` y las
  pruebas de estructura; un paquete horizontal nuevo bajo `apuntasa_api` hace fallar la suite.
- Toda dependencia entre contextos que no pase por `shared/domain/ports` necesita un ADR y una entrada
  en `ALLOWED_CROSS_CONTEXT` (`tests/architecture/guards.py`).
- `kink` no publica tipos; su uso queda encapsulado en `shared/infrastructure/di.py`.

## Alternativas descartadas

- **Tests colocados junto al código** (proyecto de referencia): mezclan pruebas en la imagen y hacen
  que el tipo de prueba dependa de marcadores que nadie pone (blueprint T1, T7).
- **`di` global de kink:** comparte estado entre pruebas y lleva a usar el contenedor como service
  locator dentro de los controladores (E2).
- **Python 3.14** (CI y Docker del proyecto de referencia): la Parte III fija 3.13 en su pipeline de
  referencia; se elige una sola versión y esa.
