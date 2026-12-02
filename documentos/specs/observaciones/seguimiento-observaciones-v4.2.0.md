---
titulo: "Seguimiento de observaciones — Documento Funcional NOVA APUNTASA V4.2.0 y MER V1.34"
tipo: observaciones
destinatario: Equipo Funcional (Analista Funcional, Key User, Owner) y DBA/Arquitectura
elaborado_por: Desarrollo
fecha: 2026-11-30
documentos_revisados: "Documento Funcional Estructura - Modulo APUNTASA - V4.2.0 - Calidad documental NOVA V1.2 - 20 noviembre.pdf; NOVA_APUNTASA_MER_V1.34.drawio"
base: "Informe de observaciones V4.1.4 (44 observaciones, 16/11/2026)"
---
# Seguimiento de observaciones
## Documento Funcional NOVA APUNTASA V4.2.0 (20 nov) + MER V1.34 (draw.io)

**Elaborado por:** Equipo de Desarrollo · **Fecha:** 30/11/2026 · **Base:** Informe de observaciones sobre V4.1.4 (44 observaciones)

---

## 1. Resumen

**Observaciones anteriores (44):** Resuelta: **33**, Parcial: **6**, Aceptada: **4**, Abierta: **1**.

De las **14 de severidad Alta**: Resuelta: 13, Parcial: 1.

**Observaciones nuevas en V4.2.0 / MER V1.34 (10):** 1 Alta (OBS-N05), 5 Media, 4 Baja (incluye OBS-N01, cerrada por criterio de proyecto).

**Conclusión:** la V4.2.0 resuelve **13 de las 14 observaciones de severidad Alta** del informe anterior (en dos, el MER no lo refleja, pero manda el documento). La restante, OBS-024 (RNF sin tiempos de respuesta), queda parcial y no bloquea el desarrollo. Desde el punto de vista funcional se puede iniciar el desarrollo. Sobre el modelo de datos, la diferencia con el MER se cerró por criterio de proyecto y queda **un solo punto urgente**, la decisión de negocio OBS-N05:

1. **OBS-N01 (cerrada por criterio de proyecto):** el MER del draw.io V1.34 no está alineado con el diccionario V4.2.0. **Se decidió que el Documento Funcional define los campos** y que el draw.io es informativo. El modelo vigente está consolidado en `modelo-de-datos/00-modelo-fisico-vigente.md`. Solo queda pedir que actualicen el draw.io.
2. **OBS-N05 (Alta, decisión de negocio):** con RN-041 el día se cierra a las 00:00, sin tolerancia y sin ninguna corrección posterior, ni siquiera del Administrador. Una lectura de las 23:00 que se digita en línea después de la medianoche no puede registrarse, y un error detectado al día siguiente queda en los reportes para siempre.

Las demás observaciones nuevas son de severidad Media o Baja y pueden resolverse en paralelo al desarrollo.

## 2. Qué cambió en la V4.2.0 (relevante para el desarrollo)

| Tema | Cambio |
|---|---|
| Roles y permisos | Nueva matriz 5.0.1: roles Administrador, Editor y Visualizador y 14 capacidades (`RESULTADOS_REGISTRAR`, `REPORTES_EXPORTAR`, etc.). El Administrador tiene acceso integral sin filas de alcance. |
| Fecha y hora | America/Lima; Inspección única al **minuto**; grilla de 24 horas más las horas intermedias; vista de 4/6/8/12/24 horas. |
| Ventana de edición | **Solo el día operativo actual** (RN-041), con cierre a las 00:00. |
| Maestros | `ms_negocios` → `cat_negocios` (con `negocio_origen_id` de la API corporativa). **Sedes salen de la API corporativa** (sin tabla local). Unidades de medida por carga controlada. Sin migración del sistema anterior. |
| Configuración numérica | Rango de Valor **obligatorio y bloqueante**; Especificación **opcional y solo advierte**; Unidad general y común, editable solo antes de la primera Respuesta; `decimales` ∈ {0,1,2}. |
| Histórico | `h_respuestas` guarda los 4 límites aplicados (RN-042). Equipo/Tipo/Preguntas/obligatoriedad quedan inmutables desde la primera Inspección; las asignaciones jerárquicas, desde el primer guardado (RN-047). |
| Offline | Prevalece la "última modificación confiable" (ancla de tiempo del servidor + secuencia por dispositivo + `version_base`). Un empate entre dispositivos da RECHAZADA. Incluye revisión, corrección y reenvío o descarte con motivo, almacenamiento cifrado, máximo 500 acciones pendientes y refresco cada 24 h. |
| Auditoría | Filtros, paginación y detalle anterior/nuevo. Historial de un Resultado visible para el Administrador (RN-046). `autorizado_por` pasa a NULL cuando no hay autorización. |
| Mensajes | Catálogo maestro MSG-001 a MSG-082 con textos literales. |
| RNF | 200 operarios concurrentes, páginas de 10/25/50/100 filas, rango máximo de 12 meses, XLSX particionado por hojas. SLA/RPO/RTO diferidos a una versión posterior. |
| Reglas nuevas | RN-041 a RN-052. Se eliminó la columna Criticidad. |

## 3. Estado de las 44 observaciones anteriores

Leyenda: **Resuelta** · **Parcial** · **Aceptada**: el funcional decidió no cambiar y la decisión es razonable · **Abierta**.

| ID | Sev. | Observación (V4.1.4) | Estado | Cómo se resolvió en V4.2.0 / comentario |
|---|---|---|---|---|
| OBS-001 | Alta | Política de conflicto offline contradictoria | Resuelta | RN-030, 3.6.4, 7.3.6 y CU-CD-05 coinciden: prevalece la última modificación **confiable**, no el orden de recepción. Un empate entre dispositivos da RECHAZADA (MSG-051). |
| OBS-002 | Alta | "Última modificación" sin datos ni reloj confiable | Resuelta | `version_registro` y `fecha_ultima_modificacion` en h_inspecciones; `dispositivo_id`, `secuencia_dispositivo`, `version_base` y `fecha_modificacion_ajustada` en h_acciones; ancla de tiempo del servidor más tiempo monótono. El MER está desactualizado, pero manda el documento (OBS-N01). |
| OBS-003 | Alta | Especificación bloquea el guardado | Resuelta | RN-027: la Especificación advierte y el Valor bloquea; mensajes MSG-025 y MSG-026. |
| OBS-004 | Alta | Granularidad de la Hora | Resuelta | 5.0.2 y RN-010: minuto con segundos en cero; grilla de 24 horas más intermedias. |
| OBS-005 | Alta | Sin versión ni foto de la configuración | Resuelta | RN-042: límites aplicados en h_respuestas. RN-008: Unidad solo modificable antes de la primera Respuesta. 5.0.4: enunciado y estructura inmutables. |
| OBS-006 | Alta | Cambios estructurales con resultados | Resuelta | RN-047 (asignaciones inmutables), 5.0.4 (inmutables desde la 1.ª Inspección), MSG-010 y MSG-082. |
| OBS-007 | Media | Edición histórica sin límite | Resuelta | RN-041 la limita al día actual. **El cambio genera OBS-N05.** |
| OBS-008 | Media | "Fallback" y pares de límites | Resuelta | Valor NOT NULL; Especificación con par completo (7.3.7); se eliminó "fallback". |
| OBS-009 | Media | Unidad por Sede sin conversión | Resuelta | RN-008: Unidad general y común; se eliminó la columna del override. |
| OBS-010 | Media | Código de variable | Resuelta | RN-049: opcional, oculto en la interfaz, único global cuando existe, cargado por SQL autorizado. |
| OBS-011 | Media | Limpiar Respuesta opcional | Parcial | RN-024 define que se conserva la fila con valor NULL y se audita RETIRAR, pero 7.3.7 lo contradice (**OBS-N04**). |
| OBS-012 | Media | "Opción múltiple" de selección única | Aceptada | Se mantiene `OPCION_MULTIPLE` y se define explícitamente como selección única (5.0.3). `TITULO_DIVISION` sin "/". |
| OBS-013 | Media | Columna `decimales` | Resuelta | `decimales` IN (0,1,2) con CHECK; RN-DEC-001 reescrita. |
| OBS-014 | Media | Zona horaria | Resuelta | America/Lima para "hoy" y vigencias; UTC para instantes técnicos. |
| OBS-015 | Alta | Sin CU para Sedes, Negocio–Sede y Unidades | Resuelta | Sedes desde la API corporativa (solo lectura, alta y baja vía TI); Negocios en `cat_negocios`; Unidades por carga controlada (5.0.3). |
| OBS-016 | Alta | Integración SAP indefinida | Resuelta | El código SAP viene en la Sede corporativa; los Equipos no usan SAP. Queda pendiente el **contrato de la API corporativa** (OBS-N03). |
| OBS-017 | Alta | Oportunidad del registro | Resuelta | Excluida del alcance: el Resumen muestra lo registrado "sin presumir una frecuencia de llenado". |
| OBS-018 | Media | Migración | Resuelta | Sin migración de resultados; solo abastecimiento inicial de maestros y formularios (5.0.3). |
| OBS-019 | Media | Auditoría solo de maestros | Resuelta | Filtros, paginación y detalle; historial de Resultados para el Administrador (RN-046). La evidencia de Formularios y alcances se consulta por servicio, sin pantalla propia (aceptable). |
| OBS-020 | Media | Reglas de administración de alcance | Resuelta | Administrador con acceso integral; el inicio de una vigencia usada es inmutable; correcciones trazables; sin comodines (5.0.1, 5.0.6). |
| OBS-021 | Media | Copiar o importar Formularios | Parcial | Solo se agrega "Duplicar una Pregunta". No hay duplicación de Formulario ni importación masiva. Se acepta para esta versión. |
| OBS-022 | Alta | Acción rechazada sin salida | Resuelta | Revisar captura con comparación local frente a servidor; corregir y reenviar o descartar con motivo (5.0.5). |
| OBS-023 | Alta | Datos locales, caducidad, seguridad | Resuelta | Cifrado y separación por usuario; refresco cada 24 h; máximo 500 acciones; Política de Sesiones de Seguridad NOVA (8.4.1). |
| OBS-024 | Alta | RNF sin valores | Parcial | Se definen 200 operarios, paginación, rango de 12 meses y particionado XLSX. **No hay tiempos de respuesta objetivo**: la prueba solo registra "tiempos observados". SLA, RPO y RTO quedan diferidos. No bloquea el desarrollo, pero sí la aceptación de rendimiento. |
| OBS-025 | Alta | Doble referencia de usuario | Resuelta | Se eliminó `usuario_actualizo_id`; todos los IDs de usuario son varchar(100). El MER sigue con bigint, pero manda el documento (OBS-N01). |
| OBS-026 | Media | `autorizado_por NOT NULL` | Resuelta | Pasa a NULL cuando no hay autorización (cap. 6, 5.0.7 y MER). La contradicción de la columna técnica se corrigió en los md (C-01; OBS-N02). |
| OBS-027 | Alta | Unicidades no garantizables físicamente | Resuelta | 7.3.7, 5.0.7 y 8.4.4 exigen resultado correcto ante concurrencia; el mecanismo queda a cargo de Desarrollo y DBA. |
| OBS-028 | Media | Dos reglas de unicidad de Formulario | Resuelta | 7.3.7 separa la unicidad nominal de la aplicabilidad. |
| OBS-029 | Media | Coherencia de los campos de valor | Resuelta | 7.3.7: "exactamente uno" de los tres valores. Ver OBS-N04. |
| OBS-030 | Media | h_acciones_sincronizacion | Resuelta | `contenido_accion`, secuencia, `tipo_accion` con CHECK (CREAR_INSPECCION, MODIFICAR_INSPECCION, RETIRAR_RESPUESTA, DESCARTAR_CAPTURA) y `resultado` APLICADA/RECHAZADA. El MER está desactualizado, pero manda el documento (OBS-N01). |
| OBS-031 | Media | Datos semilla | Resuelta | Códigos de estados, tipos de formulario y tipos de pregunta en 5.0.3; acciones de auditoría; tipo de objeto = nombre técnico de la tabla. |
| OBS-032 | Baja | Fechas redundantes y tipos mezclados | Parcial | h_inspecciones ya no tiene `fecha_creacion_servidor` en el documento (el MER sí). Se mantienen `datetime` en auditoría y `datetime2` en campos funcionales. Se acepta. |
| OBS-033 | Baja | Unicidad de nombres y SAP | Aceptada | Se decide explícitamente que el nombre de Negocio y el de Sede no son únicos. |
| OBS-034 | Baja | Prefijo `h_` en tablas mutables | Aceptada | Sin cambios; no afecta. |
| OBS-035 | Media | Reportes y exportación | Resuelta | XLSX con particionado de 1.048.575 filas por hoja; rango de 12 meses; columna Unidad; "Actualizar" con su permiso; descargas trazadas. |
| OBS-036 | Media | Gráficos de control | Aceptada | Fórmulas explícitas en 7.3.5; casos de 0 y 1 observación y CV definidos (MSG-037/038). Siguen las referencias a AVERAGE/STDEVA, pero la fórmula matemática manda. |
| OBS-037 | Media | Roles y capacidades | Resuelta | Matriz de capacidades en 5.0.1 y capacidades indicadas por CU (sección 10). |
| OBS-038 | Media | Texto de plantilla en CU | Resuelta | Disparadores específicos, catálogo de mensajes MSG y criterios con código (CA-xxx). Queda un residuo menor (OBS-N08). |
| OBS-039 | Media | Reglas duplicadas / Criticidad vacía | Parcial | Se eliminó la columna Criticidad y RN-003 pasa a ser una referencia. Siguen taxonomías mixtas y solapamientos menores (RN-005 ≈ RN-031). Se acepta. |
| OBS-040 | Baja | Párrafo de rangos repetido | Parcial | Sigue repetido en varios capítulos, ahora con referencias cruzadas. Se acepta. |
| OBS-041 | Baja | Redacciones residuales (30 días, etc.) | Resuelta | Eliminadas. |
| OBS-042 | Media | Terminología | Resuelta | "Gestión de Servicios" está en el glosario; se usa "Estructura Operativa". |
| OBS-043 | Baja | Huecos en la numeración de CU | Abierta | Sin explicación. No bloquea. |
| OBS-044 | Baja | Diagramas `.puml` y resolución | Resuelta | Se retiraron las referencias a `.puml`; el ER se entrega en draw.io. |

## 4. Observaciones nuevas detectadas en V4.2.0 / MER V1.34

### OBS-N01 · Baja (cerrada por criterio) · El MER del draw.io V1.34 no coincide con el diccionario de datos V4.2.0

> **Decisión del proyecto (30/11/2026):** el Documento Funcional es la fuente que define los campos; el draw.io puede no estar actualizado y es solo informativo. Desarrollo usa el diccionario 6.2, consolidado en `modelo-de-datos/00-modelo-fisico-vigente.md`. Se solicita actualizar el draw.io para que no confunda a otros equipos.

- **Ubicación:** `NOVA_APUNTASA_MER_V1.34.drawio` frente al cap. 6.2 del documento V4.2.0 (págs. 212-258).
- **Evidencia** (comparación automática campo por campo de las 23 tablas comunes):

  | Tabla | Documento V4.2.0 (6.2) | MER V1.34 |
  |---|---|---|
  | h_inspecciones | `version_registro bigint NOT NULL`, `fecha_ultima_modificacion datetime2 NOT NULL`; **sin** `fecha_creacion_servidor` | Sin los dos campos de versión; **con** `fecha_creacion_servidor` |
  | h_acciones_sincronizacion | 22 campos | 15 campos: faltan `dispositivo_id`, `secuencia_dispositivo`, `version_base`, `fecha_modificacion_ajustada`, `accion_origen_id`, `contenido_accion`, `version_aplicada` |
  | h_inspecciones.usuario_registro_id, config_usuarios_alcances.usuario_id, h_operaciones_auditoria.usuario_actor_id, h_acciones_sincronizacion.usuario_id | `varchar(100)` (ID opaco de Seguridad NOVA) | `bigint` |
  | cat_negocios.negocio_origen_id, config_negocios_sedes.sede_origen_id | "referencia externa opaca estable" (tipo sin definir) | `bigint` |
  | cat_unidades_medida | UQ por `nombre` y por `nomenclatura` | UK solo en `nomenclatura` |

- **Impacto:** el modelo de versión y sincronización offline (lo que resuelve OBS-001/002/030) **no existe en el MER**. Si el DDL se genera desde el draw.io, la sincronización no puede implementarse. Con IDs de usuario en `bigint`, los IDs de Seguridad NOVA (varchar) no encajan.
- **Propuesta:** actualizar el MER a V1.35 con el diccionario V4.2.0 y declarar **una sola fuente maestra** para el DDL (recomendado: el diccionario 6.2, con el MER como vista).
- **Decisión tomada:** el diccionario 6.2 del documento funcional es la fuente. Acción pendiente del funcional: alinear el draw.io a la V4.2.0.

### OBS-N02 · Media · `autorizado_por`: la columna técnica dice "Obligatorio: Sí" pero la regla dice NULL

- **Ubicación:** cap. 6.2, las 24 tablas (columna "Definición técnica"), frente a la descripción del mismo campo, la introducción del cap. 6, 5.0.7 y el MER (NULL).
- **Evidencia:** *"Obligatorio: Sí"* frente a *"Dominio: ID de Seguridad NOVA como varchar(100) **NULL**… NULL si no hubo autorización efectiva"*.
- **Además:** el dominio de `creado_por` dice *"varchar(100) NULL"*, cuando la columna técnica y el cap. 6 dicen NOT NULL.
- **Aplicado en los md (C-01/C-02):** `autorizado_por` es NULL y `creado_por` es NOT NULL, según el cap. 6.
- **Propuesta:** corregir ambos textos en las 23 tablas del documento.

### OBS-N03 · Media · `negocio_origen_id`: obligatoriedad contradictoria y contrato de la API corporativa sin definir

- **Ubicación:** 6.2.1.2 (cat_negocios), 6.2.1.4 (config_negocios_sedes), RN-043, 5.0.3.
- **Evidencia:**
  - El diccionario dice `negocio_origen_id` *"Obligatorio: Sí"*.
  - RN-043 y 5.0.3 dicen que *"un Negocio local puede existir sin referencia (negocio_origen_id NULL)"*, y el MER lo declara NULL.
  - El tipo de `negocio_origen_id` y `sede_origen_id` es *"referencia externa opaca… El contrato de integración determina representación y longitud"*: no hay tipo de dato.
  - No se describe la API corporativa de Negocios y Sedes: endpoint o servicio, autenticación, campos, caché o frecuencia de consulta, y comportamiento si la API no está disponible. Esto importa porque **todos los filtros de Sede dependen de ella**.
- **Propuesta:** fijar `negocio_origen_id` como NULL; definir el tipo (p. ej. `varchar(80)`); anexar el contrato de la API corporativa (o la referencia a su especificación) con la política de caché y de indisponibilidad.

### OBS-N04 · Media · Retiro de una Respuesta opcional: RN-024 y 7.3.7 se contradicen

- **Ubicación:** RN-024 (7.1) frente a 7.3.7, párrafo 3.
- **Evidencia:**
  - RN-024: *"Al retirar una opcional previamente guardada se conserva la misma identidad de h_respuestas, sus límites originales y el historial, **con su valor vigente en NULL; no se elimina físicamente**."*
  - 7.3.7: *"Toda Respuesta vigente informa **exactamente uno** entre valor_numerico, valor_texto o config_preguntas_opciones_id… **no se deja una fila vacía operativa**."*
  - h_respuestas no tiene una columna de estado que distinga "retirada" de "vigente". Por eso la restricción "exactamente uno" no puede aplicarse a una fila con los tres valores en NULL.
- **Impacto:** no se puede declarar el CHECK de 7.3.7 sin romper RN-024. Además, los reportes, gráficos y validaciones de obligatoriedad deben saber excluir las filas retiradas.
- **Propuesta:** (a) agregar `ind_retirada bit` o `cat_estados_id` a h_respuestas y definir el CHECK como "exactamente uno si vigente; ninguno si retirada"; o (b) definir el CHECK como "a lo sumo uno" y documentar que una fila sin valor equivale a retirada.

### OBS-N05 · Alta (decisión de negocio) · Cierre estricto del día a las 00:00 sin tolerancia ni corrección posterior

- **Ubicación:** RN-041, 5.0.2, 7.2.2, CU-BC03-01 paso 6, CU-CD-04, MSG-078.
- **Evidencia:** *"Solo se registra o modifica una Inspección del día operativo actual… El día cierra a las 00:00. Los días anteriores son de consulta; no se permite registrar, agregar, retirar ni corregir Respuestas en ellos, **tampoco al Administrador**."* La excepción offline solo protege capturas que ya se guardaron localmente antes del cierre.
- **Impacto operativo:**
  1. En operación continua, una lectura de las 23:00–23:59 que el operador digita **en línea** después de las 00:00 ya no puede registrarse en su fecha. Se pierde el dato o se registra con fecha u hora incorrecta.
  2. Un error de digitación detectado al día siguiente (p. ej. 850 en lugar de 85,0) queda **permanente** en Reportes, Gráficos y Data Lake, y nadie puede corregirlo.
  3. Es el extremo opuesto a la V4.1.4 (edición sin límite).
- **Propuesta:** (a) ventana de gracia configurable después de las 00:00 para registrar o corregir el día anterior (p. ej. 2 h); y/o (b) corrección excepcional por el Administrador con motivo obligatorio y auditoría.
- **Decisión solicitada:** confirmar con Owner y Key User que el cierre estricto es intencional, o definir la tolerancia.

### OBS-N06 · Media · Se puede registrar una hora futura del día actual

- **Ubicación:** 5.0.2, RN-041, CU-BC03-01 (FE-06 y MSG-028 solo validan **Fecha** futura).
- **Evidencia:** la grilla ofrece las 24 horas del día actual y solo se prohíbe la Fecha futura. A las 08:00 se puede guardar una Inspección de las 22:00 del mismo día.
- **Propuesta:** prohibir Fecha/Hora posterior al instante actual del servidor en America/Lima (con una tolerancia de pocos minutos si se desea) y extender MSG-028 a la hora.

### OBS-N07 · Baja · Regla residual sobre códigos SAP locales

- **Ubicación:** 7.3.7, párrafo 4: *"Los códigos SAP informados son únicos dentro del tipo de maestro y origen SAP."*
- **Evidencia:** en la V4.2.0 ya no hay códigos SAP en tablas locales: se eliminó `codigo_origen_sap` de Equipos, Negocios y Sedes, y la Sede trae su código SAP desde la API.
- **Propuesta:** eliminar la frase o indicar a qué campo aplica.

### OBS-N08 · Baja · Texto de plantilla y párrafos repetidos en 5.0.x

- **Ubicación:** 5.0.7, 5.0.5, RN-048.
- **Evidencia:** 5.0.7 contiene *"Aplicación local de RN-024: ejecutar la condición de la Matriz Consolidada de Reglas y comprobar sus criterios de aceptación **en este CU**"*, pero 5.0.7 no es un CU. Además, el párrafo *"La operación offline se limita a Ingreso de Resultados…"* aparece literal en 5.0.5, 5.0.7 y RN-048.
- **Propuesta:** eliminar la frase de plantilla y dejar el párrafo offline solo en RN-048, con referencias desde los demás puntos.

### OBS-N09 · Baja · "Resultado" de sincronización: DUPLICADA aparece como valor almacenado en 7.2.1

- **Ubicación:** 7.2.1 "Identidad de sincronización" (*"Resultado: APLICADA, RECHAZADA o DUPLICADA"*) frente a 3.6.3 y 6.2.6 (*"resultado conserva APLICADA o RECHAZADA. DUPLICADA es la respuesta de reintento sin nueva fila"*).
- **Propuesta:** alinear la redacción de 7.2.1: el dominio almacenado es APLICADA/RECHAZADA y DUPLICADA es solo una respuesta.

### OBS-N10 · Media · Unicidad del nombre de Negocio contradictoria

- **Ubicación:** 6.2.1.2 cat_negocios (*"Unicidad: negocio_origen_id individual estable y nombre local normalizado"*; campo `nombre` con UQ "Nombre normalizado") frente a 7.3.7 (*"Nombre de Negocio y Nombre de Sede no tienen regla de unicidad"*).
- **Impacto:** no se sabe si se debe crear el índice único sobre el nombre de Negocio ni qué mensaje mostrar (MSG-005 "Ya existe un elemento con ese nombre…" sí se cita en CU-BC01-01).
- **Criterio provisional (P-03):** aplicar la unicidad de 6.2.1.2, normalizando el nombre (trim y sin distinguir mayúsculas), porque es la definición específica de la tabla y CU-BC01-01 usa MSG-005.
- **Propuesta:** eliminar la frase de 7.3.7 o la unicidad de 6.2.1.2.

## 5. ¿Quedan observaciones muy urgentes?

- **Bloquean el inicio funcional:** ninguna. Las reglas de negocio, los flujos, los permisos, la sincronización y los mensajes están definidos con detalle suficiente para empezar por BC01 → BC04 → BC02 → BC03.
- **Bloquean el modelo físico (DDL):** ninguna de forma total. OBS-N01 se cerró por criterio (manda el documento). OBS-N02 ya está aplicada en los md. Para OBS-N03 (tipo de los IDs de origen), OBS-N04 (Respuesta retirada) y OBS-N10 (unicidad del nombre de Negocio) hay criterios provisionales en `00-modelo-fisico-vigente.md` (P-01..P-03), pendientes de confirmar.
- **Requieren confirmación de negocio pronto:** **OBS-N05**. Afecta la operación diaria y el diseño de la validación de fecha; conviene confirmarlo antes de construir CU-BC03-01.
- **Para la aceptación (no bloquean):** OBS-024 (tiempos de respuesta y SLA/RPO/RTO).
