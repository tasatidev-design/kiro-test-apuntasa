---
titulo: "6. Modelo de datos — introducción y criterios"
tipo: modelo-datos
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 173-177
---
# 6. Modelo de datos — introducción y criterios

## 6. MODELO DE DATOS

Este capítulo describe la representación de la información de NOVA APUNTASA en tablas, columnas, claves y relaciones. El modelo comprende 24 tablas propias distribuidas en seis Bounded Contexts. La responsabilidad funcional de las entidades se mantiene conforme al Capítulo 3; las operaciones y validaciones de captura se desarrollan en el Capítulo 5 y las reglas consolidadas en el Capítulo 7. 

El diccionario distingue la estructura física declarada de las validaciones funcionales que se aplican sobre ella. Una restricción funcional no se presenta como un índice UNIQUE, CHECK, valor por defecto o propiedad de generación de identificador si esa definición física no está declarada. Los tipos, longitudes y escalas se conservan íntegros. 

Seguridad NOVA administra identidad, roles, perfiles y permisos. Las referencias de Usuario en APUNTASA son identificadores lógicos externos y no constituyen tablas locales ni FK físicas hacia Seguridad NOVA. El alcance operativo se conserva en config_usuarios_alcances por Usuario, Negocio/Sede y Tipo de Formulario. 

El esquema propio contiene 24 tablas, 292 atributos y 38 relaciones internas, distribuidos en seis Bounded Contexts. Seguridad NOVA administra externamente las identidades y sus permisos. 

Actualización documental del 09/11/2026: se incorporan los seis atributos de auditoría conforme al alcance solicitado para APUNTASA y a la propuesta NOVA-DIR-MD-001 V1.2. Esta actualización no acredita aprobación institucional de la directriz ni ejecuta una migración de datos; Desarrollo, Arquitectura y DBA coordinan la normalización técnica y validan los contratos de identidad. 

Todas las tablas propias incluyen al final seis atributos de auditoría, exactamente en este orden: fecha_creacion datetime NOT NULL, fecha_actualizacion datetime NULL, fecha_autorizo datetime NULL, creado_por varchar(100) NOT NULL, actualizado_por varchar(100) NULL y autorizado_por varchar(100) NOT NULL. La obligación incluye maestras, catálogos, configuraciones, relaciones, operativas, históricas y las propias tablas de Auditoría Funcional. 

Si existe autorización efectiva, autorizado_por identifica a quien autoriza y fecha_autorizo registra su fecha y hora reales. Cuando no aplica, no existe o no se requiere autorización en el flujo, autorizado_por copia el ID de creado_por y fecha_autorizo permanece NULL; esta
![Diagrama/mockup — pág. 173](../assets/p173.png)


<!-- pdf p.174 -->
asignación no representa una aprobación efectiva ni agrega un flujo, un rol o una pantalla. No se inventan autorizadores ni fechas para completar campos obligatorios. Si una autorización requerida aún está pendiente, Arquitectura y DBA deben resolver su representación compatible con autorizado_por NOT NULL. 

creado_por, actualizado_por y autorizado_por almacenan IDs del Usuario de Seguridad NOVA como varchar(100), nunca nombres de personas, y se identifican como REF lógicas, sin FK física externa. creado_por y autorizado_por son NOT NULL; actualizado_por admite NULL hasta la primera actualización y representa la misma operación que fecha_actualizacion. usuario_actualizo_id se conserva como referencia preexistente; su equivalencia con actualizado_por y su contrato de identidad deben verificarse antes de una depuración adicional. usuario_registro_id, usuario_actor_id y usuario_id mantienen sus finalidades operativas. Las tres fechas de auditoría utilizan datetime y no sustituyen fechas funcionales o técnicas con propósito propio. 

|**Bounded Context**|**Tablas**|**Campos**|
|---|---|---|
|APU-BC01 — Estructura Operativa|10|114|
|APU-BC02 — Gestión Formularios|6|80|
|APU-BC03 — Registro Resultados|2|25|
|APU-BC04 — Alcance Datos|1|13|
|APU-BC05 — Auditoría Funcional|4|45|
|APU-BC06 — Sincronización Offline|1|15|
|Total APUNTASA|24|292|

<!-- pdf p.175 -->
https://drive.google.com/file/d/1ssKc31APPQz870kwg8Kvn0rRSI131HGI/view?usp=sharing 

## 6.1. Diagrama Entidad Relación por Bounded Context

Las vistas siguientes representan las 24 tablas y sus campos agrupados por contexto. Mantienen la identidad de las tablas, las posiciones relativas y los extremos de sus relaciones. Para facilitar la lectura, los tipos y la nulabilidad se detallan en el apartado 6.2. Cada vista incluye las conexiones internas a su contexto; el apartado 6.3 documenta también las relaciones entre contextos y las referencias externas. 

Los diagramas presentan las tablas y los atributos de cada contexto. El diccionario detalla los tipos de datos, la nulabilidad y las referencias; el apartado 6.3 describe las relaciones físicas y las referencias lógicas externas.
![Diagrama/mockup — pág. 175](../assets/p175.png)


<!-- pdf p.176 -->
PK identifica clave primaria; FK identifica clave foránea física; UK identifica unicidad declarada; UK* distingue una unicidad funcional que no equivale por sí misma a un índice UNIQUE físico. REF representa una referencia lógica externa. Los conectores distinguen uno, cero o uno y cero a muchos. Las cardinalidades completas se expresan por ambos sentidos en 6.3.

<!-- pdf p.177 -->
