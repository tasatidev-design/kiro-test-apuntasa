---
titulo: "7.2 Validaciones y constraints"
tipo: reglas
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 282-290
---
# 7.2 Validaciones y constraints

## 7.2. Validaciones y Constraints

Las validaciones se distinguen por el nivel en el que puede comprobarse su condición. Una clave foránea acredita existencia referencial; no acredita por sí sola autorización, vigencia, estado efectivo ni pertenencia al Formulario correcto. Las restricciones físicas son exclusivamente las descritas en el Capítulo 6. Ninguna validación funcional agrega tablas, columnas o restricciones físicas por inferencia. En este apartado, constraint significa restricción de integridad; no designa otra clase de regla funcional. 

Los seis atributos, su orden, nulabilidad y significado de autorización se definen en el Capítulo 6 y se detallan por entidad en 6.2. Su registro y consulta se aplican mediante BC05 y los criterios de este ámbito. 

## 7.2.1. Validaciones de entidad

## Identidad y referencia

Ámbito: Todas las tablas. 

Condición: PK no nula y única; cada FK informada debe referenciar un registro existente. 

Resultado exigido: No confirmar una referencia inexistente. La nulabilidad es la declarada en 6.2. 

Reglas relacionadas: Modelo de datos. 

## Unicidad de catálogos

Ámbito: cat_estados; cat_tipos_formulario; cat_tipos_pregunta; cat_acciones_auditoria; cat_tipos_objeto_auditoria. 

Condición: Cada código es único dentro de su catálogo. En cat_unidades_medida, nombre y nomenclatura tienen unicidad individual. 

Resultado exigido: Evitar duplicar identificaciones de catálogo; no extender estas restricciones a otros nombres sin una definición expresa. Reglas relacionadas: Modelo de datos. 

## Relación Negocio/Sede

Ámbito: config_negocios_sedes. 

Condición: No repetir la combinación cat_negocios_id + sede_origen_id. 

Resultado exigido: Conservar una relación única para el par. 

Reglas relacionadas: RN-002.

<!-- pdf p.283 -->
## Nombres en la jerarquía

Ámbito: ms_categorias_proceso; ms_procesos; ms_equipos. 

Condición: Aplicar la unicidad del nombre dentro del padre correspondiente. 

Resultado exigido: Evitar duplicar Categoría por Negocio, Proceso por Categoría o Equipo por Proceso. 

Reglas relacionadas: RN-001. 

## Aplicación territorial

Ámbito: config_formularios_sedes. 

Condición: No repetir ms_formularios_id + config_negocios_sedes_id. 

Resultado exigido: No crear dos aplicaciones de la misma definición en el mismo contexto. 

Reglas relacionadas: RN-006. 

## Orden de Pregunta

Ámbito: ms_preguntas. 

Condición: No repetir el orden dentro de un Formulario. 

Resultado exigido: Mantener orden inequívoco sin inventar un valor inicial. 

Reglas relacionadas: RN-012. 

## Código de variable

Ámbito: ms_preguntas. 

Condición: el ID interno es distinto de codigo_variable; el código opcional no visible es único globalmente cuando tiene valor, estable y no reutilizable. 

Resultado exigido: admitir Preguntas sin código y completar la correspondencia por SQL autorizado mediante ID interno; rechazar toda asociación global duplicada sin alterar Respuestas. 

Reglas relacionadas: Identidad de variable.

<!-- pdf p.284 -->
## Configuración numérica

Ámbito: config_preguntas_numericas. 

Condición: Solo corresponde a Pregunta numérica; unidad general obligatoria y pares de límites completos y ordenados. Resultado exigido: No aceptar una configuración incompleta o con mínimo mayor que máximo. 

Reglas relacionadas: RN-007; RN-008. 

## Configuración por Sede

Ámbito: config_preguntas_sedes. 

Condición: Una sola configuración por Pregunta + Formulario/Sede. La Pregunta pertenece al Formulario configurado. 

Resultado exigido: Conservar la particularidad en la aplicación correcta. 

Reglas relacionadas: RN-008; RN-009. 

## Opciones

Ámbito: config_preguntas_opciones. 

Condición: La Opción corresponde a Pregunta de Opción múltiple; orden y valor son únicos dentro de la Pregunta. Resultado exigido: No aceptar una alternativa ajena o duplicada. 

Reglas relacionadas: RS-005. 

## Inspección única

Ámbito: h_inspecciones. 

Condición: No repetir config_formularios_sedes_id + fecha_hora_inspeccion. 

Resultado exigido: Recuperar la existente cuando corresponda; no confirmar una segunda Inspección con la misma clave. Reglas relacionadas: RN-010.

<!-- pdf p.285 -->
## Respuesta única

Ámbito: h_respuestas. 

Condición: Como máximo una Respuesta por Inspección + Pregunta. 

Resultado exigido: Modificar el valor de la Respuesta correspondiente; no crear duplicidad. 

Reglas relacionadas: RN-013; RN-014. 

## Naturaleza de Respuesta

Ámbito: h_respuestas. 

Condición: Informar únicamente el valor correspondiente al tipo de Pregunta; la Opción debe pertenecer a esa Pregunta. Título/División no genera Respuesta. 

Resultado exigido: No persistir valores de tipos incompatibles ni alternativas ajenas. 

Reglas relacionadas: RS-004; RS-005; RS-006. 

## Texto requerido

Ámbito: h_respuestas; ms_preguntas. 

Condición: Un texto obligatorio no puede estar vacío ni contener solo espacios. 

Resultado exigido: Impedir Guardado hasta completar el dato. 

Reglas relacionadas: RN-023; RN-VAL-001. 

## Valor numérico

Ámbito: h_respuestas. 

Condición: entero o número con uno o dos decimales y separador punto; cero es dato. Se cumple Valor inclusivo; fuera de Especificación se advierte sin bloquear si las demás validaciones se cumplen. 

Resultado exigido: Más de dos decimales o un rango incumplido bloquean Guardado; el error identifica el campo. 

Reglas relacionadas: RN-022; RN-026; RN-027; RN-DEC-001; RN-DEC-002.

<!-- pdf p.286 -->
## Opcional vacía

Ámbito: h_respuestas. 

Condición: Una Pregunta opcional sin valor no crea una Respuesta vacía. 

Resultado exigido: No sustituir la ausencia por cero, texto vacío u Opción ficticia. 

Reglas relacionadas: RN-024. 

## Vigencia de alcance

Ámbito: config_usuarios_alcances. 

Condición: Fecha Inicio obligatoria; Fecha Fin nula o no anterior a Fecha Inicio. No superponer periodos para el mismo Usuario + Negocio/Sede + Tipo. 

Resultado exigido: Conservar el histórico y rechazar una vigencia inconsistente. 

Reglas relacionadas: RS-010. 

## Identidad de sincronización

Ámbito: h_acciones_sincronizacion. 

Condición: accion_id conserva la identidad en los reintentos. Resultado: APLICADA, RECHAZADA o DUPLICADA. 

Resultado exigido: Una repetición no vuelve a aplicar los cambios; los estados locales no amplían el dominio físico. 

Reglas relacionadas: RN-030; RNF-006. 

Las restricciones físicas UNIQUE, las PK y las FK se mantienen con los campos definidos en el Capítulo 6. En config_preguntas_numericas, ms_preguntas_id es simultáneamente PK y FK y admite como máximo una configuración general por Pregunta. Los índices de búsqueda sin UNIQUE no sustituyen exclusión temporal de alcances ni unicidad funcional del Formulario aplicable. No se deduce una eliminación en cascada ni un CHECK adicional de estas validaciones.

<!-- pdf p.287 -->
## 7.2.2. Validaciones de dominio

## Estructura efectiva

La asignación de Categoría a Negocio, Proceso a Categoría, Equipo a Proceso y Formulario a Equipo queda inmutable desde el primer Guardado. Para corregir una asignación se inactiva la definición y se crea otra en el contexto correcto, sin trasladar descendientes ni Resultados. No se inactiva un elemento con descendientes estructurales activos: se procede de abajo hacia arriba. La reactivación exige todos los ancestros activos y no reactiva descendientes automáticamente. 

Reglas relacionadas: RN-001; RN-002; RN-028. 

## Formulario aplicable

Se consulta la combinación Equipo + Negocio/Sede + Tipo. Deben ser coherentes la jerarquía del Equipo, el Negocio de la relación territorial y la aplicación del Formulario. Solo una definición ACTIVA y aplicable habilita captura. 

Reglas relacionadas: RN-005; RN-006; RN-031; RN-032; RN-037; RN-038; RN-039. 

## Efectividad de la Pregunta

Se obtiene el conjunto de Preguntas del Formulario resuelto. Las Preguntas ocultas en la Sede, INACTIVAS y Título/División no participan en obligatoriedad. La configuración de ocultamiento conserva la definición y su trazabilidad. 

Reglas relacionadas: RN-009; RN-025. 

## Unidad y límites efectivos

En este ámbito se aplican Valor obligatorio, Especificación opcional y Unidad general común; RN-007, RN-008, RN-026 y RN-027 y la sección 7.3.4 precisan límites, contención, bloqueo y advertencia. 

Reglas relacionadas: RN-007; RN-008; RN-026; RN-027. 

## Fecha y edición

La ventana de registro y corrección se define en RN-041: día actual según servidor en America/Lima, con cierre a las 00:00. La consulta histórica y la recepción tardía no reabren la edición. La identidad temporal se conserva por RN-010. 

Reglas relacionadas: RN-028; RN-010.

<!-- pdf p.288 -->
## Histórico de definiciones

Preguntas y opciones con Respuestas asociadas no se eliminan físicamente. Las correcciones de nombre conservan identidad y las inactivaciones mantienen la interpretación histórica. 

Reglas relacionadas: RN-028; RNF-008. 

## Alcance operativo

El alcance se configura por Negocio, Sede y Tipo; admite más de una Sede por Usuario. No añade Categoría, Proceso, Equipo, Formulario específico, Roles ni Permisos como niveles de asignación. 

Reglas relacionadas: RN-018; RN-019; RN-020; RN-021. 

## Clasificación de producción

Las relaciones operativas corresponden a las combinaciones autorizadas. Pucusana pertenece a Omega. Separadora, Centrífuga y Pulidora son denominaciones distintas cuando se presentan separadas por barra; el separador no crea un elemento compuesto ni combinaciones automáticas. 

Reglas relacionadas: RN-DAT-001; RN-001. 

## Identidad temporal

Cambiar Fecha u Hora recupera los valores propios de esa Inspección o presenta captura vacía si no existe. No se arrastran Respuestas entre Fechas u Horas. Nueva Inspección utiliza la estructura vigente del contexto y solo persiste después del Guardado válido. 

Reglas relacionadas: RN-010 a RN-016. 

## Auditoría funcional

Se registran cambios funcionales relevantes y su actor. La navegación, el filtrado y la consulta ordinaria no originan eventos funcionales por sí mismos. La consulta visible depende de Seguridad NOVA y muestra Acción realizada. 

Reglas relacionadas: RS-011; RNF-005. 

## 7.2.3. Validaciones de sistema

Las RS se aplican junto con las reglas del dominio. RS-009 exige la normalización obligatoria al minuto en todos los ingresos de datos, incluidos los registros con conexión y las acciones sincronizadas. RS-017 no declara una restricción física adicional ni selecciona una implementación.

<!-- pdf p.289 -->
|**ID**|**Condición de sistema**|
|---|---|
|RS-001|La Inspección se crea únicamente después de un Guardado válido.|
|RS-002|Cambiar Fecha, Hora, Equipo o Tipo de Formulario no debe crear registros por sí<br>mismo.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend no es<br>suficiente.|
|RS-004|Una Pregunta debe pertenecer al Formulario utilizado por la Inspección.|
|RS-005|Una Opción seleccionada debe pertenecer a la misma Pregunta.|
|RS-006|Solo debe informarse el tipo de valor correspondiente a la naturaleza de la<br>Pregunta.|
|RS-007|Formulario/Sede debe ser coherente con el Negocio del Equipo del Formulario.|
|RS-008|La Fecha/Hora operativa y la fecha técnica de persistencia son conceptos<br>diferentes.|
|RS-009|La Fecha/Hora operativa de una Inspección se normaliza obligatoriamente al<br>minuto, con segundos y fracciones en cero, tanto en registros con conexión como<br>en acciones sincronizadas. Para el mismo Formulario/Sede y Fecha, 08:00 y 08:03<br>identifican Inspecciones distintas. No se redondean los minutos ni se sustituye la<br>Fecha/Hora de medición por el momento de Guardado o sincronización.|
|RS-010|No deben existir periodos de alcance superpuestos para la misma combinación<br>funcional.|
|RS-011|Auditoría no sustituye los datos operativas.|
|RS-012|La sincronización offline debe revalidarse en servidor antes de aplicar cambios.|
|RS-013|La resolución del Formulario aplicable debe devolver cero, uno o múltiples<br>resultados de forma controlada; únicamente un resultado permite continuar con la<br>captura.|
|RS-014|ms_formularios no requiere ms_procesos_id, ms_categorias_proceso_id ni<br>cat_negocios_id si dichos valores son derivables mediante ms_equipos_id.|
|RS-015|h_inspecciones debe conservar config_formularios_sedes_id como referencia del<br>contexto exacto de captura.|

<!-- pdf p.290 -->
|**ID**|**Condición de sistema**|
|---|---|
|RS-016|cat_tipos_formulario no debe incorporar dependencias directas hacia Proceso,<br>Equipo, Negocio o Sede.|
|RS-017|La validación de aplicabilidad única puede implementarse en servicio/backend o<br>mediante estrategia física definida por Desarrollo/DBA, sin requerir una nueva<br>entidad funcional.|

La ocultación de vistas o acciones no autorizadas se complementa con revalidación en backend. La autorización no sustituye el alcance y el alcance no otorga una capacidad inexistente. Cada Guardado debe conservar la integridad de Inspección y Respuestas; una validación fallida no confirma una Inspección parcial. 

La captura modificada sin guardar exige confirmación antes de descartarse al abandonar el contexto. La confirmación permite decidir sobre los cambios locales y no equivale a un Guardado exitoso. Los textos literales de interfaz no se convierten en nuevas reglas por su presentación visual.
