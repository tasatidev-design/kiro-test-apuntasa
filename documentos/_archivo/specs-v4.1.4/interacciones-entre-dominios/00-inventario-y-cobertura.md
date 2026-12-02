---
titulo: "4.1 Inventario de interacciones y cobertura"
tipo: interaccion
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 58-59
---
# 4.1 Inventario de interacciones y cobertura

## 4. INTERACCIONES ENTRE DOMINIOS

Este capítulo define la coordinación funcional necesaria para completar objetivos que atraviesan varios Bounded Contexts. Mantiene la división de responsabilidades establecida en el Capítulo 3. La interacción interna con los controles de cada vista se desarrolla en el Capítulo 5. 

Seguridad NOVA determina las capacidades del Usuario. APUNTASA determina sobre qué datos puede ejecutarlas mediante alcance vigente y contexto operativo efectivo. La reconstrucción funcional conserva esta separación en registro, modificación, consulta y sincronización. 

## 4.1. Inventario de interacciones entre dominios

|**Código y proceso**|**BC**<br>**coordinador**|**BC participantes**|
|---|---|---|
|CU-CD-03 — Registrar una Inspección|BC03|BC01, BC02, BC04, BC05, BC06|
|CU-CD-04 — Modificar una Inspección<br>existente|BC03|BC01, BC02, BC04, BC05, BC06|
|CU-CD-05 — Sincronizar Resultados Offline|BC06|BC01, BC02, BC03, BC04, BC05|
|CU-CD-06 — Consultar Resultados y<br>Reportes|BC03|BC01, BC02, BC04|
|CU-CD-07 — Consultar Gráficos de Control|BC03|BC01, BC02, BC04|

## 4.1.1. Cobertura y límites de coordinación

|**Responsabilidad transversal**|**Lugar principal**|
|---|---|
|Resolución de contexto y de<br>Formulario aplicable|CU-CD-03, pasos 1 a 5; captura detallada en CU-BC03-01.|
|Registro y modificación de<br>Resultados|CU-CD-03 y CU-CD-04; captura y Resumen en CU-BC03-01 y<br>CU-BC03-02.|
|Sincronización de<br>modificaciones offline|CU-CD-05; experiencia local en CU-BC06-02.|
|Consulta y descarga de<br>reportes|CU-CD-06; vista específica CU-BC03-03.|
|Gráficos y sus registros de<br>origen|CU-CD-07; ejecución y fórmulas en CU-BC03-04.|
|Configuración del alcance de<br>información|CU-BC04-01 administra la asignación y consume referencias de<br>BC01; no se crea otro CU por consultar catálogos.|
|Auditoría funcional|Efecto de los cambios confirmados; consulta de evidencia en CU-<br>BC05-02. No constituye un CU independiente por cada registro<br>interno.|

## 4.2. Especificación de interacciones

<!-- pdf p.59 -->
