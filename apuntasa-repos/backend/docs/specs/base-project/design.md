# Estructura base — diseño

Decisiones en [ADR 0001](../../technical/adr/0001-arquitectura-y-estructura-base.md). Integraciones
externas en [ADR 0002](../../technical/adr/0002-integracion-seguridad-nova-y-api-corporativa.md).

## Arranque

```
uvicorn --factory apuntasa_api.main:create_app
  └─ create_app(settings = get_settings())
       ├─ validate_and_fail_fast(settings)        # aborta si la configuración no es segura
       ├─ FastAPI(docs solo fuera de producción)
       ├─ app.state.container = build_container(settings)
       │     └─ BOOTSTRAP_ORDER: shared → BC01 → BC02 → BC04 → BC03 → BC06 → BC05
       ├─ CORSMiddleware (solo si hay orígenes configurados)
       └─ include_router(health_router)           # /health y /ready
```

`create_app` recibe `Settings` opcional para que cada prueba construya su aplicación aislada, con su
propio contenedor.

## Readiness

`ReadinessRegistry` (en `shared/infrastructure/observability`) guarda las verificaciones que registra
cada bootstrap. `/ready` las ejecuta todas; una verificación que lanza una excepción cuenta como no
disponible y se registra en el log, sin tumbar el endpoint. Hoy no hay ninguna registrada; la base de
datos, Seguridad NOVA y la API corporativa se agregan con el shared kernel y con el ADR 0002.

## Contrato HTTP

Los campos de respuesta van en español (`estado`, `verificaciones`, `nombre`, `disponible`), como exige
la regla de idioma del blueprint (§17.2). `/health` y `/ready` quedan fuera de `/api/v1` y sin
autenticación porque los consume el orquestador.

## Guardas de arquitectura

| Guarda | Regla | Por qué no basta import-linter |
| --- | --- | --- |
| A | `domain` solo importa stdlib, su dominio y `shared.domain` | import-linter prohíbe una lista; esta guarda permite una lista |
| B | `application` solo importa stdlib, su dominio, su aplicación y `shared.domain` | ídem |
| C | Un contexto no importa a otro salvo puertos en `ALLOWED_CROSS_CONTEXT` | deja una excepción explícita y revisable |
| D | Sin `SELECT *` | es contenido de cadenas |
| E | Sin SQL armado con f-strings, `%`, `+` o `.format()` fuera del query builder | ídem |
| F | Sin `DELETE` físico | ídem |
| G | Sin SQL en `infrastructure/http` | ídem |
| H | Producción no importa pruebas, `pytest`, `hypothesis`, `testing*` ni `fake*` | ídem |

Los docstrings no cuentan como SQL. Cada guarda tiene pruebas con código de ejemplo que la viola y que
la cumple, para que no pase en vacío mientras los contextos están vacíos.
