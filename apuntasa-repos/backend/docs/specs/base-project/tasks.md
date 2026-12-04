# Estructura base — tareas

## Hecho

- [x] BP-001, BP-002: paquete `apuntasa_api` con los seis contextos y sus capas canónicas
- [x] BP-003: `.importlinter` con 6 contratos (probado: detecta dominio con frameworks, aplicación
      impura y contextos acoplados)
- [x] BP-004: guardas AST A a H con trinquete y pruebas de detección
- [x] BP-005: `bootstrap.BOOTSTRAP_ORDER` verificado contra la matriz 2.1.2
- [x] BP-006: `Settings`, `.env.example` y `validate_and_fail_fast`
- [x] BP-007: `/health` y `/ready` con 503
- [x] BP-008: documentación interactiva solo fuera de producción; CORS explícito
- [x] BP-009: `docs/technical/openapi.yaml` con test de contrato
- [x] BP-010 a BP-012: Python 3.13, `uv.lock`, ruff, mypy `--strict` (src, tests y scripts),
      pytest con cobertura, bandit, pip-audit, `Makefile` y `.gitlab-ci.yml`
- [x] BP-013: `deploy/Dockerfile` multi-stage no-root
- [x] BP-014: `AGENTS.md`, `README.md`, ADR 0001 y ADR 0002 (propuesto)

## Pendiente

- [ ] Esquema de BD (entrega 2): migración `db/migrations/V001__init.sql` con las 23 tablas del
      modelo físico, seeds idempotentes de catálogos, `TableNames` y test de contrato contra DDL y
      seeds, y el job de integración con SQL Server en el CI.
- [ ] Shared kernel (entrega 3): formato único de error con `correlation_id`, middleware
      `X-Request-ID`, logs JSON con sanitizador, headers de seguridad en un solo middleware,
      paginación (`pagina`, `tamanio_pagina`, total), `require_permission` con test de «ninguna ruta
      sin política», `AccessTokenVerifier` y `EffectiveAccessPort` con adaptador simulado,
      `DatabaseHelper` con `unit_of_work`, query builder y outbox.
- [ ] Al agregar `pyodbc` (entrega 3): sumarlo a los módulos prohibidos de `.importlinter` e instalar
      ODBC Driver 18 en `deploy/Dockerfile`.
- [ ] Responder las preguntas del ADR 0002 con TI y Seguridad NOVA.
- [ ] CI: push de la imagen al registro y disparo del proyecto de despliegue de TASA (registro y
      proyecto por definir); suite E2E y DAST post-despliegue.
- [ ] Verificar `docker build` y el pipeline en GitLab: en este entorno no hay Docker ni `make`;
      aquí se ejecutaron directamente los mismos comandos con `uv`.
