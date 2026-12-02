---
titulo: "5.0.3 Gobierno de maestros y abastecimiento inicial"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 100-101
---
# 5.0.3 Gobierno de maestros y abastecimiento inicial

## 5.0.3. Gobierno de maestros y abastecimiento inicial

Gestión de Servicios conserva el padre asignado desde el primer Guardado (RN-047). La inactivación y reactivación siguen RN-028. Los cambios de nombre y su presentación histórica siguen RN-050. 

Sedes se consume directamente de la API corporativa como catálogo de solo lectura con identificador estable, código, código SAP y nombre. No existe tabla local ms_sedes ni cat_sedes. config_negocios_sedes conserva la asociación local mediante cat_negocios_id y sede_origen_id, única por combinación, con estado y auditoría. El Owner solicita a TI la incorporación o retiro de Sedes del contexto del módulo; APUNTASA no edita sus atributos corporativos. La Sede retirada deja de aparecer en todos los filtros, incluidos Reportes y Gráficos históricos, conservando configuraciones y Resultados almacenados. Una reincorporación no reactiva asignaciones o Formularios expresamente inactivados. Las Unidades de Medida permanecen como catálogo local predefinido, abastecido mediante carga controlada con actor, fecha y detalle del cambio. 

El abastecimiento inicial comprende maestros, Formularios, Preguntas, opciones y unidades validados por negocio. NOVA genera identificadores internos propios y no realiza una migración de datos del sistema anterior. Los resultados operativos históricos no se importan como nuevas Inspecciones. Los códigos externos son referencias comparativas opcionales; no se exige su carga inicial ni sustituyen las identidades propias de NOVA. 

Los estados son ACTIVO e INACTIVO. Los Tipos de Formulario son CTP, CTQ, PRUEBAS y REG_PROD. Los Tipos de Pregunta son NUMERICO, TEXTO, OPCION_MULTIPLE y TITULO_DIVISION; OPCION_MULTIPLE presenta varias alternativas y permite seleccionar una sola. Los catálogos se resuelven por código, no por un ID numérico supuesto. 

Los Negocios corporativos se incorporan desde la API corporativa en cat_negocios; cuando tienen referencia, negocio_origen_id es estable, único e inmutable. APUNTASA conserva su ID local, nombre local obligatorio editable, estado y auditoría. El nombre se inicializa con la denominación corporativa y los cambios locales no modifican el origen. La incorporación no crea Negocios corporativos. Un Negocio local puede existir sin referencia de origen, con negocio_origen_id NULL. El conjunto inicial comprende HyAP, Omega y Congelado. Equipo es una agrupación funcional local que puede representar etapa, sistema, actividad o conjunto de activos; no se alimenta de SAP ni requiere código SAP o vínculo automático con un activo físico.

<!-- pdf p.101 -->
