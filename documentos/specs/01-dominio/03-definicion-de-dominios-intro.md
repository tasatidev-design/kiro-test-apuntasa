---
titulo: "3. Definición de dominios y entidades (introducción)"
tipo: dominio
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 36-37
---
# 3. Definición de dominios y entidades (introducción)

## 3. DEFINICIÓN DE DOMINIOS Y ENTIDADES

Este capítulo define funcionalmente las entidades que materializan los seis Bounded Contexts de NOVA APUNTASA. Para cada dominio se documentan su propósito, límites, interacciones, inventario de entidades, atributos funcionalmente relevantes, relaciones, invariantes, ciclo de vida y hechos funcionales que deben conservar trazabilidad. 

La lectura debe realizarse de manera integral: una referencia entre entidades de contextos diferentes no transfiere la responsabilidad funcional del dato al contexto consumidor. Del mismo modo, la existencia de una relación técnica no convierte al consumidor en fuente maestra del concepto. 

Este capítulo no constituye el Diccionario de Datos físico. Los tipos SQL, longitudes, PK/FK completas, índices físicos, restricciones de motor y decisiones de precisión se desarrollan en el Capítulo 6 — Modelo de Datos. Tampoco documenta flujos de pantalla paso a paso ni criterios de aceptación, que pertenecen al Capítulo 5 — Especificación Funcional. 

## Criterios de interpretación

Los nombres técnicos de entidad se utilizan únicamente para mantener trazabilidad con el modelo de datos. 

Los atributos listados en este capítulo son los que afectan el significado funcional de la entidad; no sustituyen el diccionario físico. 

ACTIVO/INACTIVO representa ciclo funcional únicamente en entidades que realmente lo requieren. 

Las referencias de Usuario corresponden a Seguridad NOVA y son referencias lógicas externas; APUNTASA no administra identidades, Roles, Perfiles ni Permisos. 

Los eventos funcionales identifican el hecho confirmado, su actor, objeto y fecha; los intentos no aplicados se conservan en trazabilidad técnica. 

Las reglas numeradas maestras se consolidan en el Capítulo 7; aquí se repiten únicamente las invariantes necesarias para comprender cada entidad. 

## Inventario de entidades por Bounded Context

|**BC**|**Nombre**|**Entidades**|
|---|---|---|
|APU-BC01|Estructura Operativa|9|
|APU-BC02|Gestión Formularios|6|
|APU-BC03|Registro Resultados|2|
|APU-BC04|Alcance Datos|1|
|APU-BC05|Auditoría Funcional|4|
|APU-BC06|Sincronización Offline|1|

**Total de entidades propias del modelo de datos APUNTASA: 23.** 

Los seis atributos, su orden, nulabilidad y significado de autorización se definen en el Capítulo 6 y se detallan por entidad en 6.2. Su registro y consulta se aplican mediante BC05 y los criterios de este ámbito.

<!-- pdf p.37 -->
Las referencias de Usuario utilizan la identidad opaca estable de Seguridad NOVA definida en 6.3.3; no se crea identidad local. Creador, modificador, autorizador y actor de cada evento conservan las responsabilidades allí indicadas.
