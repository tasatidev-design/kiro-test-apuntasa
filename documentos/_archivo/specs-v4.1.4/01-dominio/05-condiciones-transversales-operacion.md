---
titulo: "5.0 Condiciones transversales de operación"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 86-87
---
# 5.0 Condiciones transversales de operación

## 5. ESPECIFICACIÓN FUNCIONAL

Este capítulo especifica los objetivos funcionales del Usuario por Bounded Context. Cada CU agrupa acciones relacionadas y describe su secuencia, variantes, validaciones, información afectada y criterios verificables. Las coordinaciones de extremo a extremo se remiten al Capítulo 4. 

## 5.0. Condiciones transversales de operación

Las vistas y acciones no autorizadas permanecen ocultas. La autorización se verifica también al ejecutar la operación; el alcance vigente delimita Negocio, Planta/Sede y Tipo de Formulario. Ninguna asignación de alcance crea permisos en Seguridad NOVA. 

|**Vista o acción**|**Administrad**<br>**or**|**Editor**|**Visualizador**|
|---|---|---|---|
|Gráficos y filtros; Ingreso en consulta; Resumen<br>del Día|Sí|Sí|Sí|
|Registrar, Nueva Inspección y editar una Hora|Sí|Sí|No|
|Consultar y descargar Reportes|Sí|Sí|Sí|
|Actualizar registros de la consulta de Reportes|Sí|Sí|No|
|Gestión de Formularios y sus acciones|Sí|No|No|
|Gestión de Servicios y Configurar Accesos|Sí|No|No|

La jerarquía lógica es Negocio → Categoría de Proceso → Proceso → Equipo. Planta/Sede es una dimensión de aplicación relacionada con Negocio. Los selectores consumen relaciones existentes y no crean combinaciones por concatenar nombres o separar denominaciones con barras. 

La captura admite enteros y hasta dos decimales con punto. Los rangos de Valor y Especificación efectiva son bloqueantes cuando están configurados y se incumplen. Los mensajes de validación se muestran debajo del campo. Los textos de este capítulo definen la respuesta funcional, sin exigir literales de interfaz adicionales. 

Los Gráficos muestran un decimal; los reportes y Excel conservan la precisión registrada. La Hora operativa de una Inspección es independiente del momento de modificación o

<!-- pdf p.87 -->
sincronización. Hoy y días anteriores están permitidos con autorización; no se registran ni editan fechas futuras. No existe límite de edición de 30 días. 

Para las operaciones que persisten datos se aplica la auditoría estándar de seis atributos del Capítulo 6. Si existe autorización efectiva, autorizado_por identifica a quien autoriza y fecha_autorizo registra su fecha y hora reales. Cuando no aplica, no existe o no se requiere autorización en el flujo, autorizado_por copia el ID de creado_por y fecha_autorizo permanece NULL; esta asignación no representa una aprobación efectiva ni agrega un flujo, un rol o una pantalla. No se inventan autorizadores ni fechas para completar campos obligatorios. Si una autorización requerida aún está pendiente, Arquitectura y DBA deben resolver su representación compatible con autorizado_por NOT NULL. El guardado local no equivale a persistencia confirmada en servidor y las consultas no generan una modificación por sí mismas.
