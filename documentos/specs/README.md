# NOVA APUNTASA — Especificación funcional fragmentada (V4.2.0)

Fuente vigente: `documentos/update/Documento Funcional Estructura - Modulo APUNTASA - V4.2.0 - Calidad documental NOVA V1.2 - 20 noviembre.pdf` (341 págs.) y el MER `NOVA_APUNTASA_MER_V1.34.drawio`.
La versión anterior (V4.1.4) quedó archivada en `documentos/_archivo/specs-v4.1.4/`.
Este directorio contiene el mismo contenido **dividido por Bounded Context (BC) y por tipo de artefacto**, para que un desarrollador o un agente de IA cargue solo lo necesario para cada tarea.

> El PDF sigue siendo la fuente oficial. Cada archivo indica en su front-matter `paginas_pdf` (rango aproximado) y el cuerpo conserva marcadores `<!-- pdf p.N -->` para volver al original.
> En V4.2.0 el ER se entrega en draw.io: [modelo-de-datos/NOVA_APUNTASA_MER_V1.34.drawio](modelo-de-datos/NOVA_APUNTASA_MER_V1.34.drawio) y su transcripción [03-mer-drawio-v1.34.md](modelo-de-datos/03-mer-drawio-v1.34.md). Los mockups del cap. 9 están en [assets/](assets/) (`pNNN.png` = página del PDF).
> **Regla de proyecto: el Documento Funcional define los campos.** El modelo físico normativo está en [modelo-de-datos/00-modelo-fisico-vigente.md](modelo-de-datos/00-modelo-fisico-vigente.md) (23 tablas, 273 atributos, 35 FK, con las correcciones C-01..C-04 y los pendientes P-01..P-03). El MER del draw.io es **solo informativo** y puede estar desactualizado.

## 1. Qué es APUNTASA (resumen en 5 líneas)

- Módulo de NOVA (TASA, Gerencia de Procesos Industriales) para **captura manual (data entry) de parámetros operativos** en formularios configurables. Inspección única por Formulario/Sede + Fecha/Hora **al minuto** (America/Lima); registro y corrección **solo del día actual** (RN-041).
- Jerarquía: **Negocio (`cat_negocios`) → Categoría de Proceso → Proceso → Equipo**, inmutable desde el primer guardado (RN-047). Las **Sedes** vienen de la API corporativa (sin tabla local) y se asocian al Negocio en `config_negocios_sedes` (`sede_origen_id`).
- Un **Formulario** se asocia a un Equipo + Negocio/Sede + **Tipo de Formulario** (CTP, CTQ, PRUEBAS, REG_PROD); solo uno ACTIVO por esa combinación. Rango de Valor obligatorio y **bloqueante**; Especificación opcional que **advierte**; las Respuestas guardan sus límites aplicados (RN-042).
- Los resultados se guardan como **Inspección** (por Fecha/Hora operacional) + **Respuestas**; soporta captura **offline** con sincronización idempotente.
- Identidad y permisos los da **Seguridad NOVA** (roles Administrador/Editor/Visualizador y capacidades de 5.0.1); APUNTASA define el **alcance de datos** (Negocio/Sede/Tipo por usuario). El Administrador tiene acceso integral.

## 2. Estructura de carpetas

```
specs/
├── README.md                         ← este índice
├── 00-general/                       Cap. 1  Contexto, objetivos, alcance, stakeholders
├── 01-dominio/                       Cap. 2, 3.7, 5.0.x  Mapa de contextos, glosario y condiciones transversales
│                                     (06 roles/capacidades · 07 fecha-hora · 08 maestros · 09 config. numérica
│                                      · 10 sincronización · 11 alcances/auditoría/MSG · 12 integridad)
├── bounded-contexts/                 Cap. 3, 5, 6, 8.2  ← núcleo para desarrollar
│   └── apu-bcNN-<nombre>/
│       ├── 01-dominio-y-entidades.md     límites, entidades, reglas, eventos
│       ├── 02-casos-de-uso-intro.md
│       ├── casos-de-uso/cu-*.md          un archivo por caso de uso (flujos, FA/FE, criterios de aceptación)
│       ├── 03-modelo-de-datos.md         ER + diccionario de datos (columnas, tipos, PK/FK/UQ)
│       └── 04-requisitos-no-funcionales.md
├── interacciones-entre-dominios/     Cap. 4  CU-CD-03..07 (casos de uso que coordinan varios BC)
├── modelo-de-datos/                  00 MODELO FÍSICO VIGENTE (normativo) · cap. 6 · 6.3 relaciones · MER draw.io (informativo)
├── reglas-de-negocio/                Cap. 7  Matriz de reglas, validaciones, coherencia, trazabilidad
├── requisitos-no-funcionales/        Cap. 8  RNF-001..012, críticos (8.3), operación y aceptación (8.4: offline, XLSX, 200 operarios)
├── ui/                               Cap. 9  Mockups y wireframes (imágenes + trazabilidad visual)
├── observaciones/                    Informe V4.1.4 y seguimiento V4.2.0 para el equipo funcional
└── assets/                           Mockups extraídos del PDF (cap. 9)
```

## 3. Bounded Contexts

| BC | Carpeta | Responsabilidad |
|---|---|---|
| APU-BC01 | [Estructura Operativa](bounded-contexts/apu-bc01-estructura-operativa/) | `cat_negocios`, relación Negocio–Sede (Sedes por API), Categorías, Procesos, Equipos, catálogos (`cat_estados`, `cat_tipos_formulario`, `cat_tipos_pregunta`, `cat_unidades_medida`) |
| APU-BC02 | [Gestión Formularios](bounded-contexts/apu-bc02-gestion-formularios/) | Formularios, Preguntas, opciones, aplicación por Sede |
| APU-BC03 | [Registro Resultados](bounded-contexts/apu-bc03-registro-resultados/) | Inspecciones, Respuestas, resumen del día, reportes/exportación, gráficos de control |
| APU-BC04 | [Alcance Datos](bounded-contexts/apu-bc04-alcance-datos/) | Alcance por Usuario + Negocio/Sede + Tipo (`config_usuarios_alcances`) |
| APU-BC05 | [Auditoría Funcional](bounded-contexts/apu-bc05-auditoria-funcional/) | Evidencia de cambios en maestros/relaciones |
| APU-BC06 | [Sincronización Offline](bounded-contexts/apu-bc06-sincronizacion-offline/) | Acciones offline (accion_id, secuencia por dispositivo, version_base), idempotencia, revisión/descarte |
| (externo) | Seguridad NOVA | Identidad, roles, permisos. **No** se implementa aquí |

## 4. Casos de uso (índice)

Convención de IDs: `CU-BCnn-xx` = caso de uso interno de un BC (cap. 5); `CU-CD-xx` = caso de uso coordinado entre dominios (cap. 4).

| ID | Caso de uso | BC | Págs. PDF |
|---|---|---|---|
| CU-BC01-01 | [Gestionar Negocios](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-01-gestionar-negocios.md) | BC01 | 109-116 |
| CU-BC01-04 | [Gestionar Categorías de Proceso](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-04-gestionar-categorias-proceso.md) | BC01 | 116-124 |
| CU-BC01-05 | [Gestionar Procesos](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-05-gestionar-procesos.md) | BC01 | 124-131 |
| CU-BC01-06 | [Gestionar Equipos](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-06-gestionar-equipos.md) | BC01 | 131-139 |
| CU-BC01-08 | [Consultar Catálogo Consolidado](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-08-consultar-catalogo-consolidado.md) | BC01 | 139-143 |
| CU-BC02-01 | [Gestionar Formularios](bounded-contexts/apu-bc02-gestion-formularios/casos-de-uso/cu-bc02-01-gestionar-formularios.md) | BC02 | 143-159 |
| CU-BC03-01 | [Gestionar Registro de Resultados](bounded-contexts/apu-bc03-registro-resultados/casos-de-uso/cu-bc03-01-gestionar-registro-resultados.md) | BC03 | 159-169 |
| CU-BC03-02 | [Consultar Resumen del Día](bounded-contexts/apu-bc03-registro-resultados/casos-de-uso/cu-bc03-02-consultar-resumen-dia.md) | BC03 | 169-174 |
| CU-BC03-03 | [Consultar y exportar Resultados](bounded-contexts/apu-bc03-registro-resultados/casos-de-uso/cu-bc03-03-consultar-exportar-resultados.md) | BC03 | 174-180 |
| CU-BC03-04 | [Explorar Gráficos de Control y su detalle](bounded-contexts/apu-bc03-registro-resultados/casos-de-uso/cu-bc03-04-explorar-graficos-control.md) | BC03 | 180-185 |
| CU-BC04-01 | [Gestionar Alcance de Datos](bounded-contexts/apu-bc04-alcance-datos/casos-de-uso/cu-bc04-01-gestionar-alcance-datos.md) | BC04 | 185-193 |
| CU-BC05-02 | [Consultar Auditoría de Cambios de maestros](bounded-contexts/apu-bc05-auditoria-funcional/casos-de-uso/cu-bc05-02-consultar-auditoria-cambios-maestros.md) | BC05 | 193-197 |
| CU-BC06-02 | [Guardado local y acciones por sincronizar](bounded-contexts/apu-bc06-sincronizacion-offline/casos-de-uso/cu-bc06-02-guardado-local-acciones-por-sincronizar.md) | BC06 | 197-206 |
| CU-CD-03 | [Registrar una Inspección](interacciones-entre-dominios/cu-cd-03-registrar-inspeccion.md) | BC03 coord. | 55-69 |
| CU-CD-04 | [Modificar una Inspección existente](interacciones-entre-dominios/cu-cd-04-modificar-inspeccion.md) | BC03 coord. | 69-75 |
| CU-CD-05 | [Sincronizar Resultados Offline](interacciones-entre-dominios/cu-cd-05-sincronizar-resultados-offline.md) | BC03/BC06 coord. | 75-82 |
| CU-CD-06 | [Consultar Resultados y Reportes](interacciones-entre-dominios/cu-cd-06-consultar-resultados-reportes.md) | BC03 coord. | 82-88 |
| CU-CD-07 | [Consultar Gráficos de Control](interacciones-entre-dominios/cu-cd-07-consultar-graficos-control.md) | BC03 coord. | 88-96 |

## 5. Documentos transversales (leer siempre antes de codificar)

| Tema | Archivo |
|---|---|
| Glosario / lenguaje ubicuo | [01-dominio/02-lenguaje-ubicuo-glosario.md](01-dominio/02-lenguaje-ubicuo-glosario.md) |
| Mapa de contextos y relaciones entre BC | [01-dominio/01-mapa-de-contextos.md](01-dominio/01-mapa-de-contextos.md) |
| Condiciones transversales (intro) | [01-dominio/05-condiciones-transversales-operacion.md](01-dominio/05-condiciones-transversales-operacion.md) |
| **Roles, capacidades y matriz de acciones** | [01-dominio/06-roles-capacidades-matriz-acciones.md](01-dominio/06-roles-capacidades-matriz-acciones.md) |
| **Fecha/Hora, identidad al minuto, grilla, decimales** | [01-dominio/07-fecha-hora-identidad-precision.md](01-dominio/07-fecha-hora-identidad-precision.md) |
| **Maestros, API corporativa, abastecimiento, códigos de catálogos** | [01-dominio/08-gobierno-maestros-abastecimiento.md](01-dominio/08-gobierno-maestros-abastecimiento.md) |
| **Configuración numérica, inmutabilidad e histórico** | [01-dominio/09-configuracion-numerica-historico.md](01-dominio/09-configuracion-numerica-historico.md) |
| **Control de modificación y sincronización offline** | [01-dominio/10-control-modificacion-sincronizacion.md](01-dominio/10-control-modificacion-sincronizacion.md) |
| **Alcances, auditoría y catálogo de mensajes MSG-001..082** | [01-dominio/11-alcances-vigencias-auditoria-mensajes.md](01-dominio/11-alcances-vigencias-auditoria-mensajes.md) |
| **Integridad y concurrencia** | [01-dominio/12-integridad-identidad-operaciones.md](01-dominio/12-integridad-identidad-operaciones.md) y 7.3.7 en [reglas de coherencia](reglas-de-negocio/03-reglas-de-coherencia.md) |
| **Modelo físico vigente (normativo: DDL, entidades, DTO)** | [modelo-de-datos/00-modelo-fisico-vigente.md](modelo-de-datos/00-modelo-fisico-vigente.md) |
| MER draw.io V1.34 (solo informativo) | [modelo-de-datos/03-mer-drawio-v1.34.md](modelo-de-datos/03-mer-drawio-v1.34.md) |
| Coherencia transversal del modelo y referencias a Seguridad NOVA | [01-dominio/04-coherencia-transversal-del-modelo.md](01-dominio/04-coherencia-transversal-del-modelo.md) |
| Relaciones entre entidades / entre BC / polimórficas | [modelo-de-datos/02-relaciones-entre-entidades.md](modelo-de-datos/02-relaciones-entre-entidades.md) |
| Matriz de reglas (RN-xxx) | [reglas-de-negocio/01-matriz-consolidada-de-reglas.md](reglas-de-negocio/01-matriz-consolidada-de-reglas.md) |
| Validaciones y constraints | [reglas-de-negocio/02-validaciones-y-constraints.md](reglas-de-negocio/02-validaciones-y-constraints.md) |
| Reglas de coherencia | [reglas-de-negocio/03-reglas-de-coherencia.md](reglas-de-negocio/03-reglas-de-coherencia.md) |
| RNF | [requisitos-no-funcionales/](requisitos-no-funcionales/) |
| Pantallas | [ui/01-mockups-y-wireframes.md](ui/01-mockups-y-wireframes.md) |

## 6. Cómo usar estos archivos para desarrollar

**Contexto mínimo para implementar un caso de uso `CU-X`:**
1. El archivo del CU (flujo principal, FA/FE, criterios de aceptación, reglas relacionadas).
2. `01-dominio-y-entidades.md` y `03-modelo-de-datos.md` del BC dueño (más los de BC consumidos, listados en el CU). Para tablas y columnas, [modelo-de-datos/00-modelo-fisico-vigente.md](modelo-de-datos/00-modelo-fisico-vigente.md).
3. Las reglas `RN-xxx` citadas, en [reglas-de-negocio/01-matriz-consolidada-de-reglas.md](reglas-de-negocio/01-matriz-consolidada-de-reglas.md) y 02/03.
4. Si es un flujo cross-BC, el `CU-CD-xx` correspondiente.
5. La vista en [ui/](ui/01-mockups-y-wireframes.md) y el RNF pertinente.

**Orden sugerido de construcción** (según dependencias entre BC): BC01 (maestros + catálogos) → BC04 (alcance) → BC02 (formularios) → BC03 (inspecciones/resultados) → BC05 (auditoría; se invoca desde BC01/BC02/BC04) → BC06 (offline) → reportes/gráficos (CU-CD-06/07). Validar este orden contra [01-dominio/01-mapa-de-contextos.md](01-dominio/01-mapa-de-contextos.md).

**Reglas para el agente/IA:**
- No inventar reglas: si algo no está en estos archivos, registrarlo en [observaciones/](observaciones/seguimiento-observaciones-v4.2.0.md) en vez de asumirlo.
- Los nombres de tablas/columnas del diccionario de datos (cap. 6.2 de cada BC) son los vigentes (`ms_*` maestros, `config_*` configuración/relaciones, `cat_*` catálogos, `h_*` resultados/históricos). **El documento funcional prevalece siempre sobre el draw.io**; no se agregan, quitan ni cambian campos por lo que muestre el MER.
- Los mensajes al usuario usan los textos literales del catálogo MSG-xxx; los permisos, las capacidades de 5.0.1.
- Ante conflicto entre archivos, prevalece el capítulo dueño del tema: entidades → cap. 3; coordinación → cap. 4; flujos → cap. 5; datos → cap. 6; reglas → cap. 7.

## 7. Uso con Kiro u otras herramientas

Son Markdown plano con front-matter YAML simple, sin dependencias. En Kiro se pueden referenciar con `#[[file:documentos/specs/...]]` o copiar/enlazar a `.kiro/steering/`; en otros asistentes basta con adjuntar los archivos del contexto mínimo (sección 6).

## 8. Observaciones al equipo funcional

- Informe enviado sobre V4.1.4: [observaciones/informe-observaciones-v4.1.4.md](observaciones/informe-observaciones-v4.1.4.md)
- **Seguimiento vigente sobre V4.2.0 (estado de las 44 + 10 nuevas):** [observaciones/seguimiento-observaciones-v4.2.0.md](observaciones/seguimiento-observaciones-v4.2.0.md)
