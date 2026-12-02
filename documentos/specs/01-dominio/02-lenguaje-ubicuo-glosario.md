---
titulo: "2.2 Lenguaje ubicuo y glosario"
tipo: dominio
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 29-36
---
# 2.2 Lenguaje ubicuo y glosario

## 2.2. Lenguaje Ubicuo

El Lenguaje Ubicuo fija definiciones comunes que deben utilizarse con el mismo significado en documentación funcional, diseño técnico, historias de usuario, APIs, interfaces, pruebas, modelos de datos y conversaciones del proyecto. Cuando un término tenga un uso coloquial diferente, prevalece la definición de este capítulo dentro del contexto de NOVA APUNTASA. 

El objetivo es evitar que un mismo término represente conceptos diferentes o que dos términos distintos sean utilizados para representar la misma responsabilidad sin una equivalencia explícita. 

## 2.2.1. Glosario de términos del dominio

|**Término**|**Definición**|
|---|---|
|NOVA|Plataforma corporativa que integra Módulos bajo servicios y<br>lineamientos transversales comunes.|
|APUNTASA|Módulo NOVA encargado de configurar controles operativos<br>mediante Formularios y registrar sus Resultados.|
|Usuario|Identidad provista por Seguridad NOVA que puede ejercer<br>capacidades funcionales y recibir alcance de datos dentro de<br>APUNTASA.|
|Negocio|Nivel superior de la estructura operativa de APUNTASA.|

<!-- pdf p.30 -->
|**Término**|**Definición**|
|---|---|
|Planta/Sede|Centro operativa donde pueden aplicarse Formularios y<br>registrarse Resultados.|
|Negocio/Sede|Asociación que identifica una Planta/Sede habilitada dentro<br>de un Negocio.|
|Servicio|Capacidad administrativa de Gestión de Servicios sobre<br>elementos de la Estructura Operativa; no constituye un<br>Bounded Context independiente.|
|Categoría de Proceso|Agrupación funcional de Procesos dentro de un Negocio.|
|Proceso|Elemento de la estructura operativa que agrupa Equipos.|
|Equipo|Nivel operativo al cual se asocia directamente un Formulario.|
|Subproceso del sistema<br>anterior|Término del sistema legado que se interpreta como Equipo<br>cuando representa el nivel operativo previo al Formulario en<br>la estructura validada.|
|Tipo de Formulario|Clasificación transversal del Formulario. Valores vigentes:<br>CTP, CTQ, Pruebas y Reg. PROD.|
|Formulario|Definición concreta de un control asociado a un Equipo y a un<br>Tipo de Formulario.|
|Nombre del Formulario|Identificador descriptivo utilizado para administración y<br>trazabilidad; no es el nivel de selección en Ingreso de<br>Resultados.|
|Formulario/Sede|Aplicación de un Formulario en una combinación<br>Negocio/Sede habilitada.|

<!-- pdf p.31 -->
|**Término**|**Definición**|
|---|---|
|Pregunta|Elemento funcional perteneciente a un Formulario. Puede<br>generar una Respuesta o actuar como elemento de<br>organización visual.|
|Pregunta Numérica|Pregunta que recibe un valor numérico y puede utilizar<br>Unidad de Medida, Rango de Valor y Rango de<br>Especificación.|
|Pregunta de Texto|Pregunta que recibe un valor textual.|
|Pregunta de Opción<br>múltiple|Pregunta que dispone de varias opciones configuradas y<br>permite seleccionar una sola opción por Respuesta.|
|Título/División|Elemento de organización visual del Formulario que no<br>genera Respuesta.|
|Código de variable|Referencia externa opcional de la Pregunta, globalmente<br>única cuando se informa, estable y no reutilizable. Se<br>completa por SQL autorizado mediante ID interno y no<br>aparece en las interfaces.|
|Unidad de Medida|Unidad general única de la Pregunta numérica y común a<br>todas las Sedes, sin particularidades por Sede.|
|Rango de Valor|Límites generales permitidos para una Pregunta Numérica.<br>No se configura por Planta/Sede.|
|Rango de Especificación|Límites esperados o de referencia de una Pregunta<br>Numérica; puede disponer de configuración general y<br>particular por Planta/Sede.|
|Configuración por<br>Planta/Sede|Particularización permitida de una Pregunta para una<br>Planta/Sede específica.|
|Ocultar Pregunta|Configuración por la cual una Pregunta no se presenta para<br>nuevas capturas en una Planta/Sede determinada.|

<!-- pdf p.32 -->
|**Término**|**Definición**|
|---|---|
|Inspección|Registro operativa correspondiente a un Formulario/Sede y<br>una Fecha/Hora determinadas.|
|Fecha/Hora operativa|Momento funcional al cual corresponde una Inspección. No<br>equivale a la fecha técnica de persistencia en servidor.|
|Respuesta|Valor registrado para una Pregunta dentro de una Inspección.|
|Resumen de Datos|Representación de Inspecciones registradas por Hora y<br>Pregunta dentro de un contexto seleccionado.|
|Gráfico de Control|Representación derivada de los Resultados registrados; no<br>constituye fuente operativa independiente.|
|Reporte|Consulta estructurada y exportable construida a partir de<br>Resultados registrados.|
|Permiso|Capacidad funcional administrada por Seguridad NOVA. No<br>equivale a alcance de datos.|
|Alcance de Datos|Delimitación de Negocio/Sede y Tipo de Formulario sobre los<br>que un Usuario puede ejercer capacidades autorizadas.|
|Acceso efectivo|Resultado de combinar capacidad funcional de Seguridad<br>NOVA, alcance APUNTASA vigente y estructura funcional<br>vigente.|
|Auditoría Funcional|Capacidad transversal que conserva evidencia de cambios<br>funcionales relevantes.|
|Operación de Auditoría|Registro que agrupa uno o más cambios funcionales<br>ejecutados como parte de una misma operación.|
|Evento de Auditoría|Registro de un efecto concreto producido sobre un objeto<br>durante una operación auditable.|

<!-- pdf p.33 -->
|**Término**|**Definición**|
|---|---|
|Sincronización Offline|Proceso de recepción y control de acciones originadas sin<br>conectividad continua.|
|Idempotencia|Propiedad que impide que una misma acción identificada de<br>forma única sea aplicada más de una vez.|
|Fuente de verdad|Componente cuyo estado vigente determina el dato operativo<br>válido. Para sincronización, el servidor mantiene esta<br>responsabilidad.|
|Vigencia|Periodo o condición durante la cual una configuración o<br>relación produce efectos funcionales.|

## 2.2.2. Definiciones compartidas entre negocio y desarrollo

## Tipo de Formulario no es Formulario

CTP, CTQ, Pruebas y Reg. PROD. son clasificaciones del catálogo transversal. Un Formulario es una definición concreta asociada a un Equipo y a uno de dichos Tipos. 

**Tipo de Formulario no depende de Proceso** 

El catálogo de Tipos de Formulario existe de forma transversal. Lo que depende del contexto operativa es la existencia de un Formulario aplicable para ese Tipo. 

## Nombre de Formulario no es nivel de selección en Ingreso de Resultados

El Nombre del Formulario se conserva para administración y trazabilidad. En la captura, el Usuario selecciona Tipo de Formulario y el sistema resuelve el Formulario aplicable. 

## Subproceso del sistema anterior no implica una entidad nueva

Cuando Subproceso representa el nivel operativo previo al Formulario, se interpreta como Equipo en NOVA APUNTASA. No se crea ms_subproceso únicamente por conservar la terminología anterior. 

## Planta/Sede no es padre de Categoría de Proceso

La jerarquía operativa es Negocio → Categoría de Proceso → Proceso → Equipo. Planta/Sede se relaciona con Negocio mediante una asociación propia. 

## Permiso no es Alcance

Seguridad NOVA determina qué capacidad puede ejercer un Usuario. APUNTASA determina sobre qué Negocio/Sede y Tipo de Formulario puede ejercerla.

<!-- pdf p.34 -->
## Tener alcance no concede capacidad

Un alcance vigente no habilita una operación si el Usuario no posee el Permiso correspondiente. 

## Tener capacidad no concede acceso global a datos

Un Permiso válido no autoriza automáticamente al Usuario sobre todos los Negocios, Plantas/Sedes o Tipos de Formulario. El Administrador de APUNTASA tiene acceso integral por la asignación efectiva de ese rol; los demás Usuarios requieren sus combinaciones de datos vigentes. 

## Formulario aplicable debe ser unívoco

Para Equipo + Negocio/Sede + Tipo de Formulario debe existir como máximo un Formulario ACTIVO aplicable para captura. Más de uno representa configuración inconsistente. 

## Inspección no es Tipo de Formulario

La Inspección se asocia al Formulario/Sede concreto utilizado, preservando la configuración exacta que originó los datos. 

## Fecha/Hora operativa no es fecha de servidor

La Fecha/Hora de Inspección representa el momento funcional del registro. La fecha de creación del servidor representa el momento técnico de persistencia. 

## Cambiar de Hora no crea una Inspección

La navegación entre Horas solo cambia el contexto visual. Una Inspección se confirma únicamente mediante una operación de Guardado válida. 

## Mismo Formulario entre Horas no significa mismos valores

La estructura de Preguntas se mantiene para el mismo contexto y Tipo de Formulario; los valores pertenecen a cada Hora e Inspección. 

## Rango de Valor no es Rango de Especificación

En este ámbito se aplican Valor obligatorio, Especificación opcional y Unidad general común; RN-007, RN-008, RN-026 y RN-027 y la sección 7.3.4 precisan límites, contención, bloqueo y advertencia. 

## Rango de Valor no se configura por Planta/Sede

Su definición es general para la Pregunta Numérica. Las particularidades por Planta/Sede no deben reinterpretarlo. 

## Unidad general y Unidad por Planta/Sede no son configuraciones duplicadas

La Unidad de Medida es general por Pregunta y común a todas las Sedes; únicamente la Especificación y la visibilidad admiten particularidades por Sede. 

## Pregunta oculta no es Pregunta eliminada

<!-- pdf p.35 -->
Ocultar una Pregunta para una Planta/Sede impide su presentación para nuevas capturas en ese contexto, pero no elimina la definición ni necesariamente sus configuraciones históricas. 

## Resumen no es una fuente de datos

El Resumen presenta Inspecciones y Respuestas ya registradas. No mantiene persistencia operativa independiente. 

## Reporte y Gráfico no son fuentes operativas

Ambos consumen Resultados registrados. La fuente operativa permanece en Registro Resultados. 

## Auditoría no es estado vigente

Auditoría conserva evidencia histórica de cambios. El estado actual pertenece a la entidad responsable. 

## Auditoría no es logging técnico

Errores de infraestructura, telemetría, excepciones y timeouts pertenecen a observabilidad técnica, no a Auditoría Funcional. 

## Sincronización no redefine reglas de negocio

Una acción offline debe volver a validarse en servidor y respetar las mismas reglas funcionales que una operación online. 

## Idempotencia no es conflicto de datos

Una acción repetida con el mismo identificador es duplicada. Dos acciones distintas sobre la misma Inspección pueden constituir un conflicto, pero no son la misma acción. 

## Servidor como fuente de verdad no significa último valor gana

La autoridad del servidor implica validación y resolución controlada. No autoriza sobrescritura automática por orden de llegada.

<!-- pdf p.36 -->
