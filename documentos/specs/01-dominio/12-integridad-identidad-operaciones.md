---
titulo: "5.0.7 Integridad, identidad y conservación de las operaciones"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 108-109
---
# 5.0.7 Integridad, identidad y conservación de las operaciones

## 5.0.7. Integridad identidad y conservación de las operaciones

Un Guardado confirmado conserva conjuntamente la Inspección, sus Respuestas válidas y la evidencia de los cambios efectuados. Si la operación no puede completarse íntegramente, los datos previamente confirmados conservan sus valores y no se muestra éxito. La captura ingresada permanece disponible para comprobar el resultado de la misma operación antes de reintentar. La interfaz diferencia una falla confirmada de una respuesta todavía no confirmada; en este último caso recupera la situación de la operación y evita una segunda aplicación. 

Las solicitudes simultáneas deben producir un estado final que cumpla las mismas reglas de una operación individual. Para la misma combinación de Equipo, Negocio/Sede y Tipo solo puede quedar una aplicación de Formulario activa; para el mismo Usuario, Negocio/Sede y Tipo no pueden quedar períodos de alcance superpuestos. La solicitud que no puede confirmarse conserva su entrada y comunica el conflicto mediante el mensaje del caso de uso. El orden de llegada no permite omitir validaciones. 

Aplicación local de RN-024: ejecutar la condición de la Matriz Consolidada de Reglas y comprobar sus criterios de aceptación en este CU. 

La identidad estable de Seguridad NOVA identifica al Usuario aunque cambie su nombre visible. La evidencia distingue al creador del registro, al Usuario de la última modificación y al actor de cada cambio. Editar no sustituye al creador original ni reasigna capturas a otra identidad. Los metadatos de autorización con autorizado_por y fecha_autorizo NULL expresan ausencia de autorización efectiva; la interfaz y la auditoría no los presentan como una aprobación. 

La recuperación local conserva el Usuario de origen, contexto de medición, datos ingresados, identidad y situación de la acción. Al volver a abrir la aplicación y autenticarse, el Usuario recupera sus capturas, distinguiendo cuáles tienen referencia temporal confiable y cuáles requieren revisión. Cambiar de Usuario mantiene inaccesibles las capturas ajenas. Una actualización de contexto conserva las capturas no aplicadas y no modifica silenciosamente sus valores para adaptarlos a otra definición. 

La operación offline se limita a Ingreso de Resultados: crear Inspecciones y Respuestas con contexto autorizado previamente disponible y corregir capturas locales aún sin sincronizar durante el mismo día operativo. No permite editar registros ya sincronizados ni operar sin conexión en Formularios, Gestión de Servicios, Configuración de Accesos, Reportes o Gráficos. El vencimiento de sesión no elimina datos; nuevas capturas se sujetan a la Política de Sesiones de Seguridad NOVA. Para sincronizar se exige autenticación vigente y revalidación de permisos, alcance y disponibilidad. El contexto local incluye estructura, aplicación de Formulario, Preguntas, opciones, obligatoriedad, precisión, Unidad general y

<!-- pdf p.109 -->
límites efectivos por Sede. Actualizar el contexto no elimina ni adapta silenciosamente capturas sin disposición. 

El abastecimiento inicial y sus cambios posteriores conservan la coherencia del catálogo: cada Formulario referencia su Equipo y Tipo existentes, cada aplicación referencia una relación Negocio/Sede existente y cada Pregunta numérica referencia una Unidad de Medida existente. Los códigos canónicos identifican estados, Tipos de Formulario, Tipos de Pregunta y acciones de auditoría sin depender de IDs numéricos predeterminados. El contenido autorizado se contrasta con el conjunto cargado por correspondencia de registros y relaciones; una carga inválida no se presenta como alta confirmada ni deja relaciones incompletas. 

La aceptación de estas garantías se comprueba mediante operaciones y consultas: resultado confirmado, datos conservados, contexto autorizado, evidencia y mensajes. El cumplimiento de una regla no depende de que la especificación funcional seleccione índices, bloqueos, procedimientos SQL, algoritmos de cifrado, claims o endpoints. Esas elecciones de construcción deben conservar los resultados exigidos y los datos definidos en el capítulo 6. 

Criterios relacionados: CA-CD-03-021, CA-CD-03-034, CA-CD-03-034-B, CA-BC02-01-039, CA-BC04-01-021, CA-BC05-02-009, CA-BC06-02-017 y CA-BC06-02-018.
