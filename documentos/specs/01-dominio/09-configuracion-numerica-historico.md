---
titulo: "5.0.4 Configuración numérica y conservación del significado histórico"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 101-102
---
# 5.0.4 Configuración numérica y conservación del significado histórico

## 5.0.4. Configuración numérica y conservación del significado histórico

codigo_variable es opcional, inicialmente NULL, no visible ni editable en las interfaces. Cada valor informado es único globalmente entre las Preguntas de APUNTASA y no se reutiliza; su identificación se realiza por el ID interno de la Pregunta. Se completa posteriormente mediante SQL autorizado sin cambiar identidad, significado ni Respuestas. codigo_formulario también es opcional y se completa por SQL autorizado; no se establece una nueva regla de unicidad para este campo. No se importan Resultados del sistema anterior. Título/División conserva codigo_variable NULL; duplicar una Pregunta crea otra identidad con código vacío. 

La asociación técnica del código exige identificar la Pregunta por su ID interno, comprobar unicidad global de los valores informados y conservar la correspondencia estable. Un rechazo conserva los datos persistidos y entrega diagnóstico técnico sin introducir controles de código en la interfaz. 

Las variables Temperatura Licor 1, Temperatura Licor 2, Temperatura Licor 3 y Temperatura Licor 4 pertenecen al Formulario PRESTREINER - CTQ, asociado al Equipo Prestrainer. Observaciones de Prestrainer pertenece al mismo Formulario. COCINA-CTQ es una definición independiente. Las referencias externas son 31 para Prestrainer y 11 para Cocina; no se utilizan como identificadores internos predeterminados de NOVA. Cada Pregunta se define una sola vez en su Formulario y se aplica a las Sedes habilitadas; sus resultados se registran por Sede e Inspección. Estas temperaturas no se duplican en Cocina ni comparten mediciones automáticamente entre ambos Formularios. 

En este ámbito se aplican Valor obligatorio, Especificación opcional y Unidad general común; RN-007, RN-008, RN-026 y RN-027 y la sección 7.3.4 precisan límites, contención, bloqueo y advertencia. 

Para configurar límites se exige mínimo ≤ máximo; ambos extremos pueden ser iguales. La Especificación general o particular debe quedar contenida en Valor. La validación de una captura y sus mensajes distingue el bloqueo de Valor de la advertencia no bloqueante de Especificación. 

El mensaje estándar de Rango de Valor es «El valor debe estar entre {mínimo} y {máximo} del Rango de Valor.» y el de Especificación es «El valor debe estar entre {mínimo} y {máximo} de Especificación.». Los parámetros se sustituyen por los límites efectivos de la captura, incluidos los particulares de Sede para Especificación. mensaje_fuera_rango complementa ambos estándares, nunca los sustituye. Si se incumplen ambos rangos se presentan ambos mensajes y el complemento una sola vez por Pregunta. NULL, vacío o solo espacios no agrega complemento. Los mensajes se muestran debajo del campo y el valor se conserva para corrección. 

Las Respuestas conservan sus límites aplicados por RN-042; la modificación de Unidad se limita por RN-008. Los campos que materializan los límites se detallan en 6.2.3.2. 

Desde la primera Inspección quedan inmutables el Tipo de Formulario, las relaciones de aplicación utilizadas, el conjunto de Preguntas y opciones, la obligatoriedad, el tipo de Pregunta y el significado del enunciado. Los cambios de significado o estructura requieren otra definición con identidad propia. El orden y la ortografía pueden ajustarse sin alterar el significado. Los rangos pueden modificarse para nuevas Respuestas, conservando en las

<!-- pdf p.102 -->
existentes sus límites aplicados; no se generan versiones automáticas del Formulario. Los nombres de Negocio, Categoría, Proceso, Equipo y Formulario pueden modificarse sin límite de cantidad, con permiso y auditoría anterior/nuevo, aun cuando existan Resultados. Las vistas operativas y consultas históricas presentan el nombre vigente; las denominaciones anteriores se conservan en auditoría. Renombrar no cambia identidades ni permite alterar asignaciones estructurales. 

Una Pregunta u opción con Respuestas no se elimina físicamente. Se puede inactivar y conservar su interpretación histórica. Ocultar una Pregunta para nuevas capturas en una Sede conserva configuración y datos existentes y excluye su obligatoriedad futura. Los valores históricos de Preguntas ocultas o inactivas continúan visibles en Resumen y Reportes autorizados y no se retiran por ese cambio de disponibilidad. En edición, tales valores se conservan sin modificación; una opcional visible y activa solo se retira por una acción explícita del Usuario.
