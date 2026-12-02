---
titulo: "2.1 Mapa de contextos (BCs, relaciones, Core/Supporting/Generic)"
tipo: dominio
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 18-29
---
# 2.1 Mapa de contextos (BCs, relaciones, Core/Supporting/Generic)

## 2.1. Mapa de Contextos

El Mapa de Contextos muestra los límites funcionales de los seis Bounded Contexts de APUNTASA y las dependencias necesarias entre ellos. Su lectura debe realizarse desde la responsabilidad del dominio y no únicamente desde las relaciones que posteriormente existan en el modelo de datos. 

|**Código**|**Bounded**<br>**Context**|**Responsabilidad principal**|
|---|---|---|
|APU-<br>BC01|Estructura<br>Operativa|Mantener la estructura de Negocios, Plantas/Sedes,<br>Categorías de Proceso, Procesos, Equipos y catálogos<br>compartidos.|

<!-- pdf p.19 -->
|**Código**|**Bounded**<br>**Context**|**Responsabilidad principal**|
|---|---|---|
|APU-<br>BC02|Gestión<br>Formularios|Definir Formularios, Preguntas, opciones, reglas numéricas<br>y configuraciones particulares por Planta/Sede.|
|APU-<br>BC03|Registro<br>Resultados|Registrar Inspecciones y Respuestas para un<br>Formulario/Sede en una Fecha y Hora determinadas.|
|APU-<br>BC04|Alcance Datos|Determinar sobre qué Negocio/Sede y Tipo de Formulario<br>puede operar un Usuario dentro de APUNTASA.|
|APU-<br>BC05|Auditoría<br>Funcional|Conservar evidencia estructurada de cambios funcionales<br>relevantes ejecutados dentro del módulo.|
|APU-<br>BC06|Sincronización<br>Offline|Controlar acciones originadas sin conectividad, evitar<br>reprocesamientos y coordinar su aplicación sobre el registro<br>operativo.|

## 2.1.1. Identificación de Bounded Contexts

## APU-BC01 — Estructura Operativa

**Pregunta que responde:** ¿Sobre qué estructura operativa se configuran y ejecutan los controles administrados por APUNTASA? 

## Propósito

Estructura Operativa administra los elementos maestros que permiten contextualizar los Formularios, los Resultados y el alcance de datos del módulo. Su responsabilidad es proporcionar una estructura consistente y vigente sobre la cual puedan operar los demás contextos. 

## Responsabilidades

Mantener Negocios. 

Mantener Plantas/Sedes. 

Mantener la relación entre Negocio y Planta/Sede. 

Mantener Categorías de Proceso asociadas a un Negocio. 

Mantener Procesos asociados a una Categoría de Proceso. 

Mantener Equipos asociados a un Proceso.

<!-- pdf p.20 -->
Proporcionar los Tipos de Formulario utilizados por Gestión Formularios y Alcance Datos. 

Proporcionar los Tipos de Pregunta utilizados por Gestión Formularios. 

Proporcionar las Unidades de Medida disponibles para configuración. 

Determinar si una cadena operativa se encuentra funcionalmente disponible para nuevas operaciones. 

## Principios y precisiones del contexto

La jerarquía principal es Negocio → Categoría de Proceso → Proceso → Equipo. 

La Planta/Sede es una dimensión independiente relacionada con Negocio; no constituye un nivel padre de Categoría de Proceso. 

Cuando el sistema anterior utilice el término Subproceso para el nivel operativo previo al Formulario, se interpreta como Equipo únicamente cuando corresponda a la estructura validada para NOVA APUNTASA. 

La vigencia efectiva de un elemento depende de su propio estado y del estado de los padres funcionales requeridos. 

## Límites

No crea Formularios ni define Preguntas. 

No registra Inspecciones ni Respuestas. 

No asigna alcance a Usuarios. 

No administra Usuarios, Roles, Perfiles ni Permisos. 

No utiliza Auditoría como fuente del estado vigente. 

## Resultado funcional

Proporciona una estructura operativa válida y coherente que puede ser utilizada por Gestión Formularios, Registro Resultados, Alcance Datos y las capacidades de consulta del módulo. 

## APU-BC02 — Gestión Formularios

**Pregunta que responde:** ¿Qué información debe capturarse, cómo se estructura un Formulario y qué configuración general o específica por Planta/Sede determina su comportamiento? 

## Propósito

Gestión Formularios administra la definición funcional de los controles utilizados por APUNTASA. Define los Formularios, sus Preguntas, la naturaleza de cada Pregunta y las configuraciones generales o específicas que determinan cómo deben presentarse y validarse durante la captura. 

## Responsabilidades

Crear y mantener Formularios.

<!-- pdf p.21 -->
Asociar cada Formulario con un Equipo. 

Clasificar cada Formulario mediante un Tipo de Formulario. 

Determinar en qué Plantas/Sedes se encuentra habilitado un Formulario. 

Crear y mantener Preguntas y su orden dentro del Formulario. 

Definir la obligatoriedad de captura de cada Pregunta. El Código Variable externo es opcional y no se solicita en la interfaz. 

Configurar Preguntas Numéricas. 

Configurar opciones para Preguntas de Opción múltiple. 

Configurar particularidades por Planta/Sede. 

Ocultar Preguntas en Plantas/Sedes específicas. 

Proporcionar a Registro Resultados una definición unívoca del Formulario aplicable. 

## Principios y precisiones del contexto

El Formulario se crea asociado a un Equipo. Negocio, Categoría de Proceso y Proceso se derivan desde la jerarquía del Equipo. 

CTP, CTQ, Pruebas y Reg. PROD. constituyen un catálogo transversal de Tipos de Formulario. 

Tipo de Formulario no equivale a Formulario. 

La disponibilidad operativa de un Tipo de Formulario depende de que exista un Formulario ACTIVO y aplicable dentro del contexto seleccionado. 

En Ingreso de Resultados el Usuario selecciona Tipo de Formulario, no Nombre de Formulario. 

Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como máximo un Formulario ACTIVO aplicable. Cero implica no disponibilidad; más de uno implica configuración inconsistente. 

El Nombre del Formulario se conserva para administración y trazabilidad. 

## Límites

No registra Inspecciones ni Respuestas operativas. 

No determina permisos de Seguridad. 

No asigna alcance a Usuarios. 

No administra la jerarquía maestra de Estructura Operativa. 

No convierte Auditoría en un sistema de versionamiento de Formularios. 

## Resultado funcional

<!-- pdf p.22 -->
Proporciona una definición completa y unívoca del Formulario que debe utilizarse para una captura determinada, incluyendo Preguntas, obligatoriedad, visibilidad, opciones, unidades y reglas numéricas aplicables. 

## APU-BC03 — Registro Resultados

**Pregunta que responde:** ¿Qué resultados fueron registrados para un Formulario/Sede en una Fecha y Hora determinadas? 

## Propósito

Registro Resultados administra la ejecución operativa de los Formularios. Conserva las Inspecciones y las Respuestas generadas durante la captura y proporciona la fuente operativa de la información utilizada posteriormente por Resumen, Reportes y Gráficos. 

## Responsabilidades

Recuperar la configuración vigente necesaria para una captura. 

Crear una Inspección únicamente cuando la operación de Guardado sea válida. 

Recuperar una Inspección existente para la misma combinación funcional. 

Registrar y modificar Respuestas. 

Validar obligatoriedad y coherencia de las Respuestas. 

Aplicar las reglas de captura definidas por Gestión Formularios. 

Conservar resultados separados por Fecha y Hora. 

Proporcionar información para Resumen del Día, Reportes y Gráficos. 

## Principios y precisiones del contexto

La Inspección se asocia al Formulario/Sede concreto utilizado, no directamente al Tipo de Formulario. 

La identidad funcional se basa en Formulario/Sede + Fecha/Hora. 

Cambiar de Hora o Fecha no crea, copia, elimina ni modifica información por sí mismo. 

La misma estructura de Formulario se mantiene al navegar entre las Horas del mismo contexto y Tipo de Formulario. 

Cada Hora mantiene sus propios valores guardados. 

El Resumen utiliza la Hora operativa real, no identificadores ficticios como Hora01. 

## Límites

No crea ni modifica la definición de Formularios. 

No administra Preguntas. 

No define el alcance del Usuario.

<!-- pdf p.23 -->
No administra Roles o Perfiles. 

No modifica la Estructura Operativa. 

No utiliza Auditoría como fuente del valor actual. 

## Resultado funcional

Conserva el registro operativa de cada ejecución del Formulario y sus Respuestas, preservando la identidad funcional de la Inspección y la independencia entre Fechas y Horas. 

**APU-BC04 — Alcance Datos** 

**Pregunta que responde:** ¿Sobre qué Negocio/Sede y Tipo de Formulario puede operar un Usuario dentro de APUNTASA? 

## Propósito

Alcance Datos delimita la información de APUNTASA sobre la cual un Usuario puede ejercer capacidades que ya posee mediante Seguridad NOVA. Separa explícitamente autorización funcional y alcance de información. 

## Responsabilidades

Asignar alcance a un Usuario. 

Relacionar el alcance con una combinación Negocio/Sede. 

Relacionar el alcance con un Tipo de Formulario. 

Mantener la vigencia temporal del alcance. 

Determinar si un alcance se encuentra vigente. 

Proporcionar las combinaciones de datos disponibles para el Usuario. 

Filtrar Formularios y Resultados según el alcance vigente. 

## Principios y precisiones del contexto

Configurar Accesos utiliza exclusivamente Negocio → Planta/Sede → Tipo de Formulario. 

Los Tipos de Formulario utilizados en el alcance provienen del catálogo transversal del módulo. 

Tener alcance no concede una capacidad funcional. 

Tener una capacidad funcional no concede acceso global a todos los datos. 

## Límites

No autentica Usuarios. 

No crea Usuarios.

<!-- pdf p.24 -->
No administra Roles ni Perfiles. 

No concede permisos funcionales. 

No configura Formularios. 

No registra Resultados. 

No utiliza Categoría, Proceso, Equipo o Nombre de Formulario como niveles de configuración de alcance. 

## Resultado funcional

Permite que APUNTASA determine sobre qué datos puede operar un Usuario, manteniendo separada la capacidad funcional otorgada por Seguridad NOVA. 

## APU-BC05 — Auditoría Funcional

**Pregunta que responde:** ¿Qué cambio funcional ocurrió, quién lo ejecutó, cuándo, sobre qué objeto y qué valor fue modificado? 

## Propósito

Auditoría Funcional conserva evidencia estructurada de las operaciones funcionales relevantes realizadas dentro de APUNTASA. Registra hechos ocurridos y permite reconstruir cambios sin convertirse en la fuente del estado vigente de las entidades operativas. 

## Responsabilidades

Registrar operaciones funcionales relevantes. 

Identificar al actor que ejecutó una operación. 

Identificar la acción realizada y el objeto afectado. 

Registrar valores anteriores y posteriores. 

Agrupar varios cambios bajo una misma operación funcional. 

Conservar trazabilidad de cambios en estructura, Formularios, Resultados y Alcance. 

## Principios y precisiones del contexto

Auditoría registra hechos; no autoriza operaciones. 

Abrir una pantalla, navegar, filtrar o visualizar un Reporte no constituye por sí mismo un cambio funcional auditable. 

Errores técnicos, timeouts y telemetría pertenecen a observabilidad técnica. 

## Límites

No concede permisos. 

No decide alcance.

<!-- pdf p.25 -->
No mantiene el estado vigente de los objetos auditados. 

No sustituye las Inspecciones ni las Respuestas. 

No reemplaza logging técnico. 

No constituye un mecanismo de versionamiento de Formularios. 

## Resultado funcional

Permite determinar quién ejecutó una operación funcional relevante, qué objeto fue afectado, cuándo ocurrió y qué cambió. 

## APU-BC06 — Sincronización Offline

**Pregunta que responde:** ¿Cómo se procesa de forma segura e idempotente una acción originada sin conectividad? 

## Propósito

Sincronización Offline administra la recepción y el resultado de acciones originadas en un cliente o dispositivo cuando la comunicación con el servidor no se encuentra disponible de manera continua. Su responsabilidad principal es evitar reprocesamientos y coordinar que las acciones sean revalidadas antes de modificar información operativa. 

## Responsabilidades

Identificar cada acción mediante un identificador único. 

Mantener referencia del Usuario que originó la acción. 

Identificar el tipo de acción. 

Registrar contexto temporal técnico de origen y recepción. 

Determinar el resultado de la sincronización. 

Registrar motivo de rechazo. 

Detectar reenvíos de una acción ya procesada. 

Coordinar la aplicación de la operación mediante Registro Resultados. 

## Principios y precisiones del contexto

Una acción repetida con el mismo identificador no debe ejecutarse nuevamente. 

El servidor debe revalidar las reglas funcionales antes de aplicar el cambio. 

No se utiliza una política automática de último valor recibido gana. 

## Límites

No define Formularios. 

No administra Preguntas.

<!-- pdf p.26 -->
No reemplaza Registro Resultados. 

No concede permisos. 

No determina alcance. 

No redefine las reglas de validación de Registro Resultados. 

No convierte la fecha del dispositivo en Fecha/Hora operativa de Inspección. 

## Resultado funcional

Permite procesar acciones offline de forma trazable e idempotente, manteniendo al servidor como fuente de verdad y delegando la modificación operativa al contexto responsable. 

## 2.1.2. Relaciones entre Contextos

Los Bounded Contexts colaboran mediante información explícita. La siguiente matriz describe las dependencias principales y la responsabilidad que debe permanecer en cada lado de la relación. 

|**Relación**|**Qué intercambia**|**Regla de responsabilidad**|
|---|---|---|
|BC01 → BC02|Equipo, Negocio/Sede, Tipo de<br>Formulario, Tipo de Pregunta y<br>Unidad de Medida.|BC01 define estructura y<br>catálogos; BC02 define el<br>Formulario.|
|BC01 → BC03|Vigencia efectiva de la cadena<br>operativa y relación<br>Negocio/Sede.|BC01 determina si la estructura es<br>utilizable; BC03 registra<br>Resultados.|
|BC01 → BC04|Negocio/Sede y Tipo de<br>Formulario.|BC01 proporciona contexto; BC04<br>determina alcance del Usuario.|
|BC01 → BC05|Cambios relevantes sobre<br>maestros y relaciones.|BC05 conserva evidencia; no<br>administra la estructura.|
|BC02 → BC03|Formulario/Sede, Preguntas,<br>obligatoriedad, opciones, Unidad y<br>reglas aplicables.|BC02 define qué y cómo se<br>captura; BC03 registra el<br>resultado.|
|BC02 → BC04|Tipo de Formulario y Formularios<br>aplicables al contexto.|BC04 filtra por alcance; no<br>modifica el Formulario.|

<!-- pdf p.27 -->
|**Relación**|**Qué intercambia**|**Regla de responsabilidad**|
|---|---|---|
|BC02 → BC05|Cambios relevantes de<br>Formularios, Preguntas y<br>configuraciones.|BC05 registra evidencia; no<br>versiona el Formulario.|
|BC03 → BC05|Creación de Inspecciones y<br>modificaciones relevantes de<br>Respuestas.|BC03 conserva el dato operativa;<br>BC05 conserva trazabilidad.|
|BC04 → BC03|Confirmación del alcance vigente<br>para Usuario + Negocio/Sede +<br>Tipo de Formulario.|BC04 delimita datos; BC03<br>ejecuta la operación.|
|BC04 → BC05|Asignaciones y retiros de alcance.|BC05 registra el hecho; BC04<br>mantiene la vigencia funcional.|
|BC06 → BC03|Acción offline validada que<br>requiere aplicar un cambio<br>operativa.|BC06 controla idempotencia;<br>BC03 sigue siendo dueño del<br>registro.|
|Seguridad<br>NOVA →<br>BC03/BC04|Identidad del Usuario y<br>capacidades funcionales.|Seguridad determina qué puede<br>hacer; APUNTASA determina<br>sobre qué datos puede hacerlo.|

## Relación funcional integral

Estructura Operativa proporciona el contexto y los catálogos funcionales del módulo. 

Gestión Formularios define qué controles existen y cómo deben comportarse. 

Seguridad NOVA determina las capacidades funcionales del Usuario. 

Alcance Datos determina sobre qué Negocio/Sede y Tipo de Formulario puede ejercer dichas capacidades. 

Registro Resultados utiliza la configuración vigente y el alcance autorizado para registrar o recuperar Inspecciones y Respuestas. 

Auditoría Funcional conserva evidencia de cambios relevantes producidos por los contextos anteriores. 

Sincronización Offline controla acciones originadas sin conectividad y delega su aplicación al contexto operativa responsable.

<!-- pdf p.28 -->
Resumen, Reportes y Gráficos consumen Resultados registrados y no constituyen Bounded Contexts independientes. 

## Separación entre Seguridad NOVA y Alcance APUNTASA

**Seguridad NOVA → determina QUÉ puede hacer el Usuario** 

**APU-BC04 Alcance Datos → determina SOBRE QUÉ datos puede hacerlo** 

Los Roles no deben utilizarse como sustituto del alcance de datos. En particular, CTP, CTQ, Pruebas y Reg. PROD. no deben convertirse en Roles únicamente para restringir el acceso a información; pertenecen al catálogo de Tipos de Formulario utilizado por APUNTASA. 

## 2.1.3. Áreas Core, Supporting y Generic del Dominio

La clasificación Domain-Driven Design identifica qué contextos concentran la diferenciación funcional principal de APUNTASA y cuáles proporcionan capacidades de soporte o transversales. Esta clasificación no representa importancia técnica ni prioridad de implementación. 

|**Clasificación**|**Contextos**|**Justificación funcional**|
|---|---|---|
|Core Domain|APU-BC02 Gestión<br>Formularios; APU-BC03<br>Registro Resultados|Definen qué debe capturarse y<br>materializan la ejecución operativa del<br>control.|
|Supporting<br>Domain|APU-BC01 Estructura<br>Operativa; APU-BC04<br>Alcance Datos; APU-BC06<br>Sincronización Offline|Proporcionan contexto, delimitación de<br>información y continuidad operativa al<br>Core.|
|Generic / Cross-<br>Cutting|APU-BC05 Auditoría<br>Funcional|Conserva trazabilidad transversal sin<br>apropiarse de la lógica operativa de los<br>demás contextos.|

## Core Domain

Gestión Formularios forma parte del Core porque define la estructura del control operativa utilizado por APUNTASA. Registro Resultados forma parte del Core porque representa la ejecución efectiva de dicho control y conserva los datos que posteriormente sustentan Resumen, Reportes y Gráficos. 

## Gestión Formularios + Registro Resultados = núcleo funcional de APUNTASA

## Supporting Domain

Estructura Operativa proporciona el contexto jerárquico y los catálogos compartidos. Alcance Datos delimita sobre qué información puede operar el Usuario. Sincronización Offline permite continuidad controlada cuando existen acciones originadas sin conectividad.

<!-- pdf p.29 -->
Estos contextos son indispensables, pero no constituyen por sí solos la diferenciación principal del módulo. 

## Generic / Cross-Cutting Domain

Auditoría Funcional constituye una capacidad transversal de trazabilidad. Puede recibir información de distintos contextos, pero no ejecuta las reglas particulares de configuración, captura, alcance o sincronización. 

## Componentes externos y capacidades derivadas

Seguridad NOVA es un dominio externo y transversal; no forma parte de los seis Bounded Contexts de APUNTASA. 

Gráficos de Control y Descarga de Reportes son capacidades derivadas de consulta y explotación; no constituyen Bounded Contexts adicionales. 

Gestión de Servicios representa capacidades administrativas asociadas principalmente a Estructura Operativa; no requiere un Bounded Context independiente.
