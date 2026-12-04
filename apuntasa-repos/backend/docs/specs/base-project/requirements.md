# Estructura base — requisitos

Fuente: `BLUEPRINT_ARQUITECTURA_BACKEND_PYTHON.md` Parte III (§16 a §21) y el mapa de contextos del
documento funcional (2.1.1 y 2.1.2).

| ID | Requisito | Origen | Verificación |
| --- | --- | --- | --- |
| BP-001 | Un paquete instalable `apuntasa_api` con `main.py`, `bootstrap/`, `shared/` y un paquete por cada uno de los seis bounded contexts; ningún paquete horizontal adicional. | §16, §17.1.1 | `tests/architecture/test_architecture.py` |
| BP-002 | Cada contexto tiene `domain`, `application` e `infrastructure` con las subcarpetas canónicas. | §16 | `test_cada_contexto_tiene_las_tres_capas_canonicas` |
| BP-003 | Regla de dependencias: dominio y aplicación sin frameworks; capas en orden; contextos independientes; shared no conoce a los contextos. Verificada de forma bloqueante. | §3.2, §17.1.2 | `lint-imports` (6 contratos) y guardas A, B y C |
| BP-004 | SQL parametrizado, sin `SELECT *`, sin `DELETE` físico, sin SQL en controladores, sin código de prueba en producción; suite tipo trinquete con lista de deuda que solo baja. | §3.2, §17.2, S7 | guardas D a H y `test_guards_detect.py` |
| BP-005 | Composition root con orden explícito y verificado contra la matriz de relaciones 2.1.2. | E2, 2.1.2 | `tests/unit/bootstrap/test_bootstrap.py` |
| BP-006 | Configuración única con pydantic-settings, documentada en `.env.example`, validada al arrancar (fail-fast). | §6.11, §18 | `test_settings.py`, `test_config_validator.py` |
| BP-007 | `/health` (liveness) y `/ready` (readiness) con **503** si una dependencia crítica falla. | §18, S8 | `tests/integration/test_health.py` |
| BP-008 | `/docs`, `/redoc` y `/openapi.json` solo fuera de producción; CORS con orígenes explícitos y sin `*` en producción. | §18 | `tests/security/test_exposure.py` |
| BP-009 | OpenAPI publicado y versionado en `docs/technical/openapi.yaml`, con test que falla si difiere del generado. Rutas de negocio bajo `/api/v1`. | §17.3 | `tests/contract/test_openapi_contract.py` |
| BP-010 | Una sola versión de Python (3.13) en todo el ciclo; dependencias de producción y de desarrollo separadas y fijadas con lock. | T8, S10 | `.python-version`, `pyproject.toml`, `uv.lock` |
| BP-011 | Calidad: ruff, ruff format, mypy `--strict`, import-linter, pytest con cobertura ≥ 85 %, bandit y pip-audit; los mismos comandos en `Makefile` y CI, sin `|| true`. | §9, §20, T2, T3 | `make check`, `.gitlab-ci.yml` |
| BP-012 | Pruebas organizadas por carpeta con marcador automático. | §16, §20.1 | `tests/conftest.py` |
| BP-013 | Imagen slim multi-stage, usuario no-root, sin pruebas ni documentación. | §18 | `deploy/Dockerfile`, `deploy/Dockerfile.dockerignore` |
| BP-014 | Instrucciones para agentes y README verificados; ADR para las decisiones no obvias. | §11, §17.1.8 | `AGENTS.md`, `README.md`, `docs/technical/adr/` |
