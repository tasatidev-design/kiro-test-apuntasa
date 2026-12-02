---
titulo: "3. Definición de dominios y entidades (introducción)"
tipo: dominio
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 37-38
---
# 3. Definición de dominios y entidades (introducción)

## 3. DEFINICIÓN DE DOMINIOS Y ENTIDADES

Este capítulo define funcionalmente las entidades que materializan los seis Bounded Contexts de NOVA APUNTASA. Para cada dominio se documentan su propósito, límites, interacciones, inventario de entidades, atributos funcionalmente relevantes, relaciones, invariantes, ciclo de vida y hechos funcionales que deben conservar trazabilidad. 

La lectura debe realizarse de manera integral: una referencia entre entidades de contextos diferentes no transfiere la responsabilidad funcional del dato al contexto consumidor. Del mismo modo, la existencia de una relación técnica no convierte al consumidor en fuente maestra del concepto. 

Este capítulo no constituye el Diccionario de Datos físico. Los tipos SQL, longitudes, PK/FK completas, índices físicos, restricciones de motor y decisiones de precisión se desarrollan en el Capítulo 6 — Modelo de Datos. Tampoco documenta flujos de pantalla paso a paso ni criterios de aceptación, que pertenecen al Capítulo 5 — Especificación Funcional. 

## Criterios de interpretación

Los nombres técnicos de entidad se utilizan únicamente para mantener trazabilidad con el MER vigente. 

Los atributos listados en este capítulo son los que afectan el significado funcional de la entidad; no sustituyen el diccionario físico. 

ACTIVO/INACTIVO representa ciclo funcional únicamente en entidades que realmente lo requieren. 

Las referencias de Usuario corresponden a Seguridad NOVA y son referencias lógicas externas; APUNTASA no administra identidades, Roles, Perfiles ni Permisos. 

Los eventos funcionales relevantes se documentan como hechos conceptuales auditables. No se asumen nombres de eventos de integración ni contratos de mensajería que no hayan sido aprobados. 

Las reglas numeradas maestras se consolidan en el Capítulo 7; aquí se repiten únicamente las invariantes necesarias para comprender cada entidad. 

## Inventario de entidades por Bounded Context

|**BC**|**Nombre**|**Entidades**|
|---|---|---|
|APU-BC01|Estructura Operativa|10|
|APU-BC02|Gestión Formularios|6|
|APU-BC03|Registro Resultados|2|
|APU-BC04|Alcance Datos|1|
|APU-BC05|Auditoría Funcional|4|
|APU-BC06|Sincronización Offline|1|

**Total de entidades propias del MER APUNTASA: 24.**

<!-- pdf p.38 -->
Todas las tablas propias incluyen al final seis atributos de auditoría, exactamente en este orden: fecha_creacion datetime NOT NULL, fecha_actualizacion datetime NULL, fecha_autorizo datetime NULL, creado_por varchar(100) NOT NULL, actualizado_por varchar(100) NULL y autorizado_por varchar(100) NOT NULL. La obligación incluye maestras, catálogos, configuraciones, relaciones, operativas, históricas y las propias tablas de Auditoría Funcional. Si existe autorización efectiva, autorizado_por identifica a quien autoriza y fecha_autorizo registra su fecha y hora reales. Cuando no aplica, no existe o no se requiere autorización en el flujo, autorizado_por copia el ID de creado_por y fecha_autorizo permanece NULL; esta asignación no representa una aprobación efectiva ni agrega un flujo, un rol o una pantalla. No se inventan autorizadores ni fechas para completar campos obligatorios. Si una autorización requerida aún está pendiente, Arquitectura y DBA deben resolver su representación compatible con autorizado_por NOT NULL. 

creado_por, actualizado_por y autorizado_por almacenan IDs del Usuario de Seguridad NOVA como varchar(100), nunca nombres de personas, y se identifican como REF lógicas, sin FK física externa. creado_por y autorizado_por son NOT NULL; actualizado_por admite NULL hasta la primera actualización y representa la misma operación que fecha_actualizacion. usuario_actualizo_id se conserva como referencia preexistente; su equivalencia con actualizado_por y su contrato de identidad deben verificarse antes de una depuración adicional. usuario_registro_id, usuario_actor_id y usuario_id mantienen sus finalidades operativas. Las tres fechas de auditoría utilizan datetime y no sustituyen fechas funcionales o técnicas con propósito propio.
