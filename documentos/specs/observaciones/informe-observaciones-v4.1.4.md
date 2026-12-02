---
titulo: "Informe de observaciones e inconsistencias — Documento Funcional NOVA APUNTASA V4.1.4"
tipo: observaciones
destinatario: Equipo Funcional (Analista Funcional, Key User, Owner)
elaborado_por: Desarrollo
fecha: 2026-11-16
documento_revisado: "Documento Funcional Estructura - Modulo APUNTASA - V4.1.4 - 9 noviembre"
---
# Informe de observaciones e inconsistencias
## Documento Funcional NOVA APUNTASA — V4.1.4 (9 de noviembre)

**Elaborado por:** Equipo de Desarrollo · **Fecha:** 16/11/2026 · **Destinatario:** Equipo Funcional

---

## 1. Propósito y alcance de la revisión

Este informe reúne las inconsistencias, ambigüedades, vacíos y riesgos detectados por Desarrollo al analizar el Documento Funcional V4.1.4 con el fin de planificar la construcción. Para cada observación se indica **dónde** está (capítulo/sección y páginas del PDF), **qué evidencia** la sustenta, **qué impacto** tiene en el desarrollo, una **propuesta de solución** y la **decisión que se solicita** al equipo funcional.

Las propuestas son sugerencias de Desarrollo; la decisión final es del equipo funcional (Owner / Key User).

**Escala de severidad**

| Severidad | Significado |
|---|---|
| **Alta** | Bloquea o pone en riesgo el diseño/construcción, o puede producir pérdida o corrupción de datos o comportamiento contradictorio. Requiere decisión antes de iniciar el desarrollo del área afectada. |
| **Media** | Genera ambigüedad que obligaría a Desarrollo a asumir criterios; debe resolverse antes de las pruebas (QA) o del cierre del diseño de detalle. |
| **Baja** | Mejora de calidad documental o de mantenibilidad; no bloquea. |

## 2. Resumen ejecutivo

Se registraron **44 observaciones**: **14 de severidad Alta**, **23 Media** y **7 Baja**.

| Área | Alta | Media | Baja | Total |
|---|---|---|---|---|
| A. Reglas de negocio y comportamiento funcional | 6 | 8 | 0 | 14 |
| B. Cobertura funcional | 3 | 4 | 0 | 7 |
| C. Sincronización offline | 2 | 0 | 0 | 2 |
| D. Requisitos no funcionales | 1 | 0 | 0 | 1 |
| E. Modelo de datos | 2 | 5 | 3 | 10 |
| F. Reportes y gráficos | 0 | 2 | 0 | 2 |
| G. Seguridad y roles | 0 | 1 | 0 | 1 |
| H. Calidad del documento | 0 | 3 | 4 | 7 |
| **Total** | **14** | **23** | **7** | **44** |

### Decisiones prioritarias (necesarias para arrancar)

1. **Sincronización offline (OBS-001, 002, 022, 023):** definir una única política de conflictos, de dónde sale el "momento de la última modificación" y qué hace el usuario con una acción rechazada.
2. **Validación por Rango de Especificación (OBS-003):** confirmar si un valor fuera de especificación debe bloquear el guardado o registrarse con alerta.
3. **Histórico y configuración (OBS-005, 006):** definir si habrá versionamiento/foto de la configuración y qué cambios están prohibidos cuando ya existen resultados.
4. **Granularidad de la Hora (OBS-004):** confirmar si la Hora se captura al minuto, al segundo normalizado o por hora, porque define la clave única de la Inspección.
5. **Funciones faltantes (OBS-015, 016, 017):** mantenimiento de Sedes/relación Negocio-Sede/Unidades de medida, integración con SAP y medición de "oportunidad del registro".
6. **Requisitos no funcionales sin valores (OBS-024)** y **modelo de datos** (OBS-025, 027).

## 3. Verificaciones realizadas sin hallazgos (consistencias confirmadas)

Para dar contexto, estos controles automáticos y cruzados **no encontraron diferencias**:

- El diccionario de datos declara **24 tablas / 292 atributos** (BC01: 10/114; BC02: 6/80; BC03: 2/25; BC04: 1/13; BC05: 4/45; BC06: 1/15). El conteo real de columnas por tabla **coincide** con "Campos documentados" en las 24 tablas y con la tabla de resumen del cap. 6.
- Las **38 claves foráneas** del diccionario (22 internas + 16 entre BC) coinciden con las tablas 6.3.1 y 6.3.2. No hay diferencias de tipo entre cada FK y su PK referenciada.
- Todos los códigos **RN-xxx, RS-xxx y CU-xxx** citados en los capítulos 3 a 9 **existen** en las matrices 7.1/7.2 y en los capítulos 4/5; no hay referencias huérfanas. Toda regla de 7.1 aparece en la matriz de trazabilidad 7.4.
- Los seis atributos de auditoría figuran, con el mismo tipo y orden, en las 24 tablas (verificado).

---

## 4. Observaciones

# A. Reglas de negocio y comportamiento funcional

### OBS-001 · Alta · Política de resolución de conflictos offline contradictoria

- **Ubicación:** 3.6.4 (págs. 54-55) vs. RN-030 (p. 251), 7.3.6 (p. 264), 6.3.4 (p. 246), CU-CD-05 paso 5 (págs. 70-72), 8.3.4 (p. 279).
- **Evidencia:**
  - 3.6.4 dice: *"No se aplica una política automática de último valor recibido gana. Dos acciones diferentes sobre la misma Inspección no son duplicadas por idempotencia; **pueden requerir resolución de conflicto**."*
  - RN-030 / 7.3.6 / CU-CD-05 dicen: *"Para la misma Inspección **prevalece la última modificación realizada**, aunque haya ocurrido offline"* (se aplica automáticamente, sin intervención).
  - El resultado de una acción solo puede ser APLICADA, RECHAZADA o DUPLICADA; no existe un resultado de "CONFLICTO" ni una pantalla/flujo de resolución.
- **Impacto:** no se puede implementar la sincronización: son dos comportamientos incompatibles (resolución automática por fecha de modificación vs. resolución manual de conflictos).
- **Propuesta de solución:** adoptar una sola política y reflejarla en 3.6.4, RN-030, 7.3.6, CU-CD-05, CU-BC06-02 y 8.3.4. Alternativa recomendada: *"última modificación por momento de edición registrado en el dispositivo, con control de versión"*: la acción lleva la versión de la Inspección sobre la que se editó; si el servidor ya tiene una versión posterior modificada por otro, se aplica el criterio de prevalencia y se registra en la acción un resultado explícito (p. ej. APLICADA_CON_SUSTITUCIÓN o CONFLICTO) para dejar rastro del valor sustituido.
- **Decisión solicitada:** ¿prevalece automáticamente la última modificación (sí/no)? Si sí, ¿por fecha del dispositivo o por fecha de recepción en servidor? ¿Se notifica al usuario cuyo cambio fue sustituido?

### OBS-002 · Alta · "Última modificación realizada" no tiene soporte de datos ni fuente de tiempo confiable

- **Ubicación:** RN-030, 7.3.6, 6.3.4 (*"fecha_recepcion_servidor no representa la prioridad de modificación"*), 6.2.3 (h_inspecciones, h_respuestas), 6.2.6 (h_acciones_sincronizacion).
- **Evidencia:** la prevalencia depende del "momento funcional de modificación", pero:
  - h_inspecciones y h_respuestas no tienen un campo para ese momento (solo `fecha_actualizacion`, que es técnica);
  - `fecha_dispositivo` existe únicamente en h_acciones_sincronizacion y 3.6.4 aclara que *"no determina automáticamente la Fecha/Hora funcional"*;
  - no se define el orden entre **varias acciones sucesivas del mismo dispositivo** sobre la misma Inspección (¿por fecha del dispositivo, por secuencia?);
  - el reloj de un dispositivo móvil puede estar mal configurado o manipulado.
- **Impacto:** la regla no se puede evaluar con el modelo actual; una acción con reloj adelantado "ganaría" siempre.
- **Propuesta de solución:** (a) agregar al modelo un identificador de versión/secuencia por Inspección (o una fecha de última modificación funcional) que viaje en cada acción; (b) definir un número de secuencia por dispositivo para ordenar acciones; (c) definir una tolerancia o validación contra la hora del servidor para detectar relojes inconsistentes; (d) definir si la prevalencia es por Inspección completa o por Respuesta individual (campo a campo).
- **Decisión solicitada:** granularidad de la prevalencia (Inspección o Respuesta) y fuente del tiempo.

### OBS-003 · Alta · El Rango de Especificación bloquea el guardado

- **Ubicación:** RN-026 y RN-027 (p. 250), 7.2.1 "Valor numérico" (p. 258), 7.3.4 (págs. 262-263), CU-BC03-01 paso 18 (p. 129).
- **Evidencia:** RN-027: *"El incumplimiento de la Especificación efectiva configurada **también bloquea el Guardado**"*; 7.3.4: *"Una captura dentro del Rango de Valor que incumple la Especificación efectiva sigue siendo inválida."* Sin embargo, el objetivo del módulo (1.1, p. 10; 1.2) es *"verificar valores frente a rangos configurados, evaluar el cumplimiento de los parámetros"*, y los Gráficos de Control (RN-GRF) existen para analizar variaciones.
- **Impacto:** un valor real fuera de especificación (justamente el dato que más interesa a Calidad/Procesos) **no podría registrarse**. Riesgo de que el operador digite un valor "aceptable" en lugar del real, lo que invalida los gráficos y la trazabilidad. Además hace redundantes los dos rangos (ambos bloquean).
- **Propuesta de solución:** diferenciar los dos rangos por su efecto: **Rango de Valor** = límites de plausibilidad física/digitación (bloqueante, evita errores de tipeo); **Rango de Especificación** = límites de calidad (no bloqueante: se registra el valor, se marca como "fuera de especificación" y se solicita comentario/confirmación). Si el negocio exige bloqueo, documentar el motivo y el procedimiento para registrar excepciones.
- **Decisión solicitada:** ¿la Especificación debe bloquear o solo alertar? Si alerta, ¿se almacena el indicador "fuera de especificación" y la observación del operador?

### OBS-004 · Alta · Granularidad de la Hora: "horaria" vs. "minutos reales" y clave única de la Inspección

- **Ubicación:** 1.2 (p. 15, "frecuencia habitual es horaria"), 3.3.4 (p. 49, *"Los minutos son válidos; no se restringe la Hora a :00 o :30"*), 7.3.3 (p. 262, *"admite minutos reales"*), RS-009 (p. 261), RN-010 (p. 248), 6.2.3 (UQ de h_inspecciones: `config_formularios_sedes_id + fecha_hora_inspeccion`, tipo datetime2).
- **Evidencia:** la unicidad de la Inspección es por Formulario/Sede + Fecha/Hora, pero no se define la resolución de esa Fecha/Hora. RS-009 dice que *"segundos/fracciones **pueden** normalizarse cuando la UI no los expone"* (sin obligar). Además CU-BC03-01 incluye como entrada la *"cantidad de Horas a mostrar"* y el paso 10 *"las Horas operativas del contexto"* sin decir cuáles son.
- **Impacto:** dos operadores (o un reintento offline) que registren 08:00 y 08:03 generan dos Inspecciones distintas del mismo "control de las 8"; si un dispositivo envía segundos distintos, se rompe la unicidad esperada. No se puede construir el selector de Horas ni el Resumen sin saber qué horas se ofrecen.
- **Propuesta de solución:** (a) normalizar la Fecha/Hora al **minuto** (segundos = 0) de forma obligatoria en servidor; (b) definir cómo se genera la lista de "Horas operativas" (¿24 horas del día?, ¿rejilla configurable por Formulario/Equipo?, ¿solo las ya registradas más "Nueva Inspección"?); (c) aclarar si "cantidad de Horas a mostrar" es una preferencia de pantalla.
- **Decisión solicitada:** resolución temporal oficial (minuto/hora) y regla de generación de la grilla de horas.

### OBS-005 · Alta · Sin versionamiento ni "foto" de la configuración, pero se exige interpretar el histórico

- **Ubicación:** 3.2.4 (p. 47, *"No existe versionamiento automático ni snapshot de configuración dentro del alcance vigente"*), 1.2.1 (pregunta del modelo: *"¿Qué resultados fueron registrados y **qué configuración los originó**?"*), 7.2.2 "Histórico de definiciones" (p. 260), RNF-008, CU-BC02-01 FA-01.3 (p. 120, *"los cambios no transforman por sí mismos las Respuestas históricas"*).
- **Evidencia:** los valores se guardan sin la unidad, la especificación ni el enunciado vigentes al momento de la captura; todo se resuelve contra la configuración actual de `config_preguntas_numericas` / `config_preguntas_sedes` / `ms_preguntas`. El documento permite modificar rangos, unidad, enunciado, obligatoriedad, orden y código de variable (3.2.5).
- **Impacto:** al cambiar la unidad (p. ej. °C → °F), la especificación o el enunciado, **todas las Respuestas históricas cambian de significado** retroactivamente; los gráficos de períodos pasados y las exportaciones mostrarían rangos/unidades actuales. Contradice el requisito de interpretación histórica y la pregunta del cap. 1.
- **Propuesta de solución:** elegir una de dos vías y documentarla: (A) **versionar** la definición (nueva versión del Formulario/Pregunta cuando cambian campos sensibles y la Inspección apunta a la versión); o (B) **guardar con cada Respuesta** una foto mínima (unidad, límites de especificación, enunciado) y prohibir cambios de unidad/tipo cuando ya existen Respuestas. Documentar además qué campos son editables libremente (texto cosmético) y cuáles generan versión.
- **Decisión solicitada:** vía A o B, y lista de campos "congelados" cuando ya existen resultados.

### OBS-006 · Alta · Cambios estructurales sobre elementos con resultados no están definidos (y RN-028 los vuelve irreversibles)

- **Ubicación:** CU-BC01-01/04/05/06 (págs. 88-114: solo se permite cambiar denominación y estado), CU-BC02-01 FA-01 (p. 120), 3.1.3 (Invariantes de Categoría, Proceso, Equipo), RN-028 (p. 251), 7.2.2 "Fecha y edición" (p. 260), RS-007 (p. 261).
- **Evidencia:**
  - No hay regla sobre si un Formulario con Inspecciones puede cambiar de **Equipo, Tipo de Formulario** o el **tipo de una Pregunta** (p. ej. de Numérica a Texto con Respuestas numéricas existentes). El diccionario permite el cambio físico.
  - La estructura (Proceso→Categoría→Negocio) no puede reubicarse: no existe flujo para mover un Equipo a otro Proceso; la única salida es crear uno nuevo e inactivar el anterior.
  - RN-028: *"No se permite editar una Inspección asociada a un Formulario actualmente INACTIVO"*. Como no hay versionamiento (OBS-005), la única forma de "reemplazar" un Formulario es inactivarlo y crear otro: **todas sus Inspecciones pasan a solo lectura**, incluso para corregir errores recientes.
- **Impacto:** riesgo de incoherencias históricas (RS-007: Formulario/Sede coherente con el Negocio del Equipo) y de bloqueos operativos.
- **Propuesta de solución:** definir una tabla de "campos inmutables una vez existan resultados" (Equipo, Tipo, tipo de Pregunta, Sede aplicada con Inspecciones); permitir reubicar un Equipo solo mediante acción controlada y auditada; y acotar RN-028 (p. ej. permitir corrección a roles autorizados con motivo, o solo bloquear *nuevas* Inspecciones y mantener edición de las existentes de los últimos N días).
- **Decisión solicitada:** lista de campos inmutables; si se permite reubicar Equipo/Proceso; alcance real de RN-028.

### OBS-007 · Media · Edición de datos históricos sin límite ni motivo

- **Ubicación:** 7.2.2 "Fecha y edición" (p. 260), CU-BC03-01 reglas de validación y CA-05, CU-CD-04 (págs. 65-70).
- **Evidencia:** se puede registrar y editar cualquier día anterior sin límite (*"No se establece límite de antigüedad de 30 días"*), con solo autorización y alcance vigente; el motivo de auditoría es opcional (3.5.3: `motivo` opcional).
- **Impacto:** cualquier editor puede modificar datos de meses atrás sin justificación; los cambios sobre datos ya reportados o usados en análisis (Data Lake) afectan la confiabilidad.
- **Propuesta de solución:** ventana de edición libre configurable (p. ej. N días) y, fuera de ella, motivo obligatorio y/o aprobación; marcar en reportes las Inspecciones editadas posteriormente.
- **Decisión solicitada:** ¿se mantiene la edición ilimitada? ¿se exige motivo?

### OBS-008 · Media · Rango de Especificación como "fallback" y límites por pares: reglas contradictorias

- **Ubicación:** 3.2.3 (p. 46, config_preguntas_numericas: *"Rango de Especificación puede actuar como fallback"*), 7.2.2 "Unidad y límites efectivos" (p. 259: *"los límites ausentes no se presuponen"*), 6.2.2 (valor_minimo/valor_maximo/especificacion_* nullable individualmente).
- **Evidencia:** "fallback" no se define (¿de qué?, ¿si falta el Rango de Valor se usa la Especificación?) y contradice "los límites ausentes no se presuponen". Se exige "par completo", pero cada columna es opcional por separado y no hay restricción que lo garantice; no se indica si se admiten **límites unilaterales** (p. ej. "temperatura máxima 85", sin mínimo).
- **Impacto:** comportamiento de validación indefinido en configuraciones parciales.
- **Propuesta de solución:** eliminar la palabra "fallback" o definirla; declarar explícitamente si se admiten límites unilaterales y, de no admitirse, agregar restricción (ambas columnas nulas o ambas informadas).
- **Decisión solicitada:** ¿límites unilaterales permitidos? ¿qué significa "fallback"?

### OBS-009 · Media · Unidad de medida por Sede sin conversión de los rangos

- **Ubicación:** RN-008 (p. 248), 3.2.3 config_preguntas_sedes, 7.2.2 "Unidad y límites efectivos".
- **Evidencia:** la Sede puede sustituir la Unidad y la Especificación, pero el Rango de Valor "no se configura por Sede" y permanece en la unidad general. 7.2.2 exige que la Especificación efectiva esté **contenida** en el Rango de Valor general: si la Sede cambia de unidad, la comparación mezcla unidades.
- **Impacto:** validación incorrecta o imposible; comparación de datos entre Sedes con unidades distintas en reportes/gráficos.
- **Propuesta de solución:** (a) no permitir cambio de unidad por Sede (solo de rangos), o (b) permitir cambio de unidad solo entre unidades convertibles y definir factor de conversión, o (c) permitir también Rango de Valor por Sede cuando cambie la unidad.
- **Decisión solicitada:** ¿es real la necesidad de unidades distintas por Sede? Si sí, regla de conversión.

### OBS-010 · Media · Código de variable: obligatoriedad contradictoria y unicidad global

- **Ubicación:** 7.2.1 "Código de variable" (p. 256), CU-BC02-01 FE-03 (p. 121), 6.2.2.3 ms_preguntas.
- **Evidencia:**
  - 7.2.1: *"No exigir código como condición de captura **cuando negocio aún no lo ha proporcionado**"*; CU-BC02-01 FE-03: el sistema *"también **impide guardar** una Pregunta de captura sin código"*; el diccionario declara la columna con `Obligatorio: No`.
  - La unicidad es **global** (entre todos los Formularios) y "no reutilizable".
- **Impacto:** no se sabe si se puede guardar una Pregunta sin código (migración inicial, carga masiva). La unicidad global impide usar el mismo código de variable en el mismo parámetro medido en distintos Equipos/Formularios, lo que dificulta analizar una misma variable en varios equipos o Sedes.
- **Propuesta de solución:** definir una única regla: ¿obligatorio en CU y opcional en BD durante la carga inicial? Evaluar unicidad **por Formulario** (más un código de "variable de negocio" compartida si se necesita comparabilidad entre equipos).
- **Decisión solicitada:** obligatoriedad real y alcance de la unicidad.

### OBS-011 · Media · Limpiar una Respuesta opcional: ¿se elimina la fila o se pone en NULL?

- **Ubicación:** 3.3.3 h_respuestas (p. 49: *"deja de existir como respuesta operativa vigente"*), 3.3.5 (*"Eliminación operativa… auditada como valor anterior → NULL"*), RN-024, CU-CD-05 (*"Registrar / modificar / **retirar** respuesta opcional"*), 3.5.4 (acciones de auditoría: CREAR, MODIFICAR, INACTIVAR, REACTIVAR, ASIGNAR, RETIRAR).
- **Evidencia:** se habla de eliminación operativa pero no se dice si la fila de h_respuestas se borra físicamente, ni qué acción de auditoría se usa (no existe ELIMINAR). Mientras tanto, otras reglas prohíben eliminar físicamente definiciones con Respuestas y la tabla se llama "h_" (histórico).
- **Impacto:** si se borra la fila, el valor anterior solo sobrevive en la auditoría (h_eventos_auditoria, 2000 caracteres), que "no es fuente del valor operativo".
- **Propuesta de solución:** borrado lógico (columna de estado o fila con valores NULL) o borrado físico con evento de auditoría obligatorio; agregar la acción de auditoría correspondiente al catálogo.
- **Decisión solicitada:** tipo de eliminación y acción de auditoría.

### OBS-012 · Media · "Opción múltiple" es en realidad de selección única

- **Ubicación:** 3.1.3 cat_tipos_pregunta (p. 42: OPCION_MULTIPLE), 3.2.3 config_preguntas_opciones (p. 46: *"Aunque existan múltiples opciones configuradas, una Respuesta selecciona una sola"*), 6.2.3 h_respuestas (una sola columna `config_preguntas_opciones_id`, UQ por Inspección+Pregunta).
- **Evidencia:** el nombre sugiere selección múltiple; el modelo solo soporta una opción.
- **Impacto:** confusión de usuarios y desarrolladores; si el negocio necesita varias opciones marcadas, el modelo no lo soporta.
- **Propuesta de solución:** renombrar a "Opción única" / "Lista de selección" (código `OPCION_UNICA`), o definir la selección múltiple con su estructura de datos si se requiere. Aprovechar para evitar el carácter "/" en el código `TITULO/DIVISION` (p. ej. `TITULO_DIVISION`).
- **Decisión solicitada:** ¿hay necesidad real de selección múltiple?

### OBS-013 · Media · Columna `decimales` y regla de decimales ambiguas

- **Ubicación:** 6.2.2.4 config_preguntas_numericas (`decimales smallint NOT NULL`, *"Entero no negativo… no autoriza capturar más de dos decimales"*), RN-DEC-001 (p. 252), 7.3.4 (p. 263), CU-BC03-01 paso 14.
- **Evidencia:** existe una configuración de precisión por pregunta, pero la regla global fija máximo dos decimales para todas; el dominio permite cualquier entero no negativo (p. ej. 5). RN-DEC-001 se redacta como *"Máximo dos cifras decimales; se aceptan cero o **una** cifra decimal"* (omite "dos").
- **Impacto:** no se sabe si `decimales` limita (0, 1 o 2) la captura de cada pregunta o es informativo.
- **Propuesta de solución:** definir que `decimales` ∈ {0, 1, 2} y que es el máximo aceptado por pregunta (con tope 2); corregir la redacción de RN-DEC-001 ("cero, una o dos cifras decimales") y agregar la restricción en el diccionario.
- **Decisión solicitada:** significado y rango de `decimales`.

### OBS-014 · Media · Zona horaria y reloj de referencia no definidos

- **Ubicación:** 7.2.2 (fecha futura/"hoy"), CU-BC03-01 pasos 6 y FE-06, 3.4.3 (vigencia de alcance "inclusiva por día completo"), 6.2.3/6.2.6 (datetime2 sin zona).
- **Evidencia:** no hay ninguna mención a zona horaria. "No se admiten fechas futuras" y "día completo" dependen de cuál "hoy" (servidor, dispositivo, Sede). si existen Sedes en husos distintos y la captura es offline, el resultado depende del reloj usado.
- **Impacto:** inconsistencia al validar fechas futuras, al evaluar vigencia de alcance y al ordenar acciones offline (ver OBS-002).
- **Propuesta de solución:** definir que `fecha_hora_inspeccion` es la hora local de la Sede (sin zona) y que "hoy" se calcula con la zona de la Sede en el servidor; definir tolerancia para dispositivos con reloj desfasado.
- **Decisión solicitada:** zona horaria oficial por Sede.

---

# B. Cobertura funcional (funciones o procesos que el modelo necesita y no se describen)

### OBS-015 · Alta · No existe caso de uso para mantener Sedes, la relación Negocio–Sede ni las Unidades de medida

- **Ubicación:** cap. 5 (CU de BC01: solo CU-BC01-01 Negocios, 04 Categorías, 05 Procesos, 06 Equipos, 08 Consulta); 3.1.3; 6.2.1 (ms_sedes, config_negocios_sedes, cat_unidades_medida, cat_estados, cat_tipos_formulario, cat_tipos_pregunta).
- **Evidencia:** las Sedes, la relación Negocio–Sede y las Unidades de medida son requisitos previos de los Formularios (CU-BC02-01 las consume y exige "relación Negocio/Sede vigente"), pero ningún caso de uso las crea, edita o inactiva. Tampoco aparecen en los mockups de 9.12/9.13 como administrables.
- **Impacto:** no hay forma funcional de dar de alta una Sede nueva (p. ej. CHD), asociarla a un Negocio ni crear una Unidad de medida; quedaría como carga manual en base de datos.
- **Propuesta de solución:** agregar CU (p. ej. CU-BC01-02 Gestionar Sedes y relación Negocio–Sede, CU-BC01-03 Gestionar Unidades de medida) o declarar formalmente que son datos de carga inicial/sincronizados y no administrables, indicando la fuente.
- **Decisión solicitada:** ¿se administran desde APUNTASA o vienen de otra fuente (SAP, carga)? (ver también OBS-016 y OBS-043: los "huecos" en la numeración de CU sugieren que fueron retirados).

### OBS-016 · Alta · Integración con SAP: campos definidos, proceso inexistente

- **Ubicación:** 3.1.3 (p. 39), 6.2.1 (`codigo_origen_sap`, `fecha_sincronizacion` en ms_negocios y ms_sedes; `codigo_origen_sap` en ms_equipos), CU-BC01-06 paso 4.
- **Evidencia:** solo CU-BC01-06 menciona SAP y únicamente para digitar el código del Equipo. No hay CU, flujo, regla ni requisito sobre **quién y cuándo sincroniza** con SAP, qué pasa ante diferencias, ni cómo se actualiza `fecha_sincronizacion` ("fecha de la última sincronización exitosa"). CU-BC01-01 (Negocios) no captura el código SAP. No hay unicidad declarada de `codigo_origen_sap`.
- **Impacto:** campos sin uso o con uso indefinido; riesgo de duplicados al enlazar con SAP.
- **Propuesta de solución:** especificar la integración (sentido, frecuencia, campos, reglas de conflicto, manejo de errores, quién la ejecuta) como CU/interacción, o retirar `fecha_sincronizacion` hasta que exista; definir unicidad de `codigo_origen_sap` cuando no es NULL.
- **Decisión solicitada:** alcance de la integración SAP en esta versión.

### OBS-017 · Alta · La "oportunidad del registro" y el seguimiento del llenado no están soportados

- **Ubicación:** 1.1.1/1.1.2 (págs. 10-11: *"evaluar la puntualidad y el cumplimiento de los registros"*), 1.1.3 (Resumen: *"apoyo al seguimiento del llenado"*), 1.2 (p. 15: *"cálculos de cumplimiento de parámetros y de oportunidad de registro"*), CU-BC03-01 reglas de validación (*"No se muestra porcentaje de completitud"*).
- **Evidencia:** el término solo aparece en el cap. 1. No existe en el modelo la **frecuencia esperada** por Formulario/Equipo/Sede, las **ventanas de captura**, ni un concepto de registro "tardío" o "faltante"; ningún CU lo calcula y una regla explícita prohíbe mostrar el porcentaje de completitud.
- **Impacto:** un objetivo de negocio declarado queda sin cobertura; o se descarta formalmente o requiere nuevas entidades.
- **Propuesta de solución:** decidir si es objetivo de esta versión. Si sí: definir frecuencia esperada (configurable), regla de "tardío/faltante" y CU de consulta; si no, retirar los textos del cap. 1 o marcarlos como "versión futura".
- **Decisión solicitada:** ¿entra en alcance? ¿cómo se mide la oportunidad?

### OBS-018 · Media · Migración de datos del sistema anterior no considerada

- **Ubicación:** 1.2.1, RN-033/RN-034 (Subproceso → Equipo), 6 (nota del 09/11: *"no ejecuta una migración de datos"*).
- **Evidencia:** no hay ninguna sección sobre carga inicial de Negocios, Equipos, Formularios, Preguntas ni sobre migración de resultados históricos de APUNTASA actual.
- **Impacto:** impacta cronograma, calidad de datos (códigos de variable obligatorios y únicos: OBS-010), mapeo Subproceso→Equipo y estrategia de puesta en producción.
- **Propuesta de solución:** agregar un anexo con: datos a migrar (maestros, formularios, histórico), reglas de mapeo, responsables y criterios de validación; indicar si el histórico se migra o se consulta en el sistema anterior.
- **Decisión solicitada:** estrategia de migración.

### OBS-019 · Media · Auditoría: solo se puede consultar cambios de maestros; hay eventos sin registro

- **Ubicación:** CU-BC05-02 (págs. 162-167), 3.5.2/3.5.4/3.5.5 (págs. 51-53), 3.4.5 (p. 51), 3.6.5 (p. 55).
- **Evidencia:**
  - El único CU de consulta de auditoría es de *"cambios de **maestros** desde la pestaña existente"*; no hay consulta de auditoría de Formularios/Preguntas, **modificaciones de Inspecciones/Respuestas** (lo más sensible) ni asignaciones de alcance, aunque BC05 los registra. No define filtros (*"no se inventan filtros que la pestaña no presenta"*), paginación ni exportación.
  - 3.4.5 menciona el evento *"Rechazo por ausencia de alcance vigente"* y 3.6.5 los rechazos de sincronización, pero BC05 (3.5.2) solo recibe cambios de BC01–BC04 y el catálogo de acciones no tiene acciones para ellos.
  - La referencia a la "pestaña existente" depende de un prototipo no incluido.
- **Impacto:** la trazabilidad se almacena pero no se puede consultar; un auditor no podría ver quién modificó una Inspección.
- **Propuesta de solución:** ampliar CU-BC05 (o crear CU-BC05-03) para consultar auditoría por tipo de objeto, usuario, fecha y objeto, con detalle valor anterior/nuevo; decidir si los rechazos (alcance/sincronización) se auditan y agregarlos al catálogo de acciones.
- **Decisión solicitada:** quién consulta qué auditoría y con qué filtros.

### OBS-020 · Media · Alcance de datos (BC04): reglas de administración incompletas

- **Ubicación:** CU-BC04-01 (págs. 156-162), 3.4.3, 7.2.1 "Vigencia de alcance", RN-018 a RN-021.
- **Evidencia:**
  - No se define **qué puede asignar un Administrador** (¿cualquier Negocio/Sede?, ¿solo los suyos?). Además CU-BC02-01 exige al Administrador de Formularios "alcance aplicable": no queda claro si un Administrador sin alcance sobre una Sede puede aplicar allí un Formulario.
  - Existe el evento "Retiro" pero el CU solo permite "modificar vigencia" (cerrar con Fecha Fin); no está claro si se puede editar el **inicio** de una vigencia ya usada (cambiaría retroactivamente quién tenía acceso).
  - Asignación individual: un usuario con 3 Sedes × 4 Tipos requiere 12 asignaciones; no hay asignación múltiple ni copia entre usuarios (FA-03.2 prohíbe copiar).
  - Las vigencias son por **día** y no se define el huso (OBS-014).
- **Impacto:** huecos en seguridad y en usabilidad de la administración.
- **Propuesta de solución:** definir una regla de delegación del Administrador de alcance; limitar la edición de vigencias iniciadas (solo cerrar con Fecha Fin); evaluar asignación múltiple (varios Tipos/Sedes en una sola operación).
- **Decisión solicitada:** reglas de delegación y de modificación de vigencias.

### OBS-021 · Media · Alta de Formularios a escala: sin copiar, clonar ni cargar masivamente

- **Ubicación:** CU-BC02-01 (págs. 118-128).
- **Evidencia:** el flujo crea Preguntas una a una; no hay "duplicar Formulario", plantilla ni importación (p. ej. desde Excel). La necesidad aparece en el cap. 1 (*"nuevas necesidades de planta no deberían requerir tickets"*) y en la carga inicial (OBS-018).
- **Impacto:** esfuerzo de configuración alto y propenso a errores; presión para cargar por BD.
- **Propuesta de solución:** agregar "Duplicar Formulario" (con nuevo Equipo/Sede) y, si procede, importación masiva validada.
- **Decisión solicitada:** ¿entra en esta versión?

---

# C. Sincronización offline

### OBS-022 · Alta · Una acción rechazada no tiene camino de resolución para el usuario

- **Ubicación:** CU-BC06-02 (págs. 167-173) pasos 9 y FE-03, CU-CD-05 FA-02, RN-028.
- **Evidencia:** una acción RECHAZADA queda en "Requiere revisión" con motivo, pero ningún flujo explica qué puede hacer el usuario: ¿corregir y reenviar?, ¿descartar?, ¿quién lo revisa? Caso concreto: el operador registra offline con el Formulario ACTIVO; mientras tanto el Formulario se inactiva (o cambia el alcance): RN-028 rechaza la acción y **los datos medidos quedan sin poder guardarse**. La acción también podría rechazarse por una nueva Pregunta obligatoria (OBS-005).
- **Impacto:** pérdida potencial de mediciones reales; ciclos de rechazo sin salida.
- **Propuesta de solución:** definir el flujo "Resolver acción rechazada": ver detalle, corregir y reenviar con nueva acción vinculada, o descartar con confirmación y motivo (auditado); definir tiempo máximo de conservación local; para formularios inactivados mientras había datos offline, regla de excepción (aceptar con marca).
- **Decisión solicitada:** acciones permitidas sobre un rechazo y política ante cambios de configuración durante el período offline.

### OBS-023 · Alta · Datos disponibles localmente, caducidad y seguridad del dispositivo no especificados

- **Ubicación:** CU-BC06-02 paso 1 (*"contexto y definición disponibles localmente"*), 7.3.6, 8.4.1 (p. 280).
- **Evidencia:** no se define: qué se precarga offline (¿qué Formularios, Sedes, estructura, alcance, datos de Inspecciones existentes?), con qué frecuencia se refresca, cuánto tiempo sin conexión es aceptable, qué ocurre si la sesión de Seguridad NOVA expira offline, si los datos locales se **cifran**, qué pasa al cerrar sesión con acciones pendientes, ni si varios usuarios comparten el dispositivo. No hay ninguna mención a cifrado ni tokens (el término no aparece en el documento).
- **Impacto:** riesgo de seguridad (datos operativos en dispositivos personales) y de datos desactualizados.
- **Propuesta de solución:** definir requisitos: conjunto offline por usuario, vigencia máxima, política de expiración de sesión, cifrado en reposo, borrado al cerrar sesión (si no hay pendientes), límite de acciones pendientes y bloqueo si se supera el período máximo.
- **Decisión solicitada:** requisitos de seguridad y ciclo de vida de los datos locales (en coordinación con Arquitectura y Seguridad NOVA).

---

# D. Requisitos no funcionales

### OBS-024 · Alta · Requisitos no funcionales sin ningún valor medible; contradicción con el cap. 1

- **Ubicación:** 8.4 (págs. 280-282), RNF-011 (p. 276), 1.1.3 (págs. 12-13: *"…sujetas a filtros y **límites de volumen/performance definidos**"*), 1.2.1 (*"dificultades de registro por conectividad o rendimiento"*).
- **Evidencia:** 8.4 afirma expresamente que *"No se fija una cifra de tiempo de respuesta, volumetría, concurrencia, disponibilidad o SLA"* ni tamaño de página, plazo de purga/retención, respaldo o recuperación. Sin embargo, el cap. 1 indica que los límites de volumen/performance están "definidos" y la problemática del sistema actual es precisamente el rendimiento y la conectividad.
- **Impacto:** Arquitectura y QA no tienen criterios para dimensionar ni para aceptar pruebas de rendimiento; no se puede validar RNF-011.
- **Propuesta de solución:** definir como mínimo: usuarios concurrentes esperados (pico por turno/hora), volumen (formularios × preguntas × horas × días × plantas), tiempos objetivo de guardado y consultas, tiempo máximo de exportación y tamaño máximo (filas) por descarga, retención/archivo del histórico, disponibilidad objetivo y ventana de sincronización offline. Si aún no existen, registrar valores provisionales a validar en pruebas.
- **Decisión solicitada:** valores o rangos objetivo; corregir la frase del cap. 1.

---

# E. Modelo de datos

### OBS-025 · Alta · Doble referencia de usuario en 15 de las 24 tablas y contrato de identidad sin definir

- **Ubicación:** 6.2.1–6.2.5 (columnas `usuario_actualizo_id` y `creado_por/actualizado_por/autorizado_por`), 6.3.3 (p. 245: *"su equivalencia con actualizado_por y su contrato de identidad deben verificarse"*), 7.2 (p. 255).
- **Evidencia:** 15 tablas (ms_negocios, ms_sedes, config_negocios_sedes, ms_categorias_proceso, ms_procesos, ms_equipos, ms_formularios, config_formularios_sedes, ms_preguntas, config_preguntas_numericas, config_preguntas_sedes, config_preguntas_opciones, h_inspecciones, h_respuestas, config_usuarios_alcances) contienen **dos columnas que representan lo mismo**: `usuario_actualizo_id bigint` y `actualizado_por varchar(100)`. Las otras 9 no tienen `usuario_actualizo_id`; no existe `usuario_creo_id`. Además se mezclan tipos de identificador de usuario: `bigint` (usuario_id, usuario_actor_id, usuario_registro_id, usuario_actualizo_id) y `varchar(100)` (creado_por, actualizado_por, autorizado_por). En h_inspecciones coexisten `usuario_registro_id` y `creado_por` para el mismo hecho.
- **Impacto:** datos duplicados y potencialmente divergentes; imposible cruzar usuarios entre tablas con tipos distintos; el propio documento reconoce que está pendiente de verificación.
- **Propuesta de solución:** adoptar un único identificador de usuario con un solo tipo (el que provea Seguridad NOVA), retirar `usuario_actualizo_id` (o `actualizado_por`) y `usuario_registro_id` donde sea redundante, y confirmar con Seguridad NOVA el tipo y formato del ID.
- **Decisión solicitada:** columna vigente, tipo único del ID de usuario y tablas que realmente requieren cada campo.

### OBS-026 · Media · `autorizado_por NOT NULL` y la directriz de auditoría aún no aprobada

- **Ubicación:** 6 intro (págs. 173-174), 7.2 (p. 255), 6.3.3.
- **Evidencia:** `autorizado_por` es obligatoria en las 24 tablas (incluidas catálogos, tablas históricas y las propias tablas de auditoría); cuando no hay autorización se copia `creado_por`, aunque *"esta asignación no representa una aprobación efectiva"*. Se reconoce que la representación de una autorización **pendiente** sigue sin resolver (*"Arquitectura y DBA deben resolver…"*) y que la directriz NOVA-DIR-MD-001 V1.2 **no tiene aprobación institucional**. Tampoco tienen sentido `actualizado_por`/`autorizado_por` en tablas de solo-inserción (h_operaciones_auditoria, h_eventos_auditoria, h_acciones_sincronizacion).
- **Impacto:** dato semánticamente falso (autorizador = creador) en toda la base; una decisión aún provisional queda embebida en las 24 tablas.
- **Propuesta de solución:** hacer `autorizado_por`/`fecha_autorizo` NULL cuando no hay autorización; limitar `actualizado_por`/`fecha_actualizacion` a tablas actualizables; congelar este punto solo cuando la directriz esté aprobada.
- **Decisión solicitada:** confirmar vigencia de NOVA-DIR-MD-001 V1.2 y regla para tablas inmutables.

### OBS-027 · Alta · Reglas de unicidad críticas que el modelo físico no puede garantizar por sí solo

- **Ubicación:** RN-038/RN-039/RS-017 (págs. 252, 261), RS-010, 6.2.2.1 (UQ de ms_formularios), 6.2.2.3 (UQ codigo_variable), 6.2.4.1 (alcances), 6.3.4 (p. 245-246), 7.2.1 (p. 256).
- **Evidencia:**
  - *Un solo Formulario ACTIVO por Equipo + Negocio/Sede + Tipo* involucra tres tablas (ms_formularios, config_formularios_sedes, config_negocios_sedes); el documento admite que *"la UK … no sustituye… la validación"* y delega a "servicio/backend o estrategia física".
  - *No solapamiento de alcances* (RS-010) solo tiene un índice de búsqueda; no hay restricción física.
  - El índice único de ms_formularios (Equipo+Tipo+Nombre) aplica *"únicamente para estado ACTIVO; resolver por catálogo, no asumir ID numérico"*: un índice filtrado no puede resolver el estado por consulta al catálogo.
  - `codigo_variable`: el diccionario dice UNIQUE filtrado (*"Implementación DBA"*) y 7.2.1 dice que no se convierte *"el índice no UNIQUE en un constraint físico"*: contradicción.
  - 7.3.3 exige que la unicidad se mantenga *"ante solicitudes concurrentes y reintentos"*.
- **Impacto:** condiciones de carrera permitirían dos Formularios activos o alcances superpuestos; la regla de negocio más sensible (resolución unívoca del Formulario) queda sin garantía.
- **Propuesta de solución:** documentar un mecanismo concreto y seguro para concurrencia (p. ej. bloqueo/serialización por clave de negocio al guardar o activar; columna derivada de estado "activo" para el índice filtrado) y aclarar que `codigo_variable` es UNIQUE filtrado (corregir 7.2.1).
- **Decisión solicitada:** aprobar la estrategia (en conjunto con Arquitectura/DBA).

### OBS-028 · Media · Dos reglas de unicidad de Formulario distintas

- **Ubicación:** 3.2.3 (p. 45: *"solo puede existir un Formulario ACTIVO para… Equipo + Tipo + **Nombre**"*), RN-038 (Equipo + **Negocio/Sede** + Tipo), 6.2.2.1.
- **Evidencia:** son criterios diferentes: el primero evita nombres duplicados y el segundo la ambigüedad de captura; el primero es el único con respaldo físico. Dos Formularios activos del mismo Equipo y Tipo con **nombres distintos** pasan la restricción física, y RN-038 solo los permite si están en Sedes disjuntas.
- **Impacto:** la unicidad física da una falsa sensación de cumplir RN-038.
- **Propuesta de solución:** documentar ambas reglas por separado (una como restricción de nombre, la otra como regla de aplicabilidad con su mecanismo de OBS-027) y quitar la mención a "Nombre" en la regla de captura.

### OBS-029 · Media · h_respuestas no restringe la coherencia entre los tres campos de valor

- **Ubicación:** 6.2.3.2 h_respuestas (valor_numerico, valor_texto, config_preguntas_opciones_id, todos nullable), 7.2.1 "Naturaleza de Respuesta" (p. 258), RS-004/005/006.
- **Evidencia:** se exige informar solo el valor del tipo correspondiente, pero ninguna columna es obligatoria y no hay restricción (solo una de las tres informada, según el tipo de Pregunta). La verificación recae en servicio.
- **Impacto:** posibles filas vacías o con varios valores si se omite la validación (p. ej. en sincronización offline o cargas).
- **Propuesta de solución:** declarar como restricción "exactamente un valor informado" y/o incluir en el diccionario una columna de tipo; mantener la validación de servicio como complemento.

### OBS-030 · Media · h_acciones_sincronizacion: orden, contenido y valores sin catálogo

- **Ubicación:** 6.2.6.1, 3.6.3 (p. 54).
- **Evidencia:** `tipo_accion varchar(50)` y `resultado varchar(30)` son texto libre; no se enumeran los tipos de acción (crear Inspección, modificar Respuesta, retirar Respuesta…), no se guarda el contenido de la acción (solo el resultado), no hay secuencia/orden ni referencia a la versión, y los estados mencionados en otros capítulos (CONFLICTO, etc., ver OBS-001) no existen. `accion_id` es único global, no por dispositivo/usuario.
- **Impacto:** diagnóstico limitado de rechazos; imposible reconstruir qué se intentó aplicar; ambigüedad de valores permitidos.
- **Propuesta de solución:** definir catálogos o lista cerrada con restricción para `tipo_accion` y `resultado`; decidir si se conserva el contenido recibido (p. ej. JSON) para auditoría de rechazos; agregar secuencia/versión (OBS-002).

### OBS-031 · Media · Datos semilla de catálogos no definidos

- **Ubicación:** 3.1.3, 6.2.1 (cat_estados, cat_tipos_formulario, cat_tipos_pregunta, cat_unidades_medida), 6.2.5 (cat_acciones_auditoria, cat_tipos_objeto_auditoria), 3.5.4.
- **Evidencia:** el documento exige códigos *estables* y "resolver por catálogo, no asumir ID numérico", pero no entrega los **códigos** de: estados (ACTIVO/INACTIVO), Tipos de Formulario (CTP, CTQ, Pruebas, Reg. PROD — sin código técnico para "Reg. PROD."), Tipos de objeto de auditoría (no se enumeran), Unidades de medida iniciales (nombre/nomenclatura) y acciones de auditoría más allá de la lista 3.5.4.
- **Impacto:** Desarrollo y DBA no pueden sembrar datos ni escribir validaciones por código.
- **Propuesta de solución:** agregar un anexo "Datos maestros iniciales" con código, nombre y descripción de cada catálogo (incluido el código de `Reg. PROD.` sin punto/espacio).

### OBS-032 · Baja · Fechas redundantes y tipos temporales mezclados

- **Ubicación:** 6.2.3 (h_inspecciones), 6.2.6 (h_acciones_sincronizacion), 6.3.3.
- **Evidencia:** h_inspecciones tiene `fecha_creacion` (datetime) y `fecha_creacion_servidor` (datetime2) con igual significado; h_acciones_sincronizacion tiene `fecha_creacion` y `fecha_recepcion_servidor`. La auditoría usa `datetime` mientras los campos funcionales usan `datetime2` y `date`.
- **Propuesta de solución:** unificar el tipo temporal (preferible `datetime2`) y eliminar la fecha redundante o definir su diferencia.

### OBS-033 · Baja · Sin unicidad para nombres de Negocio, Sede, Formulario (histórico), Pregunta ni para `codigo_origen_sap`

- **Ubicación:** 6.2.1.2/6.2.1.3 (ms_negocios, ms_sedes), 3.1.3.
- **Evidencia:** Categoría, Proceso y Equipo tienen unicidad de nombre por padre; Negocio y Sede no, y `codigo_origen_sap` tampoco.
- **Impacto:** duplicados accidentales de Sedes/Negocios.
- **Propuesta de solución:** definir unicidad de nombre de Negocio y de Sede, y de `codigo_origen_sap` cuando no es NULL, o documentar por qué no.

### OBS-034 · Baja · Prefijo "h_" en tablas que se actualizan en sitio

- **Ubicación:** 6.2.3 (h_inspecciones, h_respuestas).
- **Evidencia:** el prefijo "h" sugiere histórico/inmutable, pero estas tablas se modifican (edición de Inspecciones y Respuestas). Las tablas de auditoría sí son de solo-inserción.
- **Propuesta de solución:** confirmar el estándar de nomenclatura con DBA/Arquitectura o renombrar.

---

# F. Reportes, exportación y gráficos

### OBS-035 · Media · Reportes y exportación: formato y límites sin definir

- **Ubicación:** CU-BC03-03 (págs. 144-150), 8.3.6 (p. 280), RNF-010/011.
- **Evidencia:**
  - Solo se exporta *"Descargar Excel"*; no se indica formato (XLS/XLSX/CSV) ni se menciona fuera de este CU. Excel tiene un máximo de filas por hoja y 8.3.6 exige exportar **todas** las coincidencias; no hay rango máximo de fechas.
  - La tabla muestra *Atributo y Valor*; no incluye la **Unidad** (que puede variar por Sede, OBS-009) ni el estado "fuera de especificación" (OBS-003).
  - *"Actualizar registros"* se describe como volver a consultar, pero el actor indica que **requiere autorización de Administrador o Editor** (a diferencia de consultar/descargar): no se explica por qué un refresco necesita permiso distinto.
  - No hay requisito de que las exportaciones queden auditadas (datos sensibles).
- **Propuesta de solución:** fijar formato y límite (o partición por archivo), rango máximo de fechas, incluir columna Unidad/Especificación, aclarar "Actualizar" (o eliminarlo) y decidir si se audita la exportación.

### OBS-036 · Media · Gráficos de Control: definiciones estadísticas ambiguas

- **Ubicación:** RN-GRF-001 a 006 (p. 253), 7.3.5 (págs. 263-264), CU-BC03-04 (págs. 150-156), mockup 9.2.
- **Evidencia:**
  - La media y la desviación se calculan **con los datos del propio período filtrado** y se citan funciones de Excel (*AVERAGE, STDEVA*). STDEVA trata texto/valores lógicos como datos; para valores solo numéricos equivale a la desviación muestral (n−1), por lo que conviene definir la fórmula en términos matemáticos (ya se hace en 7.3.5) y no depender de una función de hoja de cálculo.
  - RN-GRF-003/004 describen "A=media+1σ; B=media+2σ; C=media+3σ" (líneas), mientras 7.3.5 define los **Segmentos** A, B, C con límite inferior y superior (μ−s a μ+s, etc.), es decir, intervalos anidados; no queda claro si los segmentos son bandas separadas o intervalos acumulativos.
  - El coeficiente de variación se calcula (CU paso 7, 7.3.5) pero no hay regla RN-GRF ni se indica que se muestre en la gráfica.
  - No se indica si la gráfica muestra también los **límites de especificación** configurados (lo habitual en un gráfico de control), ni el tipo de gráfica.
  - El mockup incluye un botón *"Generar gráficos"* que el flujo del CU no contempla.
  - No hay límite de período ni de cantidad de puntos.
- **Propuesta de solución:** definir con fórmulas explícitas los límites y la forma de cada segmento; indicar si se grafican líneas de especificación; decidir si el CV se muestra; alinear mockup y CU; fijar rango máximo de fechas.

---

# G. Seguridad y roles

### OBS-037 · Media · Roles y capacidades usados en los CU sin definición ni matriz

- **Ubicación:** CU-BC03-01/02/03/04, CU-BC06-02 (actores "Administrador, Editor o Visualizador"), CU-BC01/02/04/05 (actor "Administrador con autorización de Gestión de Servicios / de Formularios / Configurar Accesos"), 1.1.3 (Roles fuera de alcance), RN-021.
- **Evidencia:** los CU nombran roles (Administrador, Editor, Visualizador) y capacidades ("Gestión de Servicios", "Gestión de Formularios", "Configurar Accesos"), pero el documento dice que roles/permisos son de Seguridad NOVA y no se entrega la lista de **permisos** concretos que APUNTASA requiere de Seguridad NOVA. El campo "Capacidad específica indicada para el actor" de la sección 10 de cada CU es genérico y no indica ninguna capacidad.
- **Impacto:** Desarrollo no puede cablear la autorización ni coordinar el alta de permisos con Seguridad NOVA.
- **Propuesta de solución:** agregar una **matriz capacidad × acción × CU** (p. ej. `APUNTASA.Formularios.Editar`) y la correspondencia propuesta con los roles; indicar para cada CU qué permiso exige y si es por acción (ver, crear, editar, exportar).
- **Decisión solicitada:** lista de permisos y su gobierno con Seguridad NOVA.

---

# H. Calidad y consistencia del documento

### OBS-038 · Media · Texto de plantilla genérico en los casos de uso

- **Ubicación:** secciones 8 (Disparador), 10, 11 y 17 de la mayoría de los CU del cap. 5; flujos de excepción de operación no confirmada.
- **Evidencia:**
  - El disparador repite *"El Usuario accede a X y solicita [nombre del CU]"* (p. ej. CU-BC03-01, CU-BC06-02, CU-BC05-02).
  - La tabla de mensajes (sec. 17) contiene los mismos textos en CU a los que no aplican (p. ej. "Consulta completada sin coincidencias" en CU-BC06-02, que no es una consulta).
  - CU-BC05-02 (solo lectura) incluye FE-02 *"…no se obtiene confirmación de **consultar**… se recupera su situación **antes de repetirlo [un guardado]**… sin crear otra identidad"*.
  - La precondición de alcance "por Negocio/Sede y Tipo" aparece también en CU de maestros (CU-BC01-xx), CU-BC05-02 y CU-BC01-08, donde el alcance por Tipo no aplica.
  - CU-CD-05: el disparador es solo manual (*"solicita sincronizar"*), pero el paso 1 y CU-BC06-02 describen sincronización **automática** al recuperar conexión.
  - CU-BC03-01: la entrada incluye *"Categoría opcional como filtro"* pero el flujo (pasos 2-5) no incluye la selección de Categoría.
- **Impacto:** los criterios de aceptación no son directamente verificables; riesgo de que QA pruebe comportamientos que no existen.
- **Propuesta de solución:** revisar cada CU para eliminar texto genérico y dejar solo mensajes, disparadores y excepciones propios.

### OBS-039 · Media · Reglas duplicadas, taxonomía de códigos heterogénea y columna "Criticidad" vacía

- **Ubicación:** 7.1 (págs. 248-254), 7.2.3 (p. 261), 7.4.
- **Evidencia:**
  - Coexisten esquemas de codificación: RN-001..040, RN-DEC-, RN-GRF-, RN-VAL-, RN-FOR-, RN-DAT-, RN-SEG-, más RS-001..017; varias reglas son iguales o solapadas: RN-003 = RN-004 (Tipos de Formulario catálogo transversal), RN-005 ≈ RN-031 (Formulario ↔ Equipo/Tipo), RN-SEG-002 ≈ RS-003 ≈ parte de RN-020, RN-VAL-002 ≈ RN-DEC-002, RS-013 ≈ RN-037..039.
  - La columna **Criticidad** de 7.1 contiene "—" en las 56 reglas; 8.3 indica que no se asignan niveles de severidad.
  - RN-033/RN-034 (mapear "Subproceso" a Equipo / no crear ms_subproceso) y RN-018 son decisiones de diseño o descripciones de pantalla más que reglas de negocio; RN-DAT-001 incluye datos de ejemplo (Pucusana pertenece a Omega; Separadora/Centrífuga/Pulidora) que corresponden a datos maestros.
- **Impacto:** el mismo requisito se implementa o prueba varias veces; reglas citadas con códigos distintos.
- **Propuesta de solución:** consolidar duplicados con un único ID, unificar la nomenclatura, eliminar o poblar la columna Criticidad, y mover ejemplos de datos al anexo de datos maestros.

### OBS-040 · Baja · El mismo párrafo normativo está repetido en 7 lugares

- **Ubicación:** texto *"Cuando ambos rangos están configurados, la Especificación efectiva debe estar contenida en el Rango de Valor general… no modifica el Rango de Valor general"* en: 2.2 (glosario), 3.2.4, CU-BC02-01 sec. 16, CU-BC03-01 sec. 16, 6.3.4, 7.2.2 y 7.3.4.
- **Impacto:** al corregirse OBS-003/008/009 habrá que editar siete lugares; riesgo de que queden versiones diferentes.
- **Propuesta de solución:** dejar el texto completo en 7.3.4 y referenciarlo desde los demás.

### OBS-041 · Baja · Redacciones "negativas" que arrastran decisiones previas

- **Ubicación:** 5.0 (p. 86), 7.2.2 (p. 260), CU-BC03-01 sec. 16 y CA-05, CU-CD-04 (*"No se aplica una restricción de antigüedad de 30 días"*), CU-BC02-01 sec. 16 (*"Los campos o controles retirados no forman parte de la configuración vigente"*), CU-BC03-01 (*"No se muestra porcentaje de completitud"*).
- **Evidencia:** son declaraciones sobre algo que ya no existe en la versión (30 días, campos retirados, porcentaje) y que un lector nuevo no puede interpretar.
- **Propuesta de solución:** reemplazar por la regla positiva vigente ("la edición no tiene límite de antigüedad") o eliminar y mover a un historial de cambios del documento.

### OBS-042 · Media · Terminología inconsistente

- **Ubicación:** 2.2 (glosario), cap. 5, cap. 9.
- **Evidencia:**
  - La pantalla se llama **"Gestión de Servicios"** / "Estructura Maestra" (CU-BC01, CU-BC05, mockups 9.12–9.14), pero el dominio se llama "Estructura Operativa" y "Servicio" no está en el glosario.
  - Se alternan "Planta/Sede/Centro", "Hora real", "Hora operativa", "Fecha/Hora operacional", "Fecha operacional"; "Pregunta/variable/atributo/campo" ("Atributo" en el reporte); "Tipo o Formulario" y "Formulario o Tipo aplicable" en filtros de reportes y gráficos frente a RN-017 (*"se selecciona Tipo, no Nombre"*).
  - "Opción múltiple" (ver OBS-012).
- **Propuesta de solución:** unificar los nombres de vistas con los del dominio o agregarlos al glosario; fijar un término para cada concepto (Hora operativa, Pregunta, etc.).

### OBS-043 · Baja · Numeración de casos de uso con huecos sin explicación

- **Ubicación:** cap. 4 y 5.
- **Evidencia:** existen CU-BC01-01, 04, 05, 06, 08; CU-BC03-01..04; CU-BC05-02; CU-BC06-02; CU-CD-03..07. Faltan CU-BC01-02, 03 y 07, CU-BC05-01, CU-BC06-01 y CU-CD-01 y 02.
- **Impacto:** no se sabe si fueron retirados, fusionados o están pendientes (relacionado con OBS-015, p. ej. Sedes y Unidades de medida podrían ser CU-BC01-02/03/07).
- **Propuesta de solución:** indicar en el documento el estado de los CU faltantes (retirado/diferido/fusionado en X) o renumerar.

### OBS-044 · Baja · Diagramas y mockups: fuentes no entregadas y carácter no vinculante

- **Ubicación:** sec. 23 de cada CU (*"Diagrama asociado: CU-xxx.puml, carpeta Capitulo_x"*), cap. 9 (p. 282).
- **Evidencia:** los diagramas de secuencia/ER del PDF son imágenes de baja resolución, con texto ilegible a tamaño normal; los `.puml` citados no se adjuntan. El cap. 9 indica que los textos entre corchetes no son mensajes aprobados ni la distribución, funciones nuevas.
- **Impacto:** el equipo de desarrollo no puede leer en detalle los diagramas ni hay textos de interfaz aprobados.
- **Propuesta de solución:** entregar los archivos `.puml`/ER fuente y los diseños de UI (prototipo) en alta resolución, junto con el catálogo de textos y mensajes aprobados.

---

## 5. Anexo — Matriz resumen de observaciones

| ID | Severidad | Área | Observación |
|---|---|---|---|
| OBS-001 | Alta | A | Política de resolución de conflictos offline contradictoria |
| OBS-002 | Alta | A | "Última modificación realizada" no tiene soporte de datos ni fuente de tiempo confiable |
| OBS-003 | Alta | A | El Rango de Especificación bloquea el guardado |
| OBS-004 | Alta | A | Granularidad de la Hora: "horaria" vs. "minutos reales" y clave única de la Inspección |
| OBS-005 | Alta | A | Sin versionamiento ni "foto" de la configuración, pero se exige interpretar el histórico |
| OBS-006 | Alta | A | Cambios estructurales sobre elementos con resultados no están definidos (y RN-028 los vuelve irreversibles) |
| OBS-007 | Media | A | Edición de datos históricos sin límite ni motivo |
| OBS-008 | Media | A | Rango de Especificación como "fallback" y límites por pares: reglas contradictorias |
| OBS-009 | Media | A | Unidad de medida por Sede sin conversión de los rangos |
| OBS-010 | Media | A | Código de variable: obligatoriedad contradictoria y unicidad global |
| OBS-011 | Media | A | Limpiar una Respuesta opcional: ¿se elimina la fila o se pone en NULL? |
| OBS-012 | Media | A | "Opción múltiple" es en realidad de selección única |
| OBS-013 | Media | A | Columna `decimales` y regla de decimales ambiguas |
| OBS-014 | Media | A | Zona horaria y reloj de referencia no definidos |
| OBS-015 | Alta | B | No existe caso de uso para mantener Sedes, la relación Negocio–Sede ni las Unidades de medida |
| OBS-016 | Alta | B | Integración con SAP: campos definidos, proceso inexistente |
| OBS-017 | Alta | B | La "oportunidad del registro" y el seguimiento del llenado no están soportados |
| OBS-018 | Media | B | Migración de datos del sistema anterior no considerada |
| OBS-019 | Media | B | Auditoría: solo se puede consultar cambios de maestros; hay eventos sin registro |
| OBS-020 | Media | B | Alcance de datos (BC04): reglas de administración incompletas |
| OBS-021 | Media | B | Alta de Formularios a escala: sin copiar, clonar ni cargar masivamente |
| OBS-022 | Alta | C | Una acción rechazada no tiene camino de resolución para el usuario |
| OBS-023 | Alta | C | Datos disponibles localmente, caducidad y seguridad del dispositivo no especificados |
| OBS-024 | Alta | D | Requisitos no funcionales sin ningún valor medible; contradicción con el cap. 1 |
| OBS-025 | Alta | E | Doble referencia de usuario en 15 de las 24 tablas y contrato de identidad sin definir |
| OBS-026 | Media | E | `autorizado_por NOT NULL` y la directriz de auditoría aún no aprobada |
| OBS-027 | Alta | E | Reglas de unicidad críticas que el modelo físico no puede garantizar por sí solo |
| OBS-028 | Media | E | Dos reglas de unicidad de Formulario distintas |
| OBS-029 | Media | E | h_respuestas no restringe la coherencia entre los tres campos de valor |
| OBS-030 | Media | E | h_acciones_sincronizacion: orden, contenido y valores sin catálogo |
| OBS-031 | Media | E | Datos semilla de catálogos no definidos |
| OBS-032 | Baja | E | Fechas redundantes y tipos temporales mezclados |
| OBS-033 | Baja | E | Sin unicidad para nombres de Negocio, Sede, Formulario (histórico), Pregunta ni para `codigo_origen_sap` |
| OBS-034 | Baja | E | Prefijo "h_" en tablas que se actualizan en sitio |
| OBS-035 | Media | F | Reportes y exportación: formato y límites sin definir |
| OBS-036 | Media | F | Gráficos de Control: definiciones estadísticas ambiguas |
| OBS-037 | Media | G | Roles y capacidades usados en los CU sin definición ni matriz |
| OBS-038 | Media | H | Texto de plantilla genérico en los casos de uso |
| OBS-039 | Media | H | Reglas duplicadas, taxonomía de códigos heterogénea y columna "Criticidad" vacía |
| OBS-040 | Baja | H | El mismo párrafo normativo está repetido en 7 lugares |
| OBS-041 | Baja | H | Redacciones "negativas" que arrastran decisiones previas |
| OBS-042 | Media | H | Terminología inconsistente |
| OBS-043 | Baja | H | Numeración de casos de uso con huecos sin explicación |
| OBS-044 | Baja | H | Diagramas y mockups: fuentes no entregadas y carácter no vinculante |

## 6. Próximos pasos sugeridos

1. Sesión de trabajo Funcional–Desarrollo–Arquitectura–DBA para resolver las observaciones **Altas** (en el orden de "Decisiones prioritarias").
2. El equipo funcional publica una versión **V4.2** del documento con las correcciones y un historial de cambios que referencie cada OBS.
3. Desarrollo actualiza su especificación derivada y revalida las verificaciones automáticas de consistencia (sección 3) sobre la nueva versión.
