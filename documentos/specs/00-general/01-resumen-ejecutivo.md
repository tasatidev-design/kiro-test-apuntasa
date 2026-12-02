---
titulo: "1.1 Resumen ejecutivo, propósito, alcance y stakeholders"
tipo: general
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 8-14
---
# 1.1 Resumen ejecutivo, propósito, alcance y stakeholders

## 1. INFORMACIÓN GENERAL DEL PROYECTO

Este capítulo establece la visión funcional general de NOVA APUNTASA, módulo perteneciente a la Gerencia de Procesos Industriales de TASA. Presenta su finalidad como herramienta de captura de parámetros operativos, su alcance, sus responsables y la problemática que justifica su reconstrucción dentro de NOVA. 

Su función es servir como punto de entrada al Documento Funcional. Por ello, presenta una visión integral y autosuficiente del módulo, pero no desarrolla todavía el detalle de Bounded Contexts, entidades, casos de uso, atributos del modelo de datos, reglas numeradas, criterios de aceptación ni validaciones técnicas específicas. Dichos contenidos se desarrollan en los capítulos posteriores según la responsabilidad documental definida para cada uno. 

La información presenta el marco general del módulo para Análisis Funcional, Desarrollo, Arquitectura, Administración de Base de Datos, QA, Soporte y usuarios de negocio. Los capítulos siguientes especifican sus comportamientos y condiciones de operación. 

## Principio de lectura del capítulo

NOVA APUNTASA corresponde a la reconstrucción funcional del sistema APUNTASA dentro de la plataforma NOVA. APUNTASA funciona principalmente como una herramienta de ingreso manual de datos operativos (data entry): durante la producción, los operadores consultan lecturas de sensores, equipos o pantallas HMI y las registran en formularios digitales. Su reconstrucción busca preservar esa finalidad, mejorar la flexibilidad de configuración y la calidad del registro, y resolver las limitaciones del sistema existente. 

El capítulo utiliza conceptos como Negocio, Planta/Sede, Categoría de Proceso, Proceso, Equipo, Tipo de Formulario, Formulario, Pregunta, Inspección, Respuesta y Alcance de Datos únicamente con el nivel de profundidad necesario para comprender el contexto del módulo. La definición formal de dichos conceptos y sus responsabilidades se desarrolla en el Capítulo 2 — Visión del Dominio. 

Cuando se mencionen el registro por Fecha/Hora, los Tipos de Formulario, las configuraciones particulares por Planta/Sede, el control de acceso, los indicadores o la trazabilidad, se describen capacidades de apoyo a la captura operativa. El módulo no debe interpretarse como un sistema de automatización o control en tiempo real de equipos industriales, ni como la plataforma corporativa principal de inteligencia de negocio. Las reglas precisas se desarrollarán en los capítulos especializados. 

## 1.1. Resumen Ejecutivo

NOVA APUNTASA es el módulo de la plataforma NOVA destinado principalmente al registro manual, estructurado y oportuno de parámetros operativos de los procesos productivos de TASA. Pertenece funcionalmente a la Gerencia de Procesos Industriales. Los operadores consultan los valores mostrados por sensores, equipos o pantallas HMI y los digitan en formularios digitales durante la operación, normalmente con periodicidad horaria, según las necesidades del proceso. 

Para contextualizar cada registro, el módulo organiza los datos por Negocio, Planta/Sede, Categoría de Proceso, Proceso y Equipo. Los Formularios definen las variables y Preguntas correspondientes a cada contexto; los resultados se asocian a la Fecha y Hora operativas seleccionadas y deben conservarse históricamente.

<!-- pdf p.9 -->
La información capturada permite verificar valores frente a rangos configurados, verificar el cumplimiento de los parámetros y consultar las horas registradas, así como alimentar resúmenes, indicadores, gráficos de control, consultas y descargas. Estas capacidades son complementarias al registro operativo, que constituye el objetivo principal de APUNTASA; el consumo analítico corporativo podrá apoyarse en la integración con el Data Lake de TASA. 

El módulo se integra con Seguridad NOVA y mantiene la separación de responsabilidades. Seguridad NOVA proporciona identidad y permisos funcionales; APUNTASA delimita el alcance de los datos operativos que cada usuario puede registrar o consultar, de acuerdo con el negocio, la planta/sede y los formularios autorizados. 

## Configuración operativa → Formularios → Captura de parámetros → Consulta y análisis derivados

La cadena expresa un modelo conceptual, no un flujo obligatorio de pantallas: se configura la estructura productiva, se definen los formularios, los operadores registran los valores durante la producción y, a partir de lo capturado, se habilitan consultas e indicadores. La captura periódica es el centro de la funcionalidad. 

## 1.1.1. Nombre del producto

|**Elemento**|**Definición**|
|---|---|
|Nombre del producto|NOVA APUNTASA|
|Nombre funcional del<br>módulo|APUNTASA|
|Gerencia funcional<br>responsable|Gerencia de Procesos Industriales|
|Owner del módulo|Michael Alan Roque Henriquez — Subgerente de Procesos<br>Industriales — Procesos Industriales|
|Key User del módulo|Karem Cristina Dextre Rosario — Ingeniero de Datos — G.<br>Procesos Industriales|

APUNTASA forma parte del ecosistema NOVA y se integra con los servicios transversales de la plataforma. La Gerencia de Procesos Industriales es responsable funcional del módulo. APUNTASA no administra de manera maestra la identidad, autenticación, roles, perfiles ni permisos de la plataforma, que corresponden a Seguridad NOVA. 

## 1.1.2. Propósito y objetivos del negocio

El propósito de NOVA APUNTASA es ofrecer a las áreas operativas una herramienta centralizada para ingresar y conservar los valores de los parámetros productivos observados en planta, mediante Formularios configurables, identificando su contexto operativo y su Fecha/Hora. Debe contribuir a la consistencia de las capturas, prevenir errores de digitación mediante validaciones y permitir consultar las horas y los valores efectivamente registrados.

<!-- pdf p.10 -->
El módulo debe aplicar una estructura de funcionamiento uniforme a los distintos negocios y Plantas/Sedes, con flexibilidad para incorporar nuevos procesos, equipos y variables y para configurar diferencias por Sede cuando correspondan. Su operación coexistirá con las iniciativas de captura automatizada desde sensores mientras estas se desplieguen; no se plantea reemplazarlas ni controlarlas desde APUNTASA. 

Durante la configuración, el sistema impide más de un Formulario ACTIVO aplicable a la combinación Equipo + Negocio/Sede + Tipo de Formulario. Un mismo Formulario puede aplicarse en distintas Sedes compatibles del Negocio reutilizando su definición y sus Preguntas. Cada Sede conserva sus propias Inspecciones y Respuestas. 

## Objetivos de negocio

Centralizar el contexto de Negocios, Plantas/Sedes, Categorías de Proceso, Procesos y Equipos utilizado para el registro manual de parámetros. 

Permitir crear y mantener Formularios, Preguntas y variables operativas configurables sin depender de estructuras fijas o cambios de código para cada actualización. 

Admitir configuración general de las variables y particularidades de Especificación y visibilidad por Planta/Sede, manteniendo Unidad y Valor generales. 

Permitir que el operador registre mediciones en Fechas y Horas elegidas dentro del día operativo, con resolución al minuto y valores propios de cada Inspección; la selección de Horas no impone un calendario de muestreo. 

Facilitar la revisión de valores y rangos, el seguimiento de horas y resultados registrados y el consumo posterior de los resultados mediante consultas, indicadores y exportaciones. 

Mantener trazabilidad de los cambios pertinentes en formularios, configuraciones y registros operativos. 

Controlar los Negocios, Sedes y Tipos de Formulario disponibles por Usuario, aprovechando la identidad y los permisos de Seguridad NOVA; la aplicación concreta del Formulario se deriva del contexto autorizado. 

Distinguir la configuración operativa, la captura manual, los permisos, la auditoría y las integraciones de datos; incorporar la captura móvil sin conexión y su sincronización posterior. 

Atender a HyAP, Omega y Congelado y permitir la incorporación autorizada de otros Negocios corporativos existentes al contexto de APUNTASA. 

## Modelo funcional general

La funcionalidad de APUNTASA puede comprenderse mediante cuatro momentos conceptuales. La captura manual de parámetros es el proceso de negocio principal; los demás momentos la habilitan o aprovechan sus resultados. La secuencia no constituye necesariamente un flujo obligatorio de navegación: 

Configuración de la estructura operativa: consume los Negocios y Sedes corporativos, mantiene la habilitación y el nombre local del Negocio y administra Categorías, Procesos y Equipos propios del módulo.

<!-- pdf p.11 -->
Gestión de Formularios: configura variables y Preguntas que el operador deberá responder, con sus parámetros y reglas de validación. 

Ingreso de Resultados: permite capturar los valores leídos por el operador durante la producción y asociarlos a la Fecha/Hora y al contexto operativo correctos. 

Consulta y análisis derivados: permite revisar y aprovechar los datos ya capturados mediante resúmenes, indicadores, gráficos y reportes, sin constituir la finalidad principal del módulo. 

## Principio de acceso efectivo

La disponibilidad de una funcionalidad y la disponibilidad de los datos sobre los que puede aplicarse son dimensiones independientes. El acceso efectivo dentro de APUNTASA requiere considerar, de manera conjunta, las capacidades otorgadas por Seguridad NOVA, el alcance de datos vigente dentro de APUNTASA y la vigencia funcional de la estructura operativa correspondiente. 

## Permiso de Seguridad NOVA + Alcance de Datos APUNTASA + Estructura vigente = Acceso efectivo

## 1.1.3. Alcance general

El alcance funcional de NOVA APUNTASA comprende la configuración de la estructura productiva y los Formularios, el registro manual de resultados, las validaciones de captura y la consulta de información derivada. Asimismo, incorpora capacidades de alcance de datos, auditoría e integración según lo definido en los capítulos especializados. El registro de parámetros es la funcionalidad central. 

|**Capacidad**|**Incluida**|**Descripción de alto nivel**|
|---|---|---|
|Estructura Operativa|Sí|Contexto de Negocios y Sedes y administración de<br>Categorías, Procesos y Equipos para la captura<br>manual.|
|Gestión de Formularios|Sí|Formularios y Preguntas para registrar parámetros;<br>configuraciones generales y particularidades<br>autorizadas por Planta/Sede.|
|Ingreso de Resultados|Sí —<br>principal|Digitación manual de lecturas operativas por<br>negocio, planta/sede, proceso, equipo, tipo de<br>formulario, Fecha y Hora; validaciones por rangos.|
|Resumen de Datos|Sí|Matriz de valores y Horas efectivamente registradas<br>en el contexto y día seleccionado, sin presumir una<br>frecuencia de llenado.|
|Gráficos de Control|Sí|Indicadores y gráficos derivados de los datos<br>capturados; no sustituyen el análisis corporativo en<br>las plataformas de datos.|

<!-- pdf p.12 -->
|**Capacidad**|**Incluida**|**Descripción de alto nivel**|
|---|---|---|
|Descarga de Reportes|Sí|Consulta filtrada y descarga XLSX de Resultados<br>con la paginación y partición de hojas definidas en<br>8.4.2.|
|Configurar Accesos|Sí|Delimitación de acceso a datos operativos según<br>negocio, Planta/Sede y Tipo de Formulario, en<br>coordinación con Seguridad NOVA.|
|Auditoría Funcional|Sí|Trazabilidad de cambios funcionales relevantes.|
|Sincronización Offline|Sí|Captura móvil sin conectividad con información local<br>disponible y sincronización posterior, con<br>revalidación en servidor.|
|Identidad, autenticación,<br>Roles, Perfiles y<br>Permisos|No|Responsabilidad de Seguridad NOVA.|

## Precisiones de alcance

La captura ordinaria corresponde al ingreso manual de valores visualizados por operadores en equipos, sensores o pantallas HMI; APUNTASA no controla físicamente los equipos ni reemplaza el proyecto de sensorización. 

Durante la producción, el operador selecciona las Horas de las mediciones; el uso habitualmente horario no constituye una frecuencia obligatoria configurada ni habilita fechas cerradas. 

Los Tipos de Formulario CTP, CTQ, Pruebas y Reg. PROD. constituyen un catálogo transversal del módulo. 

El Tipo de Formulario no depende estructuralmente de un Proceso para existir. Su disponibilidad operativa depende de que exista un Formulario aplicable dentro del contexto seleccionado. 

En Ingreso de Resultados, el nivel funcional de selección es Tipo de Formulario; el Nombre del Formulario se conserva para administración y trazabilidad. 

La creación de un Formulario se realiza a nivel de Equipo. El Negocio, la Categoría de Proceso y el Proceso se obtienen de la jerarquía asociada al Equipo. 

Cuando el sistema anterior utilice el término Subproceso para el nivel operativo inmediatamente anterior al Formulario, dicho concepto se interpreta como Equipo cuando corresponda a la estructura funcional validada para NOVA APUNTASA. 

Configurar Accesos utiliza exclusivamente tres niveles de alcance: Negocio → Planta/Sede → Tipo de Formulario.

<!-- pdf p.13 -->
Los Reportes, resúmenes e indicadores consumen Resultados de APUNTASA. La explotación analítica corporativa corresponde al Data Lake de TASA y no agrega tablas operativas al módulo. 

## Exclusiones de alcance

Las siguientes capacidades no forman parte de la responsabilidad funcional propia de APUNTASA, aunque puedan existir dependencias o integraciones con ellas: 

Creación y administración maestra de Usuarios NOVA. 

Autenticación de Usuarios. 

Administración de credenciales. 

Definición y mantenimiento de Roles. 

Definición y mantenimiento de Perfiles. 

Administración de Permisos funcionales de la plataforma. 

Resolución de autorización central de NOVA. 

Observabilidad técnica, logs de infraestructura o trazas de aplicación que no constituyan Auditoría Funcional. 

## 1.1.4. Stakeholders principales

NOVA APUNTASA pertenece funcionalmente a la Gerencia de Procesos Industriales. Se han identificado expresamente un Owner y una Key User para las decisiones y validaciones de negocio, además de los usuarios operativos y los equipos de implementación y soporte. La asi g nación de estos roles de p ro y ecto no e q uivale a otor g ar p ermisos en NOVA. 

|**Stakeholder / Rol**|**Responsabilidadgeneral respecto del módulo**|
|---|---|
|Gerencia de Procesos<br>Industriales|Unidad organizacional a la que pertenece funcionalmente<br>APUNTASA; utiliza y gobierna la información operativa<br>registrada en el ámbito de su responsabilidad.|
|Usuario operativo|Registra y consulta información dentro de las funcionalidades<br>habilitadas y del alcance de datos disponible.|
|Owner — Michael Alan<br>Roque Henriquez|Subgerente de Procesos Industriales — Procesos<br>Industriales. Responsable funcional principal y de la<br>aprobación de definiciones y prioridades de negocio del<br>módulo.|
|Key User — Karem<br>Cristina Dextre Rosario|Ingeniero de Datos — G. Procesos Industriales. Referente de<br>uso y validación funcional; articula necesidades de captura,<br>parámetros e información con el Owner.|

<!-- pdf p.14 -->
|**Stakeholder / Rol**|**Responsabilidadgeneral respecto del módulo**|
|---|---|
|Analista Funcional|Levanta, estructura, documenta y mantiene la definición<br>funcional, coordinando decisiones y trazabilidad de requisitos.|
|Desarrollo|Implementa el comportamiento definido y mantiene la<br>separación de responsabilidades entre módulos y Bounded<br>Contexts.|
|QA|Valida que la solución implementada cumpla los flujos, reglas,<br>validaciones y criterios de aceptación definidos.|
|Arquitectura de Software|Define lineamientos técnicos, integraciones, patrones y<br>restricciones de arquitectura.|
|DBA / Datos|Valida el modelo de datos físico, tipos, índices, restricciones y<br>consideraciones de persistencia.|
|Seguridad NOVA|Proporciona identidad y capacidades funcionales de acceso,<br>sin administrar el alcance de datos propio de APUNTASA.|
|Áreas consumidoras de<br>datos|Utilizan Reportes, exportaciones o productos de datos<br>derivados de la información registrada, según el alcance<br>autorizado.|
