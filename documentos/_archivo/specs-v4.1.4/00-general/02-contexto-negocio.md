---
titulo: "1.2 Contexto del negocio y problemática"
tipo: general
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 15-19
---
# 1.2 Contexto del negocio y problemática

## 1.2. Contexto del Negocio

APUNTASA se utiliza como herramienta de ingreso de parámetros operativos de los procesos productivos. Durante las campañas de producción, los operadores observan lecturas en los sensores, equipos o pantallas HMI y las registran en los Formularios correspondientes a su estación o etapa del proceso. La frecuencia habitual es horaria, aunque determinadas condiciones pueden requerir registros adicionales o más frecuentes. 

La estructura operativa objetivo se organiza como Negocio → Categoría de Proceso → Proceso → Equipo, y Planta/Sede funciona como una dimensión vinculada al Negocio que establece el lugar de aplicación de la captura. En el levantamiento se identificaron Harina y Aceite de Pescado y Omega; se prevé incorporar CHD y, eventualmente, otros negocios sin desarrollar pantallas rígidas para cada uno. 

Los Formularios se asocian a Equipos y a Tipos de Formulario. Permiten definir los parámetros que deben ingresarse y las validaciones aplicables; una misma definición podrá reutilizarse en distintas Plantas/Sedes, con particularidades autorizadas por centro cuando sea necesario. 

Cada ingreso de datos se registra como una Inspección asociada a un Formulario, una Planta/Sede y una Fecha/Hora operacionales determinadas. Las Respuestas conservan los valores digitados por el operador y deben poder distinguirse por cada periodo, sin reutilizar ni sobrescribir involuntariamente valores de otra Hora o Fecha. 

Los resultados deben conservarse para su revisión, corrección autorizada y trazabilidad. A partir de ellos pueden obtenerse cálculos de cumplimiento de parámetros y de oportunidad de registro, resúmenes, gráficos y reportes. Estos usos son derivados de los datos ingresados; APUNTASA no es la fuente de medición automática ni la plataforma corporativa principal de visualización.

<!-- pdf p.16 -->
## Conce <mark>p</mark> tos funcionales de referencia

|**Concepto**|**Significado en este capítulo**|
|---|---|
|Negocio|Nivel superior que contextualiza la estructura operativa del<br>módulo.|
|Planta/Sede|Centro de producción en el que se capturan lecturas operativas y<br>se aplican formularios autorizados.|
|Categoría de Proceso|Agrupación funcional de Procesos dentro de un Negocio.|
|Proceso|Agrupa Equipos dentro de la estructura operativa.|
|Equipo|Nivel operativo asociado a la captura; representa el equipo cuyas<br>variables se registran mediante un Formulario.|
|Tipo de Formulario|Clasificación transversal del Formulario: CTP, CTQ, Pruebas o<br>Reg. PROD.|
|Formulario|Plantilla configurable con las variables o Preguntas que el<br>operador debe completar al registrar parámetros.|
|Pregunta|Elemento del Formulario que puede producir una Respuesta o<br>actuar como elemento de organización visual.|
|Inspección|Registro de captura correspondiente a un Formulario, una Sede y<br>una Fecha/Hora operacionales.|
|Respuesta|Valor digitado para una variable o Pregunta dentro de una<br>Inspección.|
|Alcance de Datos|Delimitación de Negocio/Sede y Tipo de Formulario disponible<br>para un Usuario.|

## 1.2.1. Problemática que resuelve

La reconstrucción de APUNTASA responde a limitaciones de un sistema de ingreso manual de información operativa cuya configuración se encuentra parcialmente rígida, presenta diferencias entre negocios y puede generar dificultades de registro por conectividad o rendimiento. El modelo de NOVA debe facilitar que los operadores capturen datos oportunos, consistentes y verificables, y que la Gerencia de Procesos Industriales pueda administrarlos sin depender continuamente de cambios de programación.

<!-- pdf p.17 -->
|**Problemática**|**Necesidad funcionalque debe resolver el modelo**|
|---|---|
|Diferencias y rigidez entre<br>negocios y procesos|Unificar el modelo de captura para los negocios actuales y<br>futuros, diferenciando Negocio, Planta/Sede, Categoría de<br>Proceso, Proceso y Equipo, sin introducir una jerarquía<br>incorrecta.|
|Procesos, equipos y<br>formularios configurados<br>rígidamente|Permitir administrar Negocios, Procesos, Equipos,<br>Formularios y Preguntas con flexibilidad; nuevas<br>necesidades de planta no deberían requerir tickets de<br>desarrollo por cada alta.|
|Necesidad de<br>particularización por Sede|Una Planta/Sede puede necesitar rangos o características<br>específicos para sus variables. La solución debe soportarlos<br>sin duplicar innecesariamente las plantillas comunes.|
|Confusión entre Tipo de<br>Formulario y Formulario|CTP, CTQ, Pruebas y Reg. PROD. son Tipos de Formulario<br>del catálogo transversal. El Formulario es la definición<br>concreta asociada al contexto operativo. Ambos conceptos<br>deben permanecer diferenciados.|
|Riesgo de ambigüedad al<br>resolver el Formulario<br>aplicable|Cuando el Usuario selecciona un Tipo de Formulario para<br>registrar resultados, el sistema debe poder determinar de<br>forma unívoca cuál es el Formulario aplicable al Equipo y a<br>la Planta/Sede correspondientes. La existencia de múltiples<br>Formularios activos simultáneamente aplicables al mismo<br>contexto produciría una configuración inconsistente.|
|Pérdida o sobrescritura de<br>información entre Horas o<br>Fechas|Cada captura pertenece a su Fecha y Hora operacionales.<br>Cambiar de periodo no debe copiar, sustituir ni eliminar<br>inadvertidamente datos anteriores.|
|Falta de separación entre<br>permiso y alcance de datos|La capacidad funcional otorgada por Seguridad NOVA no<br>debe interpretarse como acceso global a todos los datos de<br>APUNTASA. El módulo debe delimitar sobre qué<br>Negocio/Sede y Tipo de Formulario puede operar el Usuario.|
|Necesidad de trazabilidad<br>funcional|Los cambios relevantes realizados sobre configuraciones y<br>datos deben poder relacionarse con el actor, la operación y<br>el objeto afectado, sin convertir la Auditoría en la fuente del<br>estado vigente.|
|Necesidad de explotación<br>consistente|Los indicadores, resúmenes y consultas deben elaborarse a<br>partir de registros capturados y consistentes, evitando datos<br>divergentes y cargas innecesarias en el servidor.|

<!-- pdf p.18 -->
|**Problemática**|**Necesidad funcionalque debe resolver el modelo**|
|---|---|
|Limitaciones de<br>conectividad y captura<br>móvil|La captura móvil conserva localmente las acciones durante<br>interrupciones de conectividad. La sincronización posterior<br>aplica las reglas de idempotencia, revalidación y prevalencia<br>de modificaciones definidas para el módulo.|

## Resultado esperado del modelo funcional

El modelo funcional de NOVA APUNTASA debe permitir comprender, sin información externa, cómo se configura el contexto y cómo se captura, valida, conserva y utiliza posteriormente cada dato operacional. Al menos, debe responder las siguientes preguntas: 

¿Qué contexto operativo corresponde a un Equipo? 

¿Qué Formulario aplica a un Equipo, Planta/Sede y Tipo de Formulario determinados? 

¿Qué Preguntas y configuraciones deben utilizarse durante una captura? 

¿Qué valores fueron digitados por el operador para una Fecha y Hora operacionales determinadas? 

¿Qué resultados fueron registrados y qué configuración los originó? 

¿Qué datos puede operar un Usuario dentro de APUNTASA? 

¿Qué indicadores, consultas o reportes pueden derivarse de los registros operativos disponibles? 

¿Qué cambios funcionales relevantes fueron realizados y por quién? 

Si se habilita captura sin conexión, ¿cómo se sincronizan los registros evitando duplicidades o conflictos?

<!-- pdf p.19 -->
## 2. VISIÓN DEL DOMINIO

Este capítulo define cómo se divide conceptualmente NOVA APUNTASA, qué responsabilidad pertenece a cada Bounded Context, cómo se relacionan dichos contextos y qué significado deben conservar los principales términos utilizados por negocio, análisis funcional, desarrollo, arquitectura, datos y QA. 

La Visión del Dominio establece los límites funcionales del módulo. Su finalidad es impedir que una referencia técnica, una dependencia de datos o una similitud de términos provoque la transferencia incorrecta de responsabilidades entre contextos. 

Este capítulo no sustituye la definición detallada de entidades del Capítulo 3, los procesos cross-domain del Capítulo 4, los casos de uso del Capítulo 5, el Modelo de Datos del Capítulo 6 ni la matriz consolidada de Reglas de Negocio del Capítulo 7. Cuando sea necesario mencionar una regla para explicar el límite de un contexto, se hará únicamente con el nivel de detalle requerido para comprender su responsabilidad. 

## Principio transversal de separación de responsabilidades

NOVA APUNTASA separa explícitamente seis responsabilidades del dominio: estructura operativa, configuración de Formularios, registro de Resultados, alcance de datos, auditoría funcional y sincronización offline. Cada una constituye un Bounded Context con responsabilidad propia. 

Una entidad o proceso puede consumir información originada en otro contexto sin apropiarse de su responsabilidad. Del mismo modo, una referencia entre contextos no convierte al consumidor en fuente maestra del dato. 

## Estructura Operativa → Gestión de Formularios → Registro de Resultados → Consulta y Explotación

## Seguridad NOVA → determina qué puede hacer el Usuario

## APUNTASA → determina sobre qué datos puede hacerlo

La separación entre permiso y alcance es obligatoria. Seguridad NOVA administra identidad, autenticación, Roles, Perfiles y Permisos. APUNTASA administra el alcance de datos propio del módulo. Ninguna de estas dos dimensiones sustituye a la otra.
