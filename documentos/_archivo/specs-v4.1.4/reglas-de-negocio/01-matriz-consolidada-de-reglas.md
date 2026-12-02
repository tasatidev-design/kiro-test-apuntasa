---
titulo: "7.1 Matriz consolidada de reglas"
tipo: reglas
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 248-255
---
# 7.1 Matriz consolidada de reglas

## 7.1. Matriz Consolidada de Reglas

El BC indicado administra o aplica la regla. Cuando participan varios contextos, la coordinación se realiza conforme al Capítulo 4. Las referencias de CU conservan los códigos existentes y se desarrollan nominalmente en 7.4. 

|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|**Criticid**<br>**ad**|
|---|---|---|---|---|---|---|
|RN-001|BC01|La jerarquía operativa es Negocio →<br>Categoría de Proceso → Proceso →<br>Equipo.|ms_negocios, ms_sedes,<br>config_negocios_sedes,<br>ms_categorias_proceso,<br>ms_procesos,<br>ms_equipos|CU-BC01-01, CU-BC01-<br>04, CU-BC01-05, CU-<br>BC01-06|Estructura|—|
|RN-002|BC01|Sede se relaciona con Negocio y no<br>constituye padre de Categoría.|ms_negocios, ms_sedes,<br>config_negocios_sedes,<br>ms_categorias_proceso|CU-BC01-08, CU-BC02-<br>01|Estructura|—|
|RN-003|BC01,<br>BC02|Los Tipos de Formulario son CTP, CTQ,<br>Pruebas y Reg. PROD.|cat_tipos_formulario|CU-BC01-08, CU-BC02-<br>01|Catálogo|—|
|RN-004|BC01,<br>BC02|Los Tipos de Formulario constituyen un<br>catálogo transversal.|cat_tipos_formulario|CU-BC01-08, CU-BC02-<br>01|Catálogo|—|
|RN-005|BC02|Un Formulario se relaciona con Equipo y<br>Tipo de Formulario.|ms_formularios,<br>ms_equipos,<br>cat_tipos_formulario|CU-BC02-01|Asociación|—|
|RN-006|BC02|La aplicación a Sede se administra<br>mediante Formulario/Sede.|config_formularios_sede<br>s,<br>config_negocios_sedes|CU-BC02-01|Aplicabilidad|—|
|RN-007|BC02|Rango de Valor es general y no se<br>configura por Sede.|config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Validación<br>numérica|—|
|RN-008|BC02|Unidad y Rango de Especificación pueden<br>disponer de override por Sede.|config_preguntas_numeri<br>cas,<br>config_preguntas_sedes,<br>cat_unidades_medida|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Configuración|—|

<!-- pdf p.249 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|**Criticid**<br>**ad**|
|---|---|---|---|---|---|---|
|RN-009|BC02|Una Pregunta puede ocultarse por Sede.|config_preguntas_sedes,<br>ms_preguntas|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Visibilidad|—|
|RN-010|BC03|Una Inspección es única por<br>Formulario/Sede + Fecha/Hora.|h_inspecciones,<br>h_respuestas,<br>config_formularios_sede<br>s|CU-CD-03, CU-CD-04,<br>CU-BC03-01, CU-CD-<br>05, CU-BC06-02|Unicidad<br>temporal|—|
|RN-011|BC03|Navegar entre Horas no crea ni modifica<br>Inspecciones.|h_inspecciones|CU-BC03-01|Persistencia|—|
|RN-012|BC03|La misma estructura de Formulario se<br>mantiene al navegar entre las Horas del<br>mismo contexto y Tipo de Formulario.|ms_formularios,<br>ms_preguntas,<br>config_formularios_sede<br>s|CU-BC03-01|Consistencia|—|
|RN-013|BC03|Los valores guardados se mantienen<br>independientes por Hora.|h_inspecciones,<br>h_respuestas|CU-BC03-01, CU-BC03-<br>02|Independencia|—|
|RN-014|BC03|Los valores guardados se mantienen<br>independientes por Fecha.|h_inspecciones,<br>h_respuestas|CU-BC03-01, CU-BC03-<br>02|Independencia|—|
|RN-015|BC03|Nueva Inspección agrega una Hora nueva<br>y utiliza la misma estructura de Formulario<br>seleccionada.|h_inspecciones,<br>h_respuestas,<br>config_formularios_sede<br>s|CU-BC03-01|Registro|—|
|RN-016|BC03|El Resumen debe mostrar la Hora real, no<br>etiquetas ficticias Hora01/Hora02.|h_inspecciones,<br>h_respuestas|CU-BC03-02|Presentación|—|
|RN-017|BC02,<br>BC03|En Ingreso de Resultados se selecciona<br>Tipo de Formulario, no Nombre de<br>Formulario.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario|CU-BC03-01|Selección|—|
|RN-018|BC04|Configurar Accesos contiene únicamente<br>Negocio → Planta/Sede → Tipo de<br>Formulario.|config_usuarios_alcance<br>s,<br>config_negocios_sedes,<br>cat_tipos_formulario|CU-BC04-01|Alcance|—|

<!-- pdf p.250 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|**Criticid**<br>**ad**|
|---|---|---|---|---|---|---|
|RN-019|BC01,<br>BC04|El Tipo de Formulario del alcance proviene<br>del catálogo transversal y no depende de<br>un Proceso para existir.|cat_tipos_formulario,<br>config_usuarios_alcance<br>s|CU-BC04-01, CU-BC01-<br>08|Alcance|—|
|RN-020|BC04|Seguridad NOVA determina capacidades;<br>APUNTASA determina alcance de datos.|config_usuarios_alcance<br>s|CU-BC04-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-06,<br>CU-BC03-03, CU-CD-<br>07, CU-BC03-04, CU-<br>CD-05, CU-BC06-02|Autorización y<br>alcance|—|
|RN-021|BC04|No se crean Roles por<br>CTP/CTQ/Pruebas/Reg. PROD. para<br>resolver alcance.|config_usuarios_alcance<br>s|CU-BC04-01|Separación de<br>responsabilidade<br>s|—|
|RN-022|BC03|El valor numérico 0 es válido si cumple los<br>rangos configurados.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación<br>numérica|—|
|RN-023|BC03|Texto obligatorio vacío o solo con espacios<br>es inválido.|h_respuestas,<br>ms_preguntas|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Obligatoriedad|—|
|RN-024|BC03|Pregunta opcional sin respuesta no genera<br>Respuesta vacía.|h_respuestas,<br>ms_preguntas|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Persistencia|—|
|RN-025|BC02,<br>BC03|Preguntas ocultas, INACTIVAS o<br>Título/División no participan en<br>obligatoriedad.|ms_preguntas,<br>cat_tipos_pregunta,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Obligatoriedad|—|
|RN-026|BC02,<br>BC03|El incumplimiento del Rango de Valor<br>configurado bloquea el Guardado.|config_preguntas_numeri<br>cas,<br>config_preguntas_sedes,<br>h_respuestas|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Validación<br>numérica|—|
|RN-027|BC02,<br>BC03|El Rango de Especificación es distinto del<br>Rango de Valor. El incumplimiento de la<br>Especificación efectiva configurada<br>también bloquea el Guardado.|config_preguntas_numeri<br>cas,<br>config_preguntas_sedes,<br>h_respuestas|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Validación<br>numérica|—|

<!-- pdf p.251 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|**Criticid**<br>**ad**|
|---|---|---|---|---|---|---|
|RN-028|BC01,<br>BC02,<br>BC03|Un elemento INACTIVO no está disponible<br>para nuevas operaciones y conserva el<br>histórico. No se permite editar una<br>Inspección asociada a un Formulario<br>actualmente INACTIVO.|cat_estados,<br>ms_formularios,<br>ms_preguntas,<br>h_inspecciones,<br>h_respuestas|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-06,<br>CU-BC03-03, CU-CD-<br>07, CU-BC03-04|Vigencia e<br>histórico|—|
|RN-029|BC03|Los Reportes y Gráficos derivan de<br>Resultados y no son fuentes<br>independientes.|h_inspecciones,<br>h_respuestas|CU-CD-06, CU-BC03-<br>03, CU-CD-07, CU-<br>BC03-04|Derivación|—|
|RN-030|BC03,<br>BC06|El servidor confirma y conserva los datos<br>sincronizados después de revalidarlos.<br>Para una misma Inspección prevalece la<br>última modificación realizada, incluida la<br>operación offline, conservando su<br>Fecha/Hora operativa e idempotencia.|h_acciones_sincronizaci<br>on, h_inspecciones,<br>h_respuestas|CU-CD-05, CU-BC06-02|Sincronización|—|
|RN-031|BC02|Todo Formulario se crea asociado a un<br>Equipo.|ms_formularios,<br>ms_equipos|CU-BC02-01|Asociación|—|
|RN-032|BC01,<br>BC02|Proceso, Categoría de Proceso y Negocio<br>del Formulario se derivan desde el Equipo<br>y no deben duplicarse en ms_formularios<br>cuando puedan obtenerse de la jerarquía.|ms_formularios,<br>ms_equipos,<br>ms_procesos,<br>ms_categorias_proceso|CU-BC02-01|Estructura|—|
|RN-033|BC01|El término Subproceso del sistema actual<br>debe mapearse a Equipo cuando<br>corresponda funcionalmente al nivel<br>operativo definido en NOVA APUNTASA.|ms_equipos|CU-BC01-06, CU-BC01-<br>08|Correspondencia<br>conceptual|—|
|RN-034|BC01|No debe crearse una entidad<br>ms_subproceso únicamente por conservar<br>terminología del sistema anterior.|ms_equipos|CU-BC01-06, CU-BC01-<br>08|Integridad del<br>modelo|—|
|RN-035|BC02|El Nombre del Formulario se mantiene<br>como atributo funcional, aunque no sea el<br>nivel de selección en Ingreso de<br>Resultados.|ms_formularios|CU-BC02-01, CU-BC03-<br>01|Terminología y<br>selección|—|

<!-- pdf p.252 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|**Criticid**<br>**ad**|
|---|---|---|---|---|---|---|
|RN-036|BC01,<br>BC02|No debe existir una relación estructural<br>directa Proceso → Tipo de Formulario; el<br>Tipo de Formulario permanece como<br>catálogo transversal.|cat_tipos_formulario,<br>ms_formularios,<br>ms_equipos,<br>ms_procesos|CU-BC02-01, CU-BC01-<br>08|Estructura|—|
|RN-037|BC02,<br>BC03|La disponibilidad de un Tipo de Formulario<br>se deriva de la existencia de Formularios<br>configurados y aplicables al contexto<br>operativo.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario|CU-BC03-01|Disponibilidad|—|
|RN-038|BC02,<br>BC03|Para Equipo + Negocio/Sede + Tipo de<br>Formulario debe existir como máximo un<br>Formulario ACTIVO aplicable para la<br>captura.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario,<br>config_negocios_sedes|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-05,<br>CU-BC06-02|Aplicabilidad<br>única|—|
|RN-039|BC02,<br>BC03|Si existen múltiples Formularios ACTIVOS<br>aplicables para la misma combinación<br>operacional, la configuración debe<br>considerarse inconsistente.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-05,<br>CU-BC06-02|Coherencia|—|
|RN-040|BC03|La Inspección debe continuar asociándose<br>al Formulario/Sede concreto y no<br>directamente al Tipo de Formulario.|h_inspecciones,<br>config_formularios_sede<br>s|CU-CD-03, CU-CD-04,<br>CU-BC03-01, CU-CD-<br>05, CU-BC06-02|Contexto<br>persistido|—|
|RN-DEC-<br>001|BC03|Máximo dos cifras decimales; se aceptan<br>cero o una cifra decimal.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|—|
|RN-DEC-<br>002|BC03|Si el dato contiene más de dos decimales,<br>se muestra error debajo del campo y se<br>impide registrarlo hasta corregirlo.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|—|
|RN-DEC-<br>003|BC03|Todo resultado numérico mostrado en la<br>gráfica se presenta con un decimal; por<br>ejemplo, 12 se muestra como 12.0.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|—|

<!-- pdf p.253 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|**Criticid**<br>**ad**|
|---|---|---|---|---|---|---|
|RN-DEC-<br>004|BC03|Conservar precisión durante el cálculo y<br>aplicar formato/redondeo al presentar, sin<br>redondear cada operación intermedia.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|—|
|RN-GRF-<br>001|BC03|Media y desviación estándar se recalculan<br>exclusivamente a partir del conjunto de<br>registros del período consultado.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|—|
|RN-GRF-<br>002|BC03|La desviación estándar del conjunto<br>filtrado se calcula con el comportamiento<br>de STDEVA, correspondiente a la<br>desviación muestral para los valores<br>numéricos registrados.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|—|
|RN-GRF-<br>003|BC03|A=media+1σ; B=media+2σ; C=media+3σ.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|—|
|RN-GRF-<br>004|BC03|A=media−1σ; B=media−2σ; C=media−3σ.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|—|
|RN-GRF-<br>005|BC03|No se muestran en el eje temporal horas<br>para las que no exista registro.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|—|
|RN-GRF-<br>006|BC03|Se muestran los resultados calculados sin<br>asignar automáticamente un diagnóstico<br>operativo por cruzar segmentos<br>estadísticos.|h_inspecciones,<br>h_respuestas,<br>ms_preguntas,<br>cat_tipos_pregunta|CU-CD-07, CU-BC03-04|Cálculo y<br>representación|—|

<!-- pdf p.254 -->
|**ID**|**BC**|**Regla vigente**|**Entidades**|**Casos de Uso**<br>**relacionados**|**Tipo**|**Criticid**<br>**ad**|
|---|---|---|---|---|---|---|
|RN-VAL-<br>001|BC03|No se guarda un registro con datos<br>obligatorios sin completar.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|—|
|RN-VAL-<br>002|BC03|Mostrar debajo del campo un mensaje de<br>error que describa el problema.|h_respuestas,<br>config_preguntas_numeri<br>cas,<br>config_preguntas_sedes|CU-CD-03, CU-CD-04,<br>CU-BC03-01|Validación|—|
|RN-FOR-<br>001|BC02,<br>BC03|Sin formulario activo aplicable a la<br>combinación operativa, la zona<br>correspondiente queda vacía y no se<br>pueden registrar datos.|ms_formularios,<br>config_formularios_sede<br>s, cat_tipos_formulario|CU-BC02-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01|Aplicabilidad|—|
|RN-DAT-<br>001|BC01|En nombres compuestos de Equipo y Tipo<br>de Formulario, la barra / separa<br>denominaciones distintas.|ms_negocios, ms_sedes,<br>config_negocios_sedes,<br>ms_categorias_proceso,<br>ms_procesos,<br>ms_equipos,<br>cat_tipos_formulario|CU-BC01-08, CU-BC02-<br>01|Clasificación|—|
|RN-SEG-<br>001|BC04|Las vistas y acciones sin autorización no<br>son visibles para el usuario.|config_usuarios_alcance<br>s|CU-BC04-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-06,<br>CU-BC03-03, CU-CD-<br>07, CU-BC03-04|Autorización|—|
|RN-SEG-<br>002|BC04|La autorización debe revalidarse en el<br>backend; ocultar controles en la interfaz no<br>sustituye esta comprobación.|config_usuarios_alcance<br>s|CU-BC04-01, CU-CD-<br>03, CU-CD-04, CU-<br>BC03-01, CU-CD-06,<br>CU-BC03-03, CU-CD-<br>07, CU-BC03-04|Autorización|—|

<!-- pdf p.255 -->
