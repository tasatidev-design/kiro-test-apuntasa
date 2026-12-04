# ADR 0002 — Integración con Seguridad NOVA y con la API corporativa de Negocios y Sedes

- Estado: **Propuesto**. Las preguntas de la sección «Pendiente» deben responderse antes de
  implementar los adaptadores reales.
- Fecha: 2026-12-04

## Contexto

El documento funcional separa tres fuentes externas:

| Necesidad de APUNTASA | Fuente según el documento | Referencia |
| --- | --- | --- |
| Identidad del Usuario (ID opaco estable, `varchar(100)`, sin FK física) | Seguridad NOVA | 3.7.1, 6.3.3, modelo físico §1 |
| Autenticación, Roles, Perfiles y Permisos; acceso a vistas y acciones | Seguridad NOVA | 5.0.1 |
| Capacidades efectivas (`ALCANCES_ADMINISTRAR`, `RESULTADOS_REGISTRAR`, …) evaluadas en servidor | Seguridad NOVA, con la matriz de 5.0.1 precargada como permisos | 5.0.1 |
| Saber si el Usuario tiene el rol Administrador de APUNTASA (acceso integral sin filas de alcance) | Seguridad NOVA | 5.0.1 |
| Buscar Usuarios existentes para Configurar Accesos | Seguridad NOVA | CU-BC04-01 |
| Negocios corporativos (`negocio_origen_id`, nombre de origen) | API corporativa | 5.0.3, RN-043 |
| Sedes (ID estable, código, código SAP, nombre) | API corporativa; **sin tabla local** `ms_sedes` ni `cat_sedes` | 5.0.3, 6.2.1.3 |

Hechos confirmados:

- **Seguridad NOVA no maneja el concepto de Sede.** Su modelo tiene empresas y nodos organizacionales
  (gerencias), no plantas ni sedes. Las Sedes no pueden salir de Seguridad NOVA.
- **Todavía no existe un servicio** al que APUNTASA pueda conectarse para Sedes ni Negocios
  corporativos, ni un contrato publicado.
- `tasa-security-api` emite JWT RS256 y publica sus claves en `/.well-known/jwks.json`. Según su
  blueprint, hoy no emite ni valida `aud`/`iss` (S2), ata el token a la IP del cliente y no tiene
  autorización por endpoint (S1).

## Decisión propuesta

1. **Todo sistema externo va detrás de un puerto**, con dos implementaciones: una **simulada**
   (datos fijos, para desarrollo, pruebas y demo, igual que los adaptadores mock del frontend) y una
   **real** cuando exista el contrato. La elige la configuración; el arranque falla en producción si
   alguna es simulada (`config_validator`).

   | Puerto | Dónde vive | Lo usa |
   | --- | --- | --- |
   | `AccessTokenVerifier` | `shared/infrastructure/security` | todas las rutas: valida el JWT de Seguridad NOVA con su JWKS |
   | `EffectiveAccessPort` (capacidades + rol Administrador de APUNTASA) | `shared/domain/ports` | `require_permission`, BC03, BC04 |
   | `UserDirectoryPort` (buscar y obtener Usuarios) | `data_scope/domain/ports` | Configurar Accesos |
   | `CorporateBusinessDirectory` y `CorporateSiteDirectory` | `operational_structure/domain/ports` | Gestión de Servicios, y las Sedes vigentes para todos los filtros |

2. **Sedes mientras no exista la API corporativa:** el adaptador simulado lee un catálogo versionado
   en un archivo de configuración (no una tabla), con la misma forma que el contrato esperado: ID
   estable, código, código SAP, nombre y estado. Así se cumple 5.0.3 (sin tabla local), el resto del
   backend no cambia cuando llegue la API y `sede_origen_id` queda como `varchar(100)` (P-01).
3. **Capacidades:** los códigos de la matriz de 5.0.1 se centralizan en una sola constante con test de
   contrato contra la matriz, y `require_permission("ALCANCES_ADMINISTRAR")` deniega por defecto.
   Cómo se obtienen de Seguridad NOVA (claims del token o consulta con caché) se decide con las
   respuestas de la sección siguiente.

## Pendiente (preguntas para TI y Seguridad NOVA)

Seguridad NOVA:

1. ¿Qué claim del access token trae el ID opaco estable del Usuario (6.3.3)? ¿`sub`?
2. ¿Seguridad NOVA puede emitir `iss` y un `aud` propio para APUNTASA? Sin `aud`, APUNTASA aceptaría
   tokens emitidos para otros módulos (S2).
3. ¿Las capacidades efectivas del Usuario para APUNTASA viajan en el token o hay que consultarlas a
   un endpoint de «acceso efectivo»? Si es un endpoint: ruta, contrato y vigencia aceptable de la
   caché (un cambio de rol debe reflejarse en minutos, no horas).
4. ¿Con qué código registra Seguridad NOVA los permisos de APUNTASA (`ALCANCES_ADMINISTRAR` tal cual o
   un prefijo de módulo)? ¿Quién hace la precarga de 5.0.1 (módulo, interfaces, roles y el primer
   Administrador)?
5. ¿Qué endpoint permite buscar Usuarios por nombre o usuario, con paginación, para Configurar Accesos?
6. ¿Cómo se autentica APUNTASA API ante Seguridad NOVA para esas consultas servidor a servidor
   (client credentials, managed identity, otro)?
7. El token se ata a la IP del cliente. Si el frontend llega por su BFF, ¿qué IP debe validar
   APUNTASA y en qué cabecera confía?
8. ¿El frontend de APUNTASA inicia sesión contra Seguridad NOVA a través de su propio BFF (como
   `tasa-security-app`) o comparte la sesión de otro aplicativo NOVA?

API corporativa de Negocios y Sedes:

9. ¿Qué sistema es la «API corporativa» (SAP, un maestro de datos, otro)? ¿Quién es su dueño?
10. ¿Qué contrato tiene: identificador estable, código, código SAP, nombre, estado? ¿Entrega la
    relación Negocio ↔ Sede o solo Sedes sueltas?
11. ¿Cómo se informa el retiro de una Sede (estado, baja lógica, desaparece de la respuesta)? Afecta a
    todos los filtros, incluidos Reportes y Gráficos históricos (5.0.3).
12. ¿Cómo se autentica APUNTASA ante esa API y qué disponibilidad tiene? Define si `/ready` debe
    depender de ella y cuánto tiempo se puede operar con la última lista conocida.

## Consecuencias

- El desarrollo de los contextos no espera a las respuestas: trabaja contra los adaptadores
  simulados y los puertos fijan el contrato que APUNTASA necesita.
- Cada respuesta puede cambiar un adaptador, no el dominio. Si la respuesta 3 es «consulta a
  endpoint», se agrega una caché con vigencia configurable y su verificación en `/ready`.
- Este ADR pasa a «Aceptado» cuando las preguntas 1 a 4 y 9 a 10 tengan respuesta.

## Alternativas descartadas

- **Tabla local de Sedes** hasta que exista la API: la prohíbe 5.0.3 y luego obliga a migrar datos e
  identidades.
- **Pedir a Seguridad NOVA que agregue Sedes:** Seguridad administra identidad y permisos, no maestros
  operativos; mezclaría responsabilidades que el documento separa expresamente.
- **Confiar solo en el rol que envía el frontend:** la autorización se verifica en servidor en cada
  operación (5.0.1, 5.0.6).
