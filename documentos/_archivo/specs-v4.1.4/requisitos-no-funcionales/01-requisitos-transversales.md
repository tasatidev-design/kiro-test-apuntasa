---
titulo: "8.1 Requisitos transversales (RNF-001..012)"
tipo: rnf
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 272-277
---
# 8.1 Requisitos transversales (RNF-001..012)

## 8. REQUISITOS NO FUNCIONALES

Este capítulo define las cualidades que debe cumplir NOVA APUNTASA para operar con seguridad, integridad, trazabilidad y consistencia, tanto con conexión como durante la experiencia offline. Los doce requisitos RNF mantienen sus identificadores y se expresan como condiciones verificables de la solución. 

El cumplimiento de una función no basta si deja información parcialmente confirmada, expone datos fuera de alcance o pierde la trazabilidad de una modificación. Las reglas funcionales y sus validaciones se conservan en el Capítulo 7; aquí se desarrolla la calidad exigida a su ejecución, sin repetir los flujos operativos del Capítulo 5. 

## 8.1. Requisitos transversales

|**ID**|**Cualidad**|**Ámbito principal**|
|---|---|---|
|RNF-001|Usabilidad|Todos los BC|
|RNF-002|Responsive|Todos los BC|
|RNF-003|Integridad|BC03; BC06|
|RNF-004|Seguridad|Todos los BC; BC04 delimita datos|
|RNF-005|Trazabilidad|BC05 con BC01 a BC04 y BC06|
|RNF-006|Idempotencia|BC06; BC03|
|RNF-007|Consistencia|BC06; BC03; BC04; BC02|
|RNF-008|Histórico|BC01; BC02; BC03; BC05|
|RNF-009|Mantenibilidad|Todos los BC; BC04|
|RNF-010|Exportación|BC03; BC04; BC02 para Formularios|
|RNF-011|Rendimiento|BC03; BC04|
|RNF-012|Observabilidad|Todos los BC; BC05 mantiene Auditoría separada|

## 8.1.1. RNF-001 — Usabilidad

Requisito: La interfaz debe mantener una navegación consistente con el patrón NOVA. Finalidad: Mantener una experiencia de navegación consistente que permita reconocer el contexto y las acciones disponibles. 

Alcance: Transversal; vistas operativas de APUNTASA. 

Condición exigida: La navegación sigue el patrón NOVA y conserva denominaciones coherentes entre captura, Formularios, Reportes, Gráficos, Servicios, Accesos y Auditoría. El Usuario identifica el contexto seleccionado y el resultado de sus acciones. 

Verificación: Recorrer las vistas autorizadas y comprobar la consistencia de navegación, términos y respuestas de interacción. Las condiciones de pérdida de datos se prueban con la confirmación de descarte establecida en el Capítulo 7. 

Trazabilidad funcional: CU-BC02-01; CU-BC03-01; CU-BC03-03; CU-BC03-04; CU-BC0401; CU-BC05-02.

<!-- pdf p.273 -->
## 8.1.2. RNF-002 — Responsive

Requisito: Las vistas operativas deben ser utilizables en los tamaños de pantalla contemplados por el módulo. 

Finalidad: Permitir utilizar el módulo en los tamaños de pantalla contemplados, manteniendo acceso a los controles y comprensión de los datos. 

Alcance: Vistas operativas y elementos de captura, consulta y configuración. 

Condición exigida: La adaptación de la vista mantiene utilizables filtros, campos, mensajes y acciones autorizadas. La presentación responsive no altera el contexto, las reglas de validación ni el significado del dato. 

Verificación: Verificar las mismas operaciones y validaciones en los tamaños contemplados para el módulo; comprobar lectura de mensajes y acceso a acciones sin pérdida de información funcional. 

Trazabilidad funcional: CU-BC03-01; CU-BC03-02; CU-BC03-03; CU-BC03-04; CU-BC0201. 

## 8.1.3. RNF-003 — Integridad

Requisito: Las operaciones de Guardado no deben dejar una Inspección parcialmente confirmada. 

Finalidad: Impedir que una operación se presente como confirmada cuando solo una parte de la información ha quedado conservada. 

Alcance: Guardado de Inspección y sus Respuestas, tanto en registro como en modificación y aplicación offline. 

Condición exigida: La confirmación comprende una Inspección coherente con sus Respuestas válidas. Si el Guardado no se completa, no queda una nueva Inspección parcialmente confirmada ni una modificación parcialmente comunicada como exitosa. 

Verificación: Provocar una validación fallida y una falla de persistencia durante registro y modificación; comprobar ausencia de confirmación parcial y conservación de la coherencia del estado previo. Repetir la comprobación al aplicar una acción offline. 

Trazabilidad funcional: CU-CD-03; CU-CD-04; CU-CD-05; CU-BC03-01. 

## 8.1.4. RNF-004 — Seguridad

Requisito: Las operaciones protegidas deben revalidar autorización en backend. 

Finalidad: Evitar acceso o modificación de información sin capacidad autorizada y alcance vigente. 

Alcance: Operaciones protegidas, consultas y exportaciones, con revalidación al sincronizar. 

Condición exigida: El backend comprueba autorización en cada operación protegida. La interfaz oculta vistas y acciones no autorizadas; esa ocultación no sustituye la validación del backend. APUNTASA verifica el alcance de datos sin administrar identidades, Roles, Perfiles ni Permisos de NOVA.

<!-- pdf p.274 -->
Verificación: Intentar una acción protegida sin capacidad y otra con capacidad pero fuera de alcance; ambas deben impedir el acceso al dato o su modificación. Comprobar también la revalidación de acciones offline y de exportaciones. 

Trazabilidad funcional: CU-BC04-01; CU-CD-03; CU-CD-04; CU-CD-05; CU-CD-06; CU-CD07. 

## 8.1.5. RNF-005 — Trazabilidad

Requisito: Los cambios funcionales relevantes deben poder reconstruirse mediante Auditoría. 

Finalidad: Reconstruir la operación efectuada, su actor y los objetos o datos afectados. 

Alcance: Cambios funcionales relevantes y su consulta autorizada. 

Condición exigida: La Auditoría Funcional conserva la relación entre operación y eventos relevantes, la identificación lógica del Usuario y la información de cambio que corresponda. No se sustituye el estado operativo por el registro de Auditoría. 

Verificación: Ejecutar un cambio auditable y reconstruir su actor, acción y objeto afectado mediante los registros de Auditoría. Comprobar que navegar, filtrar o consultar ordinariamente no genera por sí solo una modificación funcional auditada. 

Trazabilidad funcional: CU-BC05-02; CU-CD-03; CU-CD-04; CU-CD-05. 

Todas las tablas propias incluyen al final seis atributos de auditoría, exactamente en este orden: fecha_creacion datetime NOT NULL, fecha_actualizacion datetime NULL, fecha_autorizo datetime NULL, creado_por varchar(100) NOT NULL, actualizado_por varchar(100) NULL y autorizado_por varchar(100) NOT NULL. La obligación incluye maestras, catálogos, configuraciones, relaciones, operativas, históricas y las propias tablas de Auditoría Funcional. Si existe autorización efectiva, autorizado_por identifica a quien autoriza y fecha_autorizo registra su fecha y hora reales. Cuando no aplica, no existe o no se requiere autorización en el flujo, autorizado_por copia el ID de creado_por y fecha_autorizo permanece NULL; esta asignación no representa una aprobación efectiva ni agrega un flujo, un rol o una pantalla. No se inventan autorizadores ni fechas para completar campos obligatorios. Si una autorización requerida aún está pendiente, Arquitectura y DBA deben resolver su representación compatible con autorizado_por NOT NULL. Los seis metadatos no sustituyen Operación y Evento de BC05 ni provocan auditoría funcional recursiva. 

## 8.1.6. RNF-006 — Idempotencia

Requisito: Las acciones offline repetidas no deben generar duplicidad. 

Finalidad: Evitar duplicidad de Inspecciones, Respuestas y efectos funcionales por repetir una solicitud ya procesada. 

Alcance: Acciones offline recibidas nuevamente por reintento o repetición de la misma acción. 

Condición exigida: La acción conserva accion_id en los reintentos. Si ya fue procesada, no se aplica otra vez y se identifica el resultado DUPLICADA. No se obtiene una nueva intención funcional por cada reenvío.

<!-- pdf p.275 -->
Verificación: Reenviar la misma acción después de su aplicación y verificar que no cambian nuevamente los datos, no aparece una segunda Inspección y se mantiene la trazabilidad de su resultado. 

Trazabilidad funcional: CU-CD-05; CU-BC06-02. 

## 8.1.7. RNF-007 — Consistencia

Requisito: El servidor constituye la fuente de verdad para datos sincronizados. 

Finalidad: Conservar una versión sincronizada válida, trazable y coherente con las últimas modificaciones realizadas. 

Alcance: Datos confirmados después de la sincronización y coherencia entre la información local y la información aplicada. 

Condición exigida: La aplicación en servidor revalida autorización, alcance y datos. Para una misma Inspección prevalece la última modificación realizada, incluida offline, conservando Hora operativa y trazabilidad del Usuario y de actualización. El orden de recepción no sustituye la prioridad de modificación. 

Verificación: Modificar una Inspección con conexión y posteriormente sin conexión; al sincronizar debe conservarse la modificación realizada más tarde y la Hora operativa original. Repetir la acción sin multiplicar sus efectos. 

Trazabilidad funcional: CU-CD-05; CU-BC06-02; CU-CD-04. 

## 8.1.8. RNF-008 — Histórico

Requisito: La inactivación de catálogos no debe impedir interpretar información histórica. 

Finalidad: Permitir interpretar lo registrado aunque los elementos de configuración ya no estén disponibles para nuevas operaciones. 

Alcance: Catálogos, Formularios, Preguntas, opciones e Inspecciones que mantienen referencias históricas. 

Condición exigida: La inactivación conserva los identificadores y las referencias necesarias para comprender la información histórica. Preguntas y opciones con Respuestas no se eliminan físicamente. La conservación del histórico no habilita editar una Inspección con Formulario actualmente INACTIVO. 

Verificación: Inactivar una definición con información registrada y comprobar que el histórico puede interpretarse y que no se habilita la operación de edición prohibida. 

Trazabilidad funcional: CU-BC02-01; CU-BC03-03; CU-BC03-02; CU-BC05-02. 

## 8.1.9. RNF-009 — Mantenibilidad

Requisito: Las responsabilidades de Seguridad NOVA y APUNTASA deben permanecer separadas. 

Finalidad: Conservar responsabilidades estables y evitar duplicaciones de identidad o configuración de capacidades. 

Alcance: Límites entre Seguridad NOVA, alcance de APUNTASA y los seis BC del módulo.

<!-- pdf p.276 -->
Condición exigida: Seguridad NOVA mantiene autenticación, Usuarios, Roles, Perfiles y Permisos; APUNTASA mantiene el alcance sobre datos operativos y las entidades propias de sus BC. Las referencias de Usuario no crean entidades de seguridad locales. 

Verificación: Revisar que la configuración de Accesos solo administra Negocio, Sede y Tipo con vigencias; verificar que no existe administración local de Roles o Permisos ni duplicación física de Usuarios en el modelo de APUNTASA. 

Trazabilidad funcional: CU-BC04-01; Capítulos 2, 3 y 6. 

## 8.1.10. RNF-010 — Exportación

Requisito: La generación de Excel debe realizarse sobre los resultados filtrados según alcance autorizado. 

Finalidad: Evitar que la descarga amplíe el conjunto autorizado o altere la precisión de los datos. 

Alcance: Exportación a Excel de Resultados y generación de información según filtros y alcance autorizado. 

Condición exigida: El archivo corresponde al conjunto filtrado dentro del alcance del Usuario. Los Reportes y exportaciones conservan la precisión registrada. En la exportación de Formularios se incluyen todas las coincidencias y no solo la página visible. 

Verificación: Comparar el archivo con el conjunto esperado por filtros y alcance y con los valores registrados. Verificar la exportación de Formularios con más de una página y su deshabilitación cuando no existen coincidencias. 

Trazabilidad funcional: CU-CD-06; CU-BC03-03; CU-BC02-01. 

## 8.1.11. RNF-011 — Rendimiento

Requisito: La paginación de Reportes debe evitar cargar innecesariamente todos los resultados en una sola vista. 

Finalidad: Evitar una carga innecesaria de todos los Resultados en la vista de consulta. 

Alcance: Consulta de Reportes y navegación de resultados. 

Condición exigida: La consulta de Reportes utiliza paginación. La información presentada en cada página conserva los filtros y el alcance aplicado. La paginación visual no limita por sí sola el conjunto que corresponde a una exportación. 

Verificación: Consultar un conjunto que supere una página y verificar navegación paginada con filtros y alcance constantes. Comprobar que no se confunde una página de consulta con el total del conjunto filtrado. 

Trazabilidad funcional: CU-CD-06; CU-BC03-03.

<!-- pdf p.277 -->
## 8.1.12. RNF-012 — Observabilidad

Requisito: Errores técnicos deben registrarse mediante logging técnico independiente de Auditoría Funcional. 

Finalidad: Permitir analizar fallas técnicas sin convertirlas en eventos de negocio ni perder la separación con Auditoría Funcional. 

Alcance: Errores técnicos de las operaciones del módulo, incluidos errores de persistencia y sincronización. 

Condición exigida: Los errores técnicos se registran mediante logging independiente de la Auditoría Funcional. Un registro técnico no sustituye el dato operativo, el resultado de una acción offline ni la evidencia de un cambio funcional relevante. 

Verificación: Provocar una falla técnica y comprobar su registro técnico separado; verificar que no se acredita por ese registro un Guardado exitoso ni una operación funcional inexistente. 

Trazabilidad funcional: CU-CD-03; CU-CD-04; CU-CD-05; CU-BC05-02. 

## 8.2. Requisitos específicos por Bounded Context

Estas condiciones particularizan los RNF transversales en los contextos que administran o consumen la información. No crean nuevos identificadores RNF ni atribuyen al consumidor la propiedad del dato administrado por otro BC.
