# NOVA APUNTASA — Especificación funcional fragmentada (V4.1.4)

Fuente: `Documento Funcional Estructura - Modulo APUNTASA - V4.1.4 - 9 noviembre.pdf` (305 págs.), ubicado en `documentos/`.
Este directorio contiene el mismo contenido **dividido por Bounded Context (BC) y por tipo de artefacto**, para que un desarrollador o un agente de IA cargue solo lo necesario para cada tarea.

> El PDF sigue siendo la fuente oficial. Cada archivo indica en su front-matter `paginas_pdf` (rango aproximado) y el cuerpo conserva marcadores `<!-- pdf p.N -->` para volver al original.
> Los diagramas (secuencia, ER, mockups) están como imágenes en [assets/](assets/) (`pNNN.png` = página del PDF) y se referencian en el archivo correspondiente.

## 1. Qué es APUNTASA (resumen en 5 líneas)

- Módulo de NOVA (TASA, Gerencia de Procesos Industriales) para **captura manual (data entry) de parámetros operativos**, normalmente por hora, en formularios configurables.
- Jerarquía: **Negocio → Categoría de Proceso → Proceso → Equipo**; **Planta/Sede** se relaciona con Negocio vía `config_negocios_sedes`.
- Un **Formulario** se asocia a un Equipo + Negocio/Sede + **Tipo de Formulario** (CTP, CTQ, Pruebas, Reg. PROD); solo uno ACTIVO por esa combinación.
- Los resultados se guardan como **Inspección** (por Fecha/Hora operacional) + **Respuestas**; soporta captura **offline** con sincronización idempotente.
- Identidad y permisos los da **Seguridad NOVA** (externa); APUNTASA solo define el **alcance de datos** (Negocio/Sede/Tipo por usuario).

## 2. Estructura de carpetas

```
specs/
├── README.md                         ← este índice
├── 00-general/                       Cap. 1  Contexto, objetivos, alcance, stakeholders
├── 01-dominio/                       Cap. 2, 3.7, 5.0  Mapa de contextos, glosario, condiciones transversales
├── bounded-contexts/                 Cap. 3, 5, 6, 8.2  ← núcleo para desarrollar
│   └── apu-bcNN-<nombre>/
│       ├── 01-dominio-y-entidades.md     límites, entidades, reglas, eventos
│       ├── 02-casos-de-uso-intro.md
│       ├── casos-de-uso/cu-*.md          un archivo por caso de uso (flujos, FA/FE, criterios de aceptación)
│       ├── 03-modelo-de-datos.md         ER + diccionario de datos (columnas, tipos, PK/FK/UQ)
│       └── 04-requisitos-no-funcionales.md
├── interacciones-entre-dominios/     Cap. 4  CU-CD-03..07 (casos de uso que coordinan varios BC)
├── modelo-de-datos/                  Cap. 6 (parte transversal) y 6.3 relaciones entre entidades / BC
├── reglas-de-negocio/                Cap. 7  Matriz de reglas, validaciones, coherencia, trazabilidad
├── requisitos-no-funcionales/        Cap. 8  RNF-001..012, requisitos críticos, límites
├── ui/                               Cap. 9  Mockups y wireframes (imágenes + trazabilidad visual)
├── anexos/
├── observaciones/                    Inconsistencias / dudas para el equipo funcional
└── assets/                           Imágenes extraídas del PDF
```

## 3. Bounded Contexts

| BC | Carpeta | Responsabilidad |
|---|---|---|
| APU-BC01 | [Estructura Operativa](bounded-contexts/apu-bc01-estructura-operativa/) | Negocios, Sedes, Categorías, Procesos, Equipos, catálogos (`cat_estados`, `cat_tipos_formulario`, `cat_tipos_pregunta`) |
| APU-BC02 | [Gestión Formularios](bounded-contexts/apu-bc02-gestion-formularios/) | Formularios, Preguntas, opciones, aplicación por Sede |
| APU-BC03 | [Registro Resultados](bounded-contexts/apu-bc03-registro-resultados/) | Inspecciones, Respuestas, resumen del día, reportes/exportación, gráficos de control |
| APU-BC04 | [Alcance Datos](bounded-contexts/apu-bc04-alcance-datos/) | Alcance por Usuario + Negocio/Sede + Tipo (`config_usuarios_alcances`) |
| APU-BC05 | [Auditoría Funcional](bounded-contexts/apu-bc05-auditoria-funcional/) | Evidencia de cambios en maestros/relaciones |
| APU-BC06 | [Sincronización Offline](bounded-contexts/apu-bc06-sincronizacion-offline/) | Acciones recibidas offline, idempotencia, resultado de sincronización |
| (externo) | Seguridad NOVA | Identidad, roles, permisos. **No** se implementa aquí |

## 4. Casos de uso (índice)

Convención de IDs: `CU-BCnn-xx` = caso de uso interno de un BC (cap. 5); `CU-CD-xx` = caso de uso coordinado entre dominios (cap. 4).

| ID | Caso de uso | BC | Págs. PDF |
|---|---|---|---|
| CU-BC01-01 | [Gestionar Negocios](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-01-gestionar-negocios.md) | BC01 | 88-94 |
| CU-BC01-04 | [Gestionar Categorías de Proceso](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-04-gestionar-categorias-proceso.md) | BC01 | 94-100 |
| CU-BC01-05 | [Gestionar Procesos](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-05-gestionar-procesos.md) | BC01 | 100-107 |
| CU-BC01-06 | [Gestionar Equipos](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-06-gestionar-equipos.md) | BC01 | 107-114 |
| CU-BC01-08 | [Consultar Catálogo Consolidado](bounded-contexts/apu-bc01-estructura-operativa/casos-de-uso/cu-bc01-08-consultar-catalogo-consolidado.md) | BC01 | 114-118 |
| CU-BC02-01 | [Gestionar Formularios](bounded-contexts/apu-bc02-gestion-formularios/casos-de-uso/cu-bc02-01-gestionar-formularios.md) | BC02 | 118-128 |
| CU-BC03-01 | [Gestionar Registro de Resultados](bounded-contexts/apu-bc03-registro-resultados/casos-de-uso/cu-bc03-01-gestionar-registro-resultados.md) | BC03 | 128-139 |
| CU-BC03-02 | [Consultar Resumen del Día](bounded-contexts/apu-bc03-registro-resultados/casos-de-uso/cu-bc03-02-consultar-resumen-dia.md) | BC03 | 139-144 |
| CU-BC03-03 | [Consultar y exportar Resultados](bounded-contexts/apu-bc03-registro-resultados/casos-de-uso/cu-bc03-03-consultar-exportar-resultados.md) | BC03 | 144-150 |
| CU-BC03-04 | [Explorar Gráficos de Control y su detalle](bounded-contexts/apu-bc03-registro-resultados/casos-de-uso/cu-bc03-04-explorar-graficos-control.md) | BC03 | 150-156 |
| CU-BC04-01 | [Gestionar Alcance de Datos](bounded-contexts/apu-bc04-alcance-datos/casos-de-uso/cu-bc04-01-gestionar-alcance-datos.md) | BC04 | 156-162 |
| CU-BC05-02 | [Consultar Auditoría de Cambios de maestros](bounded-contexts/apu-bc05-auditoria-funcional/casos-de-uso/cu-bc05-02-consultar-auditoria-cambios-maestros.md) | BC05 | 162-167 |
| CU-BC06-02 | [Guardado local y acciones por sincronizar](bounded-contexts/apu-bc06-sincronizacion-offline/casos-de-uso/cu-bc06-02-guardado-local-acciones-por-sincronizar.md) | BC06 | 167-173 |
| CU-CD-03 | [Registrar una Inspección](interacciones-entre-dominios/cu-cd-03-registrar-inspeccion.md) | BC03 coord. | 59-65 |
| CU-CD-04 | [Modificar una Inspección existente](interacciones-entre-dominios/cu-cd-04-modificar-inspeccion.md) | BC03 coord. | 65-70 |
| CU-CD-05 | [Sincronizar Resultados Offline](interacciones-entre-dominios/cu-cd-05-sincronizar-resultados-offline.md) | BC03/BC06 coord. | 70-75 |
| CU-CD-06 | [Consultar Resultados y Reportes](interacciones-entre-dominios/cu-cd-06-consultar-resultados-reportes.md) | BC03 coord. | 75-81 |
| CU-CD-07 | [Consultar Gráficos de Control](interacciones-entre-dominios/cu-cd-07-consultar-graficos-control.md) | BC03 coord. | 81-86 |

## 5. Documentos transversales (leer siempre antes de codificar)

| Tema | Archivo |
|---|---|
| Glosario / lenguaje ubicuo | [01-dominio/02-lenguaje-ubicuo-glosario.md](01-dominio/02-lenguaje-ubicuo-glosario.md) |
| Mapa de contextos y relaciones entre BC | [01-dominio/01-mapa-de-contextos.md](01-dominio/01-mapa-de-contextos.md) |
| Condiciones transversales (autorización, Fecha/Hora, estados vacíos, responsive, offline) | [01-dominio/05-condiciones-transversales-operacion.md](01-dominio/05-condiciones-transversales-operacion.md) |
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
2. `01-dominio-y-entidades.md` y `03-modelo-de-datos.md` del BC dueño (más los de BC consumidos, listados en el CU).
3. Las reglas `RN-xxx` citadas, en [reglas-de-negocio/01-matriz-consolidada-de-reglas.md](reglas-de-negocio/01-matriz-consolidada-de-reglas.md) y 02/03.
4. Si es un flujo cross-BC, el `CU-CD-xx` correspondiente.
5. La vista en [ui/](ui/01-mockups-y-wireframes.md) y el RNF pertinente.

**Orden sugerido de construcción** (según dependencias entre BC): BC01 (maestros + catálogos) → BC04 (alcance) → BC02 (formularios) → BC03 (inspecciones/resultados) → BC05 (auditoría; se invoca desde BC01/BC02/BC04) → BC06 (offline) → reportes/gráficos (CU-CD-06/07). Validar este orden contra [01-dominio/01-mapa-de-contextos.md](01-dominio/01-mapa-de-contextos.md).

**Reglas para el agente/IA:**
- No inventar reglas: si algo no está en estos archivos, registrarlo en [observaciones/](observaciones/informe-observaciones-equipo-funcional.md) en vez de asumirlo.
- Los nombres de tablas/columnas del diccionario de datos son los vigentes (`ms_*` maestros, `config_*` configuración/relaciones, `cat_*` catálogos, `h_*` histórico/resultados).
- Ante conflicto entre archivos, prevalece el capítulo dueño del tema: entidades → cap. 3; coordinación → cap. 4; flujos → cap. 5; datos → cap. 6; reglas → cap. 7.
- Los CU referencian diagramas `.puml` ("carpeta Capitulo_5") que **no** vienen en el PDF; solo están las imágenes renderizadas.

## 7. Uso con Kiro u otras herramientas

Son Markdown plano con front-matter YAML simple, sin dependencias. En Kiro se pueden referenciar con `#[[file:documentos/specs/...]]` o copiar/enlazar a `.kiro/steering/`; en otros asistentes basta con adjuntar los archivos del contexto mínimo (sección 6).

## 8. Observaciones al equipo funcional

Registro vivo en [observaciones/informe-observaciones-equipo-funcional.md](observaciones/informe-observaciones-equipo-funcional.md).
