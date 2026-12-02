---
titulo: "7.1 Matriz consolidada de reglas"
tipo: reglas
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 269-282
---
# 7.1 Matriz consolidada de reglas

## 7.1. Matriz Consolidada de Reglas

El BC indicado administra o aplica la regla. Cuando participan varios contextos, la coordinación se realiza conforme al Capítulo 4. Las referencias de CU conservan los códigos existentes y se desarrollan nominalmente en 7.4. 

|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-001|BC01|La jerarquía operativa es Negocio →<br>Categoría de Proceso → Proceso →<br>Equipo.|cat_negocios, Sedes<br>(referencia externa),<br>config_negocios_sedes,<br>ms_categorias_proceso,<br>ms_procesos,<br>ms_equipos|CU-BC01-01, CU-BC01-<br>04, CU-BC01-05, CU-<br>BC01-06|Estructura|
|RN-002|BC01|Sede se relaciona con Negocio y no<br>constituye padre de Categoría.|cat_negocios, Sedes<br>(referencia externa),<br>config_negocios_sedes,<br>ms_categorias_proceso|CU-BC01-08, CU-BC02-<br>01|Estructura|
|RN-003|BC01,<br>BC02|Referencia del catálogo de Tipos de<br>Formulario: los códigos y denominaciones<br>iniciales se definen en 5.0.3 y 6.2.1.8. La<br>independencia estructural de ese catálogo<br>se rige por RN-004.|cat_tipos_formulario|CU-BC01-08, CU-BC02-<br>01|Referencia de<br>catálogo|
|RN-004|BC01,<br>BC02|Los Tipos de Formulario constituyen un<br>catálogo transversal.|cat_tipos_formulario|CU-BC01-08, CU-BC02-<br>01|Catálogo|
|RN-005|BC02|Un Formulario se relaciona con Equipo y<br>Tipo de Formulario.|ms_formularios,<br>ms_equipos,<br>cat_tipos_formulario|CU-BC02-01|Asociación|
|RN-006|BC02|La aplicación a Sede se administra<br>mediante Formulario/Sede.|config_formularios_sede<br>s,<br>config_negocios_sedes|CU-BC02-01|Aplicabilidad|
|RN-007|BC02|Valor es obligatorio e inclusivo para<br>Preguntas numéricas; Especificación<br>es opcional como par completo<br>inclusivo contenido en Valor. Mínimo ≤<br>máximo; decimales admite 0, 1 o 2.|config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Validación<br>numérica|

<!-- pdf p.270 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-008|BC02|La Unidad es general por Pregunta y<br>común a todas las Sedes; no admite<br>particularidad. Solo se modifica antes<br>de la primera Respuesta en cualquier<br>Sede, con auditoría y sin conversiones<br>automáticas.|config_preguntas_numeri<br>cas,<br>config_preguntas_sedes,<br>cat_unidades_medida|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Configuración|
|RN-009|BC02|Una Pregunta puede ocultarse por Sede.|config_preguntas_sedes,<br>ms_preguntas|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Visibilidad|
|RN-010|BC03|Una Inspección es única por<br>Formulario/Sede + Fecha/Hora en<br>America/Lima, normalizada al minuto<br>con segundosyfracciones cero.|h_inspecciones,<br>h_respuestas,<br>config_formularios_sede<br>s|CU-CD-03, CU-CD-04,<br>CU-BC03-01, CU-CD-<br>05, CU-BC06-02|Unicidad<br>temporal|
|RN-011|BC03|Navegar entre Horas no crea ni modifica<br>Inspecciones.|h_inspecciones|CU-BC03-01|Persistencia|
|RN-012|BC03|La misma estructura de Formulario se<br>mantiene al navegar entre las Horas del<br>mismo contexto y Tipo de Formulario.|ms_formularios,<br>ms_preguntas,<br>config_formularios_sede<br>s|CU-BC03-01|Consistencia|
|RN-013|BC03|Los valores guardados se mantienen por<br>Hora.|h_inspecciones,<br>h_respuestas|CU-BC03-01, CU-BC03-<br>02|Independencia|
|RN-014|BC03|Los valores guardados se mantienen por<br>Fecha.|h_inspecciones,<br>h_respuestas|CU-BC03-01, CU-BC03-<br>02|Independencia|
|RN-015|BC03|Nueva Inspección agrega una Hora nueva<br>y utiliza la misma estructura de Formulario<br>seleccionada.|h_inspecciones,<br>h_respuestas,<br>config_formularios_sede<br>s|CU-BC03-01|Registro|
|RN-016|BC03|El Resumen debe mostrar la Hora real, no<br>etiquetas ficticias Hora01/Hora02.|h_inspecciones,<br>h_respuestas|CU-BC03-02|Presentación|

<!-- pdf p.271 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-017|BC02,<br>BC03|En Ingreso de Resultados se selecciona<br>Tipo de Formulario, no Nombre de<br>Formulario.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario|CU-BC03-01|Selección|
|RN-018|BC04|Configurar Accesos contiene únicamente<br>Negocio → Planta/Sede → Tipo de<br>Formulario.|config_usuarios_alcance<br>s,<br>config_negocios_sedes,<br>cat_tipos_formulario|CU-BC04-01|Alcance|
|RN-019|BC01,<br>BC04|El Tipo de Formulario del alcance proviene<br>del catálogo transversal y no depende de<br>un Proceso para existir.|cat_tipos_formulario,<br>config_usuarios_alcance<br>s|CU-BC04-01, CU-BC01-<br>08|Alcance|
|RN-020|BC04|Seguridad NOVA determina capacidades;<br>APUNTASA determina alcance de datos.|config_usuarios_alcance<br>s|CU-BC04-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-06,<br>CU-BC03-03, CU-CD-<br>07, CU-BC03-04, CU-<br>CD-05, CU-BC06-02|Autorización y<br>alcance|
|RN-021|BC04|No se crean Roles por<br>CTP/CTQ/Pruebas/Reg. PROD. para<br>resolver alcance.|config_usuarios_alcance<br>s|CU-BC04-01|Separación de<br>responsabilidade<br>s|
|RN-022|BC03|El valor numérico 0 es una medición; se<br>admite si cumple Valor y las demás<br>validaciones. Estar fuera de Especificación<br>produce la advertencia de RN-027, sin<br>convertir cero en ausencia.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación<br>numérica|
|RN-023|BC03|Texto obligatorio vacío o solo con espacios<br>es inválido.|h_respuestas,<br>ms_preguntas|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Obligatoriedad|

<!-- pdf p.272 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-024|BC03|Un Guardado requiere todas las<br>Respuestas obligatorias visibles y al<br>menos una Respuesta válida. Una<br>opcional nunca respondida puede no<br>generar fila. Al retirar una opcional<br>previamente guardada se conserva la<br>misma identidad de h_respuestas, sus<br>límites originales y el historial, con su<br>valor vigente en NULL; no se elimina<br>físicamente. Si el retiro deja la<br>Inspección sin ninguna Respuesta<br>válida, se rechaza el Guardado y se<br>conserva el último estado confirmado.<br>Cero es una medición válida.|h_respuestas,<br>ms_preguntas|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Persistencia|
|RN-025|BC02,<br>BC03|Preguntas ocultas, INACTIVAS o<br>Título/División no participan en<br>obligatoriedad.|ms_preguntas,<br>cat_tipos_pregunta,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Obligatoriedad|
|RN-026|BC02,<br>BC03|El incumplimiento del Rango de Valor<br>configurado bloquea el Guardado.|config_preguntas_numeri<br>cas,<br>config_preguntas_sedes,<br>h_respuestas|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Validación<br>numérica|
|RN-027|BC02,<br>BC03|Incumplir Especificación efectiva muestra<br>advertencia y permite guardar si Valor y<br>las demás validaciones se cumplen.<br>Incumplir Valor bloquea; si se incumplen<br>ambos se muestran ambos mensajes.|config_preguntas_numeri<br>cas,<br>config_preguntas_sedes,<br>h_respuestas|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Validación<br>numérica|

<!-- pdf p.273 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-028|BC01,<br>BC02,<br>BC03|Un elemento inactivo no admite nuevas<br>operaciones y conserva sus datos<br>históricos. La inactivación estructural exige<br>ausencia de descendientes activos; la<br>reactivación exige ancestros activos y no<br>reactiva hijos. Un Formulario inactivo no<br>admite captura ni edición, pero conserva<br>sus consultas autorizadas, excepto Sedes<br>retiradas del contexto del módulo.|cat_estados,<br>ms_formularios,<br>ms_preguntas,<br>h_inspecciones,<br>h_respuestas|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-06,<br>CU-BC03-03, CU-CD-<br>07, CU-BC03-04|Vigencia e<br>histórico|
|RN-029|BC03|Los Reportes y Gráficos derivan de<br>Resultados y no son fuentes<br>independientes.|h_inspecciones,<br>h_respuestas|CU-CD-06, CU-BC03-<br>03, CU-CD-07, CU-<br>BC03-04|Derivación|
|RN-030|BC03,<br>BC06|Para la misma Inspección prevalece la<br>última modificación confiable; no el<br>orden de recepción. Se aplica imagen<br>completa válida, conserva versión y<br>traza y se rechaza empate entre<br>dispositivos o tiempo no verificable.<br>Reintento de accion_id devuelve<br>DUPLICADA sin nueva escritura.|h_acciones_sincronizaci<br>on, h_inspecciones,<br>h_respuestas|CU-CD-05, CU-BC06-02|Sincronización|
|RN-031|BC02|Todo Formulario se crea asociado a un<br>Equipo.|ms_formularios,<br>ms_equipos|CU-BC02-01|Asociación|
|RN-032|BC01,<br>BC02|Proceso, Categoría de Proceso y Negocio<br>del Formulario se derivan desde el Equipo<br>y no deben duplicarse en ms_formularios<br>cuando puedan obtenerse de la jerarquía.|ms_formularios,<br>ms_equipos,<br>ms_procesos,<br>ms_categorias_proceso|CU-BC02-01|Estructura|
|RN-033|BC01|El término Subproceso del sistema actual<br>debe mapearse a Equipo cuando<br>corresponda funcionalmente al nivel<br>operativo definido en NOVA APUNTASA.|ms_equipos|CU-BC01-06, CU-BC01-<br>08|Correspondencia<br>conceptual|

<!-- pdf p.274 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-034|BC01|No debe crearse una entidad<br>ms_subproceso únicamente por conservar<br>terminología del sistema anterior.|ms_equipos|CU-BC01-06, CU-BC01-<br>08|Integridad del<br>modelo|
|RN-035|BC02|El Nombre del Formulario se mantiene<br>como atributo funcional, aunque no sea el<br>nivel de selección en Ingreso de<br>Resultados.|ms_formularios|CU-BC02-01, CU-BC03-<br>01|Terminología y<br>selección|
|RN-036|BC01,<br>BC02|No debe existir una relación estructural<br>directa Proceso → Tipo de Formulario; el<br>Tipo de Formulario permanece como<br>catálogo transversal.|cat_tipos_formulario,<br>ms_formularios,<br>ms_equipos,<br>ms_procesos|CU-BC02-01, CU-BC01-<br>08|Estructura|
|RN-037|BC02,<br>BC03|La disponibilidad de un Tipo de Formulario<br>se deriva de la existencia de Formularios<br>configurados y aplicables al contexto<br>operativo.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario|CU-BC03-01|Disponibilidad|
|RN-038|BC02,<br>BC03|Para Equipo + Negocio/Sede + Tipo de<br>Formulario debe existir como máximo un<br>Formulario ACTIVO aplicable para la<br>captura.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario,<br>config_negocios_sedes|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-05,<br>CU-BC06-02|Aplicabilidad<br>única|
|RN-039|BC02,<br>BC03|Si existen múltiples Formularios ACTIVOS<br>aplicables para la misma combinación<br>operativa, la configuración debe<br>considerarse inconsistente.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-05,<br>CU-BC06-02|Coherencia|
|RN-040|BC03|La Inspección debe continuar asociándose<br>al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|h_inspecciones,<br>config_formularios_sede<br>s|CU-CD-03, CU-CD-04,<br>CU-BC03-01, CU-CD-<br>05, CU-BC06-02|Contexto<br>persistido|
|RN-DEC-<br>001|BC03|La captura acepta cero, una o dos<br>cifras decimales conforme a decimales<br>IN (0,1,2); Entero corresponde a 0.<br>Una precisión mayor se rechaza sin<br>redondear.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|

<!-- pdf p.275 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-DEC-<br>002|BC03|Si el dato contiene más de dos decimales,<br>se muestra error debajo del campo y se<br>impide registrarlo hasta corregirlo.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|
|RN-DEC-<br>003|BC03|Todo resultado numérico mostrado en la<br>gráfica se presenta con un decimal; por<br>ejemplo, 12 se muestra como 12.0.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|
|RN-DEC-<br>004|BC03|Conservar precisión durante el cálculo y<br>aplicar formato/redondeo al presentar, sin<br>redondear cada operación intermedia.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|
|RN-GRF-<br>001|BC03|Media y desviación estándar se recalculan<br>exclusivamente a partir del conjunto de<br>registros del período consultado.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|
|RN-GRF-<br>002|BC03|La desviación estándar del conjunto<br>filtrado se calcula con el comportamiento<br>de STDEVA, correspondiente a la<br>desviación muestral para los valores<br>numéricos registrados.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|
|RN-GRF-<br>003|BC03|Las líneas superiores A, B y C son<br>media+s, media+2s y media+3s; s es<br>desviación muestral del mismo<br>conjunto numérico filtrado.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|
|RN-GRF-<br>004|BC03|Las líneas inferiores A, B y C son<br>media−s, media−2s y media−3s; sin<br>dos observaciones no se muestran<br>desviación ni líneas.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|

<!-- pdf p.276 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-GRF-<br>005|BC03|No se muestran en el eje temporal horas<br>para las que no exista registro.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|
|RN-GRF-<br>006|BC03|Se muestran los resultados calculados sin<br>asignar automáticamente un diagnóstico<br>operativo por cruzar segmentos<br>estadísticos.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|
|RN-VAL-<br>001|BC03|No se guarda un registro con datos<br>obligatorios sin completar.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|
|RN-VAL-<br>002|BC03|Mostrar debajo del campo un mensaje de<br>error que describa el problema.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|
|RN-FOR-<br>001|BC02,<br>BC03|Sin formulario activo aplicable a la<br>combinación operativa, la zona<br>correspondiente queda vacía y no se<br>pueden registrar datos.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Aplicabilidad|
|RN-DAT-<br>001|BC01|En nombres compuestos de Equipo y Tipo<br>de Formulario, la barra / separa<br>denominaciones distintas.|cat_negocios, Sedes<br>(referencia externa),<br>config_negocios_sedes,<br>ms_categorias_proceso,<br>ms_procesos,<br>ms_equipos,<br>cat_tipos_formulario|CU-BC01-08, CU-BC02-<br>01|Clasificación|
|RN-SEG-<br>001|BC04|Las vistas y acciones sin autorización no<br>son visibles para el usuario.|config_usuarios_alcance<br>s|CU-BC04-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-06,<br>CU-BC03-03, CU-CD-<br>07, CU-BC03-04|Autorización|

<!-- pdf p.277 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-SEG-<br>002|BC04|La autorización debe revalidarse en el<br>backend; ocultar controles en la interfaz no<br>sustituye esta comprobación.|config_usuarios_alcance<br>s|CU-BC04-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-06,<br>CU-BC03-03, CU-CD-<br>07, CU-BC03-04|Autorización|
|RN-041|BC03|Solo se registra o modifica una Inspección<br>del día operativo actual, determinado por<br>la fecha del servidor en America/Lima. El<br>día cierra a las 00:00. Los días anteriores<br>son de consulta; no se permite registrar,<br>agregar, retirar ni corregir Respuestas en<br>ellos, tampoco al Administrador. Una<br>sincronización posterior conserva la fecha<br>de una captura válida realizada<br>oportunamente y no reabre el día.|h_inspecciones,<br>h_respuestas|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Condición<br>verificable de<br>operación|
|RN-042|BC02,<br>BC03|Cada Respuesta conserva los cuatro<br>límites efectivos de su primer registro:<br>valor_minimo_aplicado,<br>valor_maximo_aplicado,<br>especificacion_minima_aplicada y<br>especificacion_maxima_aplicada. Cambiar<br>rangos afecta nuevas Respuestas;<br>corregir, retirar o recapturar una existente<br>conserva sus límites originales. Dos NULL<br>de Especificación significan ausencia<br>conocida de ese rango; una configuración<br>original desconocida impide confirmar la<br>corrección. La Unidad se rige por RN-008.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-BC02-01, CU-CD-<br>03, CU-CD-04|Condición<br>verificable de<br>operación|

<!-- pdf p.278 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-043|BC01|Cada Negocio exige una identidad local. Si<br>proviene de la API corporativa, su<br>negocio_origen_id es único e inmutable;<br>un Negocio local puede no tener referencia<br>(negocio_origen_id NULL). Su nombre<br>local es obligatorio, se inicializa con el<br>nombre corporativo y puede editarse con<br>auditoría sin modificar el origen. El<br>abastecimiento y sus datos iniciales se<br>describen en 5.0.3.|cat_negocios|CU-BC01-01|Condición<br>verificable de<br>operación|
|RN-044|BC01,<br>BC03|Una Sede retirada del contexto de<br>APUNTASA no se ofrece en ningún<br>selector, incluidos los de Reportes y<br>Gráficos históricos. Se conservan<br>configuraciones y Resultados.<br>Reincorporarla no reactiva Formularios o<br>aplicaciones expresamente inactivados. El<br>origen y la responsabilidad del catálogo se<br>describen en 5.0.3 y 6.2.1.3.|config_negocios_sedes|CU-BC01-08, CU-CD-<br>06, CU-CD-07|Condición<br>verificable de<br>operación|
|RN-045|BC02|Guardar o activar un Formulario activo<br>exige al menos una Sede aplicada<br>disponible y, en cada Sede aplicada<br>disponible, al menos una Pregunta activa,<br>visible y que admita Respuesta;<br>Título/División no cuenta. Una Pregunta<br>opcional visible satisface esta condición<br>estructural, pero guardar una Inspección<br>sigue exigiendo al menos una Respuesta<br>válida. Si TI retira todas las Sedes, el<br>Formulario queda sin disponibilidad de<br>captura sin cambiar automáticamente su<br>estado almacenado; un Guardado o<br>activación posterior vuelve a validar la<br>condición.|ms_formularios,<br>config_formularios_sede<br>s, ms_preguntas|CU-BC02-01|Condición<br>verificable de<br>operación|

<!-- pdf p.279 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-046|BC03,<br>BC05|El Administrador de APUNTASA con<br>AUDITORIA_CONSULTAR puede<br>consultar el historial anterior/nuevo, actor y<br>fecha en el detalle existente de<br>Resultados. Editor y Visualizador sin el rol<br>Administrador no consultan ese historial.<br>Owner designa al Administrador dentro de<br>esta función, sin crear otro rol.|h_operaciones_auditoria,<br>h_eventos_auditoria|CU-BC05-02, CU-BC03-<br>01|Condición<br>verificable de<br>operación|
|RN-047|BC01,<br>BC02|La asignación de Categoría a Negocio,<br>Proceso a Categoría, Equipo a Proceso y<br>Formulario a Equipo es inmutable desde el<br>primer Guardado, aun sin Resultados.<br>Corregirla exige inactivar la definición y<br>crear otra en el contexto correcto; no se<br>trasladan descendientes ni Resultados. La<br>disponibilidad se rige por RN-028.|cat_negocios,<br>ms_categorias_proceso,<br>ms_procesos,<br>ms_equipos,<br>ms_formularios|CU-BC01-04, CU-BC01-<br>05, CU-BC01-06, CU-<br>BC02-01|Condición<br>verificable de<br>operación|
|RN-048|BC06|La operación offline se limita a Ingreso de<br>Resultados: crear Inspecciones y<br>Respuestas con contexto autorizado<br>previamente disponible y corregir capturas<br>locales aún sin sincronizar durante el<br>mismo día operativo. No permite editar<br>registros ya sincronizados ni operar sin<br>conexión en Formularios, Gestión de<br>Servicios, Configuración de Accesos,<br>Reportes o Gráficos. El vencimiento de<br>sesión no elimina datos; nuevas capturas<br>se sujetan a la Política de Sesiones de<br>Seguridad NOVA. Para sincronizar se<br>exige autenticación vigente y revalidación<br>de permisos, alcance y disponibilidad.|h_acciones_sincronizaci<br>on, h_inspecciones|CU-CD-05, CU-BC06-02|Condición<br>verificable de<br>operación|

<!-- pdf p.280 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-049|BC02|codigo_variable es opcional y puede<br>conservar NULL; cuando tiene valor es<br>único globalmente entre Preguntas,<br>estable y no reutilizable. Título/División<br>conserva NULL y duplicar una Pregunta<br>crea otra identidad con código vacío. La<br>asociación por ID interno y SQL<br>autorizado, sin exposición en interfaces, se<br>describe en 5.0.4; codigo_formulario<br>mantiene su definición de 6.2.2.1.|ms_preguntas,<br>ms_formularios|CU-BC02-01|Condición<br>verificable de<br>operación|
|RN-050|BC01,<br>BC02|Los nombres de Negocio, Categoría,<br>Proceso, Equipo y Formulario pueden<br>modificarse sin límite de cantidad, con<br>permiso y auditoría anterior/nuevo, aun<br>con Resultados. Consultas operativas e<br>históricas muestran el nombre vigente; los<br>anteriores se conservan en auditoría.<br>Renombrar conserva identidades y<br>asignaciones.|cat_negocios,<br>ms_categorias_proceso,<br>ms_procesos,<br>ms_equipos,<br>ms_formularios|CU-BC01-01, CU-BC01-<br>04, CU-BC01-05, CU-<br>BC01-06, CU-BC02-01|Regla funcional|
|RN-051|BC02|Retirar una Sede de un Formulario inactiva<br>solo su aplicación y conserva identidad,<br>configuración e histórico; no inactiva el<br>Formulario. Reincorporar reutiliza la misma<br>aplicación y exige Formulario y ancestros<br>activos, Sede disponible y ausencia de<br>superposición. Inactivar Negocio/Sede no<br>cambia los estados almacenados de<br>Formularios o aplicaciones. Inactivar<br>directamente un Formulario no exige<br>inactivar sus Preguntas o aplicaciones.<br>Guardar un Formulario activo cumple RN-<br>045.|ms_formularios,<br>config_formularios_sede<br>s,<br>config_negocios_sedes|CU-BC02-01|Regla funcional|

<!-- pdf p.281 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|
|---|---|---|---|---|---|
|RN-052|BC03|Reportes y Gráficos utilizan<br>exclusivamente los valores vigentes. Una<br>versión de auditoría no constituye otra<br>medición; una Respuesta retirada con<br>valor NULL no participa en cálculos. El<br>valor numérico cero permanece como<br>medición.|h_inspecciones,<br>h_respuestas,<br>h_eventos_auditoria|CU-CD-06, CU-BC03-<br>03, CU-CD-07, CU-<br>BC03-04|Regla funcional|

<!-- pdf p.282 -->
