---
titulo: "7.2 Validaciones y constraints"
tipo: reglas
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 255-261
---
# 7.2 Validaciones y constraints

## 7.2. Validaciones y Constraints

Las validaciones se distinguen por el nivel en el que puede comprobarse su condición. Una clave foránea acredita existencia referencial; no acredita por sí sola autorización, vigencia, estado efectivo ni pertenencia al Formulario correcto. Las restricciones físicas son exclusivamente las descritas en el Capítulo 6. Ninguna validación funcional agrega tablas, columnas o restricciones físicas por inferencia. 

Todas las tablas propias incluyen al final seis atributos de auditoría, exactamente en este orden: fecha_creacion datetime NOT NULL, fecha_actualizacion datetime NULL, fecha_autorizo datetime NULL, creado_por varchar(100) NOT NULL, actualizado_por varchar(100) NULL y autorizado_por varchar(100) NOT NULL. La obligación incluye maestras, catálogos, configuraciones, relaciones, operativas, históricas y las propias tablas de Auditoría Funcional. Si existe autorización efectiva, autorizado_por identifica a quien autoriza y fecha_autorizo registra su fecha y hora reales. Cuando no aplica, no existe o no se requiere autorización en el flujo, autorizado_por copia el ID de creado_por y fecha_autorizo permanece NULL; esta asignación no representa una aprobación efectiva ni agrega un flujo, un rol o una pantalla. No se inventan autorizadores ni fechas para completar campos obligatorios. Si una autorización requerida aún está pendiente, Arquitectura y DBA deben resolver su representación compatible con autorizado_por NOT NULL. Los códigos RN y RS existentes se conservan; estos criterios de estandarización no se renumeran como funcionalidades nuevas. 

## 7.2.1. Validaciones de entidad

## Identidad y referencia

Ámbito: Todas las tablas. 

Condición: PK no nula y única; cada FK informada debe referenciar un registro existente. 

Resultado exigido: No confirmar una referencia inexistente. La nulabilidad es la declarada en 6.2. 

Reglas relacionadas: Modelo de datos. 

## Unicidad de catálogos

Ámbito: cat_estados; cat_tipos_formulario; cat_tipos_pregunta; cat_acciones_auditoria; cat_tipos_objeto_auditoria. 

Condición: Cada código es único dentro de su catálogo. En cat_unidades_medida, nombre y nomenclatura tienen unicidad individual. 

Resultado exigido: Evitar duplicar identificaciones de catálogo; no extender estas restricciones a otros nombres sin una definición expresa. 

Reglas relacionadas: Modelo de datos.

<!-- pdf p.256 -->
## Relación Negocio/Sede

Ámbito: config_negocios_sedes. 

Condición: No repetir la combinación ms_negocios_id + ms_sedes_id. 

Resultado exigido: Conservar una relación única para el par. 

Reglas relacionadas: RN-002. 

## Nombres en la jerarquía

Ámbito: ms_categorias_proceso; ms_procesos; ms_equipos. 

Condición: Aplicar la unicidad del nombre dentro del padre correspondiente. 

Resultado exigido: Evitar duplicar Categoría por Negocio, Proceso por Categoría o Equipo por Proceso. 

Reglas relacionadas: RN-001. 

## Aplicación territorial

Ámbito: config_formularios_sedes. 

Condición: No repetir ms_formularios_id + config_negocios_sedes_id. 

Resultado exigido: No crear dos aplicaciones de la misma definición en el mismo contexto. Reglas relacionadas: RN-006. 

## Orden de Pregunta

Ámbito: ms_preguntas. 

Condición: No repetir el orden dentro de un Formulario. 

Resultado exigido: Mantener orden inequívoco sin inventar un valor inicial. 

Reglas relacionadas: RN-012. 

## Código de variable

Ámbito: ms_preguntas. 

Condición: El ID interno es independiente del codigo_variable. El código es obligatorio para Preguntas que generan Respuesta y NULL para Título/División; es único globalmente cuando existe, estable y no reutilizable. 

Resultado exigido: No exigir código como condición de captura cuando negocio aún no lo ha proporcionado. La unicidad funcional no convierte el índice no UNIQUE en un constraint físico. 

Reglas relacionadas: Identidad de variable.

<!-- pdf p.257 -->
## Configuración numérica

Ámbito: config_preguntas_numericas. 

Condición: Solo corresponde a Pregunta numérica; unidad general obligatoria y pares de límites completos y ordenados. 

Resultado exigido: No aceptar una configuración incompleta o con mínimo mayor que máximo. 

Reglas relacionadas: RN-007; RN-008. 

## Configuración por Sede

Ámbito: config_preguntas_sedes. 

Condición: Una sola configuración por Pregunta + Formulario/Sede. La Pregunta pertenece al Formulario configurado. 

Resultado exigido: Conservar la particularidad en la aplicación correcta. 

Reglas relacionadas: RN-008; RN-009. 

## Opciones

Ámbito: config_preguntas_opciones. 

Condición: La Opción corresponde a Pregunta de Opción múltiple; orden y valor son únicos dentro de la Pregunta. 

Resultado exigido: No aceptar una alternativa ajena o duplicada. 

Reglas relacionadas: RS-005. 

## Inspección única

Ámbito: h_inspecciones. 

Condición: No repetir config_formularios_sedes_id + fecha_hora_inspeccion. 

Resultado exigido: Recuperar la existente cuando corresponda; no confirmar una segunda Inspección con la misma clave. 

Reglas relacionadas: RN-010. 

## Respuesta única

Ámbito: h_respuestas. 

Condición: Como máximo una Respuesta por Inspección + Pregunta. 

Resultado exigido: Modificar el valor de la Respuesta correspondiente; no crear duplicidad. 

Reglas relacionadas: RN-013; RN-014.

<!-- pdf p.258 -->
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

Condición: Entero o número con uno o dos decimales y separador punto; cero es un dato, no ausencia. Debe cumplir ambos rangos efectivos configurados. 

Resultado exigido: Más de dos decimales o un rango incumplido bloquean Guardado; el error identifica el campo. 

Reglas relacionadas: RN-022; RN-026; RN-027; RN-DEC-001; RN-DEC-002. 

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

<!-- pdf p.259 -->
## Identidad de sincronización

Ámbito: h_acciones_sincronizacion. 

Condición: accion_id conserva la identidad en los reintentos. Resultado: APLICADA, RECHAZADA o DUPLICADA. 

Resultado exigido: Una repetición no vuelve a aplicar los cambios; los estados locales no amplían el dominio físico. 

Reglas relacionadas: RN-030; RNF-006. 

Las restricciones físicas UNIQUE, las PK y las FK se mantienen con los campos definidos en el Capítulo 6. En config_preguntas_numericas, ms_preguntas_id es simultáneamente PK y FK y admite como máximo una configuración general por Pregunta. Los índices de búsqueda sin UNIQUE no acreditan exclusión temporal de alcances ni unicidad funcional del Formulario aplicable. No se deduce una eliminación en cascada ni un CHECK adicional de estas validaciones. 

## 7.2.2. Validaciones de dominio Estructura efectiva

La pertenencia del Equipo se recorre hacia Proceso, Categoría y Negocio. La aplicación territorial requiere la relación Negocio/Sede. La inactivación de un padre vuelve no efectivos a sus descendientes sin cambiar físicamente el estado de cada hijo. Reactivar el padre no reactiva a un hijo INACTIVO. 

Reglas relacionadas: RN-001; RN-002; RN-028. 

## Formulario aplicable

Se consulta la combinación Equipo + Negocio/Sede + Tipo. Deben ser coherentes la jerarquía del Equipo, el Negocio de la relación territorial y la aplicación del Formulario. Solo una definición ACTIVA y aplicable habilita captura. 

Reglas relacionadas: RN-005; RN-006; RN-031; RN-032; RN-037; RN-038; RN-039. 

## Efectividad de la Pregunta

Se obtiene el conjunto de Preguntas del Formulario resuelto. Las Preguntas ocultas en la Sede, INACTIVAS y Título/División no participan en obligatoriedad. La configuración de ocultamiento conserva la definición y su trazabilidad. 

Reglas relacionadas: RN-009; RN-025. 

## Unidad y límites efectivos

El Rango de Valor procede de la configuración general. La Unidad y la Especificación particulares de la Sede sustituyen sus valores generales cuando están configuradas; la ausencia de particularidad conserva la configuración general. Ambos rangos efectivos configurados se validan antes de guardar. Cuando ambos rangos están configurados, la Especificación efectiva debe estar contenida en el Rango de Valor general. Los límites son inclusivos: Rango mínimo ≤ Especificación mínima ≤ Valor ≤ Especificación máxima ≤ Rango máximo. Cada par de límites es opcional, se informa completo y cumple mínimo ≤ máximo; los límites ausentes no se presuponen. La configuración particular por Sede reemplaza la Especificación general, mantiene la contención y no modifica el Rango de Valor general.

<!-- pdf p.260 -->
Reglas relacionadas: RN-007; RN-008; RN-026; RN-027. 

## Fecha y edición

Se permite registrar y editar Inspecciones del día actual y días anteriores con autorización y alcance vigentes. No se admiten fechas futuras. No se establece límite de antigüedad de 30 días. Un Formulario actualmente INACTIVO impide editar sus Inspecciones y conserva su consulta histórica. 

Reglas relacionadas: RN-028; RN-010. 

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

Las RS se aplican junto con las reglas del dominio. RS-009 conserva su carácter de posibilidad de normalización: no fija una resolución temporal diferente de los minutos reales expuestos por la interfaz. RS-017 no declara una restricción física adicional ni selecciona una implementación.

<!-- pdf p.261 -->
|**ID**|**Condición de sistema**|
|---|---|
|RS-001|La Inspección se crea únicamente después de un Guardado válido.|
|RS-002|Cambiar Fecha, Hora, Equipo o Tipo de Formulario no debe crear registros por sí<br>mismo.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend no es<br>suficiente.|
|RS-004|Una Pregunta debe pertenecer al Formulario utilizado por la Inspección.|
|RS-005|Una Opción seleccionada debe pertenecer a la misma Pregunta.|
|RS-006|Solo debe informarse el tipo de valor correspondiente a la naturaleza de la<br>Pregunta.|
|RS-007|Formulario/Sede debe ser coherente con el Negocio del Equipo del Formulario.|
|RS-008|La Fecha/Hora operacional y la fecha técnica de persistencia son conceptos<br>diferentes.|
|RS-009|Segundos/fracciones pueden normalizarse cuando la UI no los expone.|
|RS-010|No deben existir periodos de alcance superpuestos para la misma combinación<br>funcional.|
|RS-011|Auditoría no sustituye los datos operacionales.|
|RS-012|La sincronización offline debe revalidarse en servidor antes de aplicar cambios.|
|RS-013|La resolución del Formulario aplicable debe devolver cero, uno o múltiples<br>resultados de forma controlada; únicamente un resultado permite continuar con la<br>captura.|
|RS-014|ms_formularios no requiere ms_procesos_id, ms_categorias_proceso_id ni<br>ms_negocios_id si dichos valores son derivables mediante ms_equipos_id.|
|RS-015|h_inspecciones debe conservar config_formularios_sedes_id como referencia del<br>contexto exacto de captura.|
|RS-016|cat_tipos_formulario no debe incorporar dependencias directas hacia Proceso,<br>Equipo, Negocio o Sede.|
|RS-017|La validación de aplicabilidad única puede implementarse en servicio/backend o<br>mediante estrategia física definida por Desarrollo/DBA, sin requerir una nueva<br>entidad funcional.|

La ocultación de vistas o acciones no autorizadas se complementa con revalidación en backend. La autorización no sustituye el alcance y el alcance no otorga una capacidad inexistente. Cada Guardado debe conservar la integridad de Inspección y Respuestas; una validación fallida no confirma una Inspección parcial. 

La captura modificada sin guardar exige confirmación antes de descartarse al abandonar el contexto. La confirmación permite decidir sobre los cambios locales y no equivale a un Guardado exitoso. Los textos literales de interfaz no se convierten en nuevas reglas por su presentación visual.
