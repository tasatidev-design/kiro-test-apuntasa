---
titulo: "6. Modelo de datos — introducción, convenciones y ER general"
tipo: modelo-datos
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 206-208
---
# 6. Modelo de datos — introducción, convenciones y ER general

## 6. MODELO DE DATOS

Este capítulo describe la representación de la información de NOVA APUNTASA en tablas, columnas, claves y relaciones. El modelo comprende 23 tablas propias distribuidas en seis Bounded Contexts. La responsabilidad funcional de las entidades se mantiene conforme al Capítulo 3; las operaciones y validaciones de captura se desarrollan en el Capítulo 5 y las reglas consolidadas en el Capítulo 7. 

El diccionario establece tipos, nulabilidad, identidad, referencias y dominios de cada campo. Las restricciones de unicidad, pares de límites, tipo de Respuesta y aplicabilidad se exigen en la transacción de Guardado y en todos los canales de entrada. 

Seguridad NOVA administra identidad, roles, perfiles y permisos. Las referencias de Usuario en APUNTASA son identificadores lógicos externos y no constituyen tablas locales ni FK físicas hacia Seguridad NOVA. El alcance operativo se conserva en config_usuarios_alcances por Usuario, Negocio/Sede y Tipo de Formulario. 

El esquema propio contiene 23 tablas, 273 atributos y 35 relaciones físicas entre tablas del módulo. Las referencias de Usuario son lógicas externas y las correcciones de acción se relacionan lógicamente por accion_origen_id. 

El modelo define de forma integral la identidad, la captura, las referencias de Usuario, la auditoría y el procesamiento de acciones del módulo. Cada atributo tiene un dominio y una responsabilidad expresos. 

Los seis atributos de auditoría se conservan al final de cada tabla en este orden: fecha_creacion datetime NOT NULL, fecha_actualizacion datetime NULL, fecha_autorizo datetime NULL, creado_por varchar(100) NOT NULL, actualizado_por varchar(100) NULL y autorizado_por varchar(100) NULL. Cuando no hubo autorización efectiva, autorizado_por y fecha_autorizo quedan NULL; ese par expresa ausencia de autorización efectiva. Si una operación exige autorización y esta no existe, no se confirma ni se crea la fila de negocio. Una autorización efectiva registra su actor y fecha reales. En tablas de solo inserción, fecha_actualizacion y actualizado_por son NULL y los eventos conservados no se reescriben. 

Las referencias de Usuario utilizan la identidad opaca estable de Seguridad NOVA definida en 6.3.3; no se crea identidad local. Creador, modificador, autorizador y actor de cada evento conservan las responsabilidades allí indicadas. 

|**Bounded Context**|**Tablas**|**Campos**|
|---|---|---|
|APU-BC01 — Estructura Operativa|9|80|
|APU-BC02 — Gestión Formularios|6|67|
|APU-BC03 — Registro Resultados|2|25|
|APU-BC04 — Alcance Datos|1|11|
|APU-BC05 — Auditoría Funcional|4|37|
|APU-BC06 — Sincronización Offline|1|13|
|Total APUNTASA|23|233|

<!-- pdf p.207 -->
|**Contexto**|**Entidades y cardinalidad de propiedad**|
|---|---|
|APU-BC01|cat_estados, cat_negocios, Sedes (referencia externa), config_negocios_sedes,<br>ms_categorias_proceso, ms_procesos, ms_equipos, cat_tipos_formulario,<br>cat_tipos_pregunta, cat_unidades_medida|
|APU-BC02|ms_formularios, config_formularios_sedes, ms_preguntas, config_preguntas_numericas,<br>config_preguntas_sedes, config_preguntas_opciones|
|APU-BC03|h_inspecciones, h_respuestas|
|APU-BC04|config_usuarios_alcances|
|APU-BC05|cat_acciones_auditoria, cat_tipos_objeto_auditoria, h_operaciones_auditoria,<br>h_eventos_auditoria|
|APU-BC06|h_acciones_sincronizacion|

## 6.1. Diagrama Entidad Relación por Bounded Context

Las vistas por contexto muestran las entidades, sus campos propios y las relaciones de captura y configuración. Los seis atributos de auditoría se conservan en todas las tablas y se detallan en cada entrada del diccionario. 

Los diagramas presentan las tablas y los atributos de cada contexto. El diccionario detalla los tipos de datos, la nulabilidad y las referencias; el apartado 6.3 describe las relaciones físicas y las referencias lógicas externas. 

PK identifica clave primaria; FK identifica clave foránea física; UK identifica unicidad declarada; UK* distingue una unicidad funcional que no equivale por sí misma a un índice UNIQUE físico. REF representa una referencia lógica externa. Los conectores distinguen uno, cero o uno y cero a muchos. Las cardinalidades completas se expresan por ambos sentidos en 6.3.

<!-- pdf p.208 -->
