---
titulo: "APU-BC01 — Estructura Operativa — Dominio, límites y entidades (cap. 3)"
tipo: dominio
bc: APU-BC01
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 37-42
---
# APU-BC01 — Estructura Operativa — Dominio, límites y entidades (cap. 3)

## 3.1. APU-BC01 — Estructura Operativa

## 3.1.1. Descripción y límites del dominio

Estructura Operativa administra el contexto maestro sobre el cual se configuran Formularios, se registran Resultados y se delimitan alcances de datos. Su responsabilidad consiste en representar de manera consistente la estructura Negocio → Categoría de Proceso → Proceso → Equipo y la asociación entre Negocio y Planta/Sede. 

El contexto también provee catálogos compartidos utilizados por Gestión Formularios: Estado, Tipo de Formulario, Tipo de Pregunta y Unidad de Medida. Estos catálogos no trasladan a BC01 la responsabilidad sobre los Formularios ni sobre la captura. 

La Planta/Sede no debe interpretarse como padre de Categoría de Proceso. El vínculo de Planta/Sede se establece con Negocio mediante una relación propia. 

## 3.1.2. Interacción con otros Bounded Contexts

BC02 consume Equipos, Negocio/Sede y catálogos para configurar Formularios y Preguntas. 

BC03 consume la vigencia efectiva de la estructura necesaria para permitir nuevas capturas. 

BC04 consume Negocio/Sede y Tipo de Formulario para definir alcance de datos. 

BC05 conserva evidencia de cambios funcionales relevantes de maestros y relaciones. 

Seguridad NOVA aporta la identidad del actor que crea o modifica configuraciones, sin asumir responsabilidad sobre la estructura operativa. 

## 3.1.3. Entidades principales cat_estados

Los Negocios corporativos se incorporan desde la API corporativa en cat_negocios; cuando tienen referencia, negocio_origen_id es estable, único e inmutable. APUNTASA conserva su ID local, nombre local obligatorio editable, estado y auditoría. El nombre se inicializa con la denominación corporativa y los cambios locales no modifican el origen. La incorporación no crea Negocios corporativos. Un Negocio local puede existir sin referencia de origen, con negocio_origen_id NULL. El conjunto inicial comprende HyAP, Omega y Congelado. Sedes se consume directamente de la API corporativa como catálogo de solo lectura con identificador estable, código, código SAP y nombre. No existe tabla local ms_sedes ni cat_sedes. config_negocios_sedes conserva la asociación local mediante cat_negocios_id y sede_origen_id, única por combinación, con estado y auditoría. El Owner solicita a TI la incorporación o retiro de Sedes del contexto del módulo; APUNTASA no edita sus atributos corporativos. La Sede retirada deja de aparecer en todos los filtros, incluidos Reportes y Gráficos históricos, conservando configuraciones y Resultados almacenados. Una reincorporación no reactiva asignaciones o Formularios expresamente inactivados. Los Equipos son definiciones locales sin código de origen SAP.

<!-- pdf p.38 -->
|**Propósito funcional**|Catálogo compartido para representar estados funcionales de<br>entidades que poseen ciclo ACTIVO/INACTIVO.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; codigo; nombre; descripcion.|
|**Relaciones**<br>**principales**|Es referenciado por maestros, relaciones y configuraciones que<br>requieren ciclo de vida funcional.|
|**Invariantes / reglas**<br>**de coherencia**|Los códigos de estado deben ser estables. La existencia del<br>catálogo no implica que todas las entidades deban poseer estado.|
|**Vigencia / ciclo de**<br>**vida**|No representa histórico. El histórico de cambios relevantes se<br>conserva mediante Auditoría.|

## cat_negocios

|**Propósito funcional**|Representa una Unidad de Negocio de APUNTASA y constituye el<br>nivel superior de la jerarquía operativa.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id local; negocio_origen_id corporativo estable y único; nombre<br>local obligatorio editable; estado; seis atributos de auditoría.|
|**Relaciones**<br>**principales**|Se relaciona con Categoría de Proceso y con Planta/Sede<br>mediante config_negocios_sedes.|
|**Invariantes / reglas**<br>**de coherencia**|Una Categoría pertenece a un solo Negocio. La disponibilidad<br>efectiva de los elementos descendientes depende de que el<br>Negocio esté ACTIVO.|
|**Vigencia / ciclo de**<br>**vida**|ACTIVO/INACTIVO. La inactivación exige no tener descendientes<br>estructurales activos, conserva datos y no ejecuta cascada. La<br>reactivación no reactiva hijos.|

## Sedes como referencia externa

|**Propósito funcional**|Catálogo corporativo de Sedes consumido directamente por API<br>en solo lectura, sin tabla local propia.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id local; negocio_origen_id corporativo estable y único; nombre<br>local obligatorio editable; estado; seis atributos de auditoría.|
|**Relaciones**<br>**principales**|Se vincula con Negocio mediante config_negocios_sedes. No es<br>padre directo de Categoría de Proceso.|
|**Invariantes / reglas**<br>**de coherencia**|Una Sede no debe inferirse como perteneciente a un Negocio sin<br>una relación Negocio/Sede vigente.|

<!-- pdf p.39 -->
|**Propósito funcional**|Catálogo corporativo de Sedes consumido directamente por API<br>en solo lectura, sin tabla local propia.|
|---|---|
|**Vigencia / ciclo de**<br>**vida**|TI incorpora o retira la Sede del contexto de APUNTASA a<br>solicitud del Owner. Una retirada desaparece de todos los filtros,<br>incluso históricos; los datos persisten. No se infiere el retiro desde<br>un estado SAP o una indisponibilidad temporal.|
|**config_negocios_sed**|**es**|

|**Propósito funcional**|Materializa la asociación entre un Negocio y una Planta/Sede y<br>define el contexto Negocio/Sede utilizado por Formularios y<br>Alcance Datos.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; cat_negocios_id; sede_origen_id; estado; referencias de<br>creación y actualización.|
|**Relaciones**<br>**principales**|Relaciona cat_negocios con Sedes (referencia externa). Es<br>consumida por config_formularios_sedes y<br>config_usuarios_alcances.|
|**Invariantes / reglas**<br>**de coherencia**|La combinación Negocio + Sede es única. La relación no debe<br>reinterpretar históricos si posteriormente cambia su estado.|
|**Vigencia / ciclo de**<br>**vida**<br>**ms_categorias_proce**|ACTIVO/INACTIVO. Si una relación vuelve a utilizarse, se reactiva<br>la misma asociación en lugar de crear una combinación duplicada.<br>**so**<br>|
|**Propósito funcional**|Agrupa Procesos dentro de un Negocio y constituye el segundo<br>nivel de la jerarquía operativa.|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; cat_negocios_id; nombre; estado; descripcion; referencias de<br>creación y actualización.|
|**Relaciones**<br>**principales**|Pertenece a cat_negocios y agrupa ms_procesos.|
|**Invariantes / reglas**<br>**de coherencia**|El nombre debe ser único dentro del Negocio. Su Negocio<br>estructural no debe cambiarse de manera que reinterprete<br>históricos.|
|**Vigencia / ciclo de**<br>**vida**|ACTIVO/INACTIVO. Su inactivación vuelve inefectivos<br>operacionalmente a sus Procesos y Equipos sin cambiar<br>físicamente sus estados.|

**ms_categorias_proceso** 

|**ms_procesos**|
|---|

<!-- pdf p.40 -->
|**Propósito funcional**|Representa un Proceso perteneciente a una Categoría de<br>Proceso.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; ms_categorias_proceso_id; nombre; estado; descripcion;<br>referencias de creación y actualización.|
|**Relaciones**<br>**principales**|Pertenece a ms_categorias_proceso y agrupa ms_equipos.|
|**Invariantes / reglas**<br>**de coherencia**|El nombre debe ser único dentro de la Categoría. La Categoría<br>estructural debe preservarse para no reinterpretar históricos.|
|**Vigencia / ciclo de**<br>**vida**|ACTIVO/INACTIVO. Su inactivación vuelve inefectivos a sus<br>Equipos sin cambiar sus estados propios.|
|**ms_equipos**||
|**Propósito funcional**|Representa el nivel operativo al cual se asocia directamente un<br>Formulario.|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; ms_procesos_id; nombre; descripcion; estado; seis atributos<br>de auditoría. Agrupación funcional local sin código SAP.|
|**Relaciones**<br>**principales**|Pertenece a ms_procesos y es referenciado por ms_formularios.|
|**Invariantes / reglas**<br>**de coherencia**|El nombre debe ser único dentro del Proceso. Negocio, Categoría<br>y Proceso del Formulario se derivan a través del Equipo.|
|**Vigencia / ciclo de**<br>**vida**|ACTIVO/INACTIVO. Un Equipo solo es efectivo si él y toda su<br>cadena superior requerida se encuentran activos.|
|**cat_tipos_formulario**||
|**Propósito funcional**|Catálogo transversal que clasifica Formularios mediante los tipos<br>CTP, CTQ, Pruebas y Reg. PROD.|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; codigo; nombre; descripcion.|
|**Relaciones**<br>**principales**|Es referenciado por ms_formularios y config_usuarios_alcances.|
|**Invariantes / reglas**<br>**de coherencia**|No depende estructuralmente de Negocio, Planta/Sede,<br>Categoría, Proceso o Equipo. Su disponibilidad operativa se<br>deriva de Formularios aplicables y del alcance del Usuario.|

<!-- pdf p.41 -->
|**Propósito funcional**|Catálogo transversal que clasifica Formularios mediante los tipos<br>CTP, CTQ, Pruebas y Reg. PROD.|
|---|---|
|**Vigencia / ciclo de**<br>**vida**|No posee ciclo ACTIVO/INACTIVO funcional en el modelo de<br>datos.|
|**cat_tipos_pregunta**||

|**Propósito funcional**|Catálogo que define la naturaleza funcional de una Pregunta.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; codigo; nombre; descripcion. Tipos vigentes: NUMERICO,<br>TEXTO, OPCION_MULTIPLE, TITULO_DIVISION.|
|**Relaciones**<br>**principales**|Es referenciado por ms_preguntas.|
|**Invariantes / reglas**<br>**de coherencia**|La naturaleza de la Pregunta determina qué configuraciones y qué<br>tipo de Respuesta son compatibles.|
|**Vigencia / ciclo de**<br>**vida**|No posee ciclo ACTIVO/INACTIVO funcional en el modelo de<br>datos.|
|**cat_unidades_medida**||
|**Propósito funcional**|Catálogo de Unidades de Medida utilizadas por Preguntas<br>Numéricas.|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; nombre; nomenclatura; estado.|
|**Relaciones**<br>**principales**|Es referenciado por config_preguntas_numericas y,<br>opcionalmente, por config_preguntas_sedes como override.|
|**Invariantes / reglas**<br>**de coherencia**|Nombre y nomenclatura deben ser funcionalmente únicos. Una<br>Unidad INACTIVA no puede utilizarse en nuevas configuraciones.|
|**Vigencia / ciclo de**<br>**vida**|ACTIVO/INACTIVO. La inactivación no impide interpretar<br>configuraciones o resultados históricos.|

## 3.1.4. Reglas de negocio consolidadas del dominio

La jerarquía estructural es Negocio → Categoría de Proceso → Proceso → Equipo. 

Planta/Sede se asocia con Negocio mediante config_negocios_sedes y no es padre de Categoría de Proceso. 

La unicidad contextual se evalúa por Negocio + Categoría, Categoría + Proceso y Proceso + Equipo. 

La vigencia efectiva depende del estado propio y de todos los padres funcionales requeridos.

<!-- pdf p.42 -->
La inactivación o reactivación de un padre no altera automáticamente los estados físicos de sus hijos. 

Tipo de Formulario es un catálogo transversal. 

El término Subproceso del sistema anterior se interpreta como Equipo únicamente cuando representa el mismo nivel operativo validado. 

## 3.1.5. Eventos funcionales relevantes

En este capítulo los siguientes hechos se consideran funcionalmente relevantes para trazabilidad. No se definen como nombres obligatorios de eventos de integración: 

Creación o modificación de un maestro administrable. 

Inactivación o reactivación de Negocio, asociación local Negocio/Sede, Categoría, Proceso, Equipo o Unidad de Medida; APUNTASA no modifica atributos o estados del catálogo corporativo de Sedes. 

Asignación o retiro funcional de una relación Negocio/Sede. 

Cambios que alteren la disponibilidad operativa de una estructura.
