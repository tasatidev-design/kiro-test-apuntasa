---
titulo: "5.0.6 Alcances, vigencias, auditoría y catálogo de mensajes (MSG-xxx)"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 103-108
---
# 5.0.6 Alcances, vigencias, auditoría y catálogo de mensajes (MSG-xxx)

## 5.0.6. Alcances vigencias auditoría y mensajes

Fecha Inicio es obligatoria y Fecha Fin es opcional; ambas son inclusivas por día completo en America/Lima y Fin no puede ser anterior a Inicio. No hay dos períodos solapados para el mismo Usuario + Negocio/Sede + Tipo. Una vigencia utilizada conserva su Inicio; para retirar acceso se registra el cierre sin cambiar retrospectivamente lo autorizado. Una

<!-- pdf p.104 -->
corrección de dato conserva el valor anterior, motivo, actor y fecha y no convierte operaciones rechazadas del pasado en autorizadas. 

La auditoría funcional registra únicamente cambios confirmados. El detalle identifica objeto, campo, actor, instante y valores anterior/nuevo. RETIRAR registra el retiro de una Respuesta; el valor numérico cero es un dato y no una ausencia. Un error, denegación o rechazo se registra en trazabilidad técnica y en el historial de sincronización cuando afecta una acción; no se presenta como cambio aplicado de maestros o resultados. 

La consulta de Auditoría de Cambios en Gestión de Servicios permanece disponible para el Administrador con AUDITORIA_CONSULTAR para estructura operativa, con filtros de fecha, entidad, objeto y actor, paginación y detalle anterior/nuevo. La evidencia de Formularios y asignaciones también se recupera mediante el servicio de auditoría autenticado y protegido por el mismo permiso. Owner corresponde al rol Administrador de APUNTASA; no constituye un cuarto rol. El Administrador con AUDITORIA_CONSULTAR consulta el historial de modificaciones dentro del detalle existente de Resultados, con actor, fecha y valores anterior/nuevo. Editor y Visualizador acceden al Resultado vigente conforme a sus permisos y alcance, sin consultar ese historial. Reportes y Gráficos utilizan exclusivamente los valores vigentes: una versión de auditoría no es otra medición y un valor retirado no participa en cálculos. La consulta es de solo lectura y registra su acceso en trazabilidad técnica. 

Un error de campo se presenta debajo del control con la condición incumplida y conserva los demás datos. Una operación de consulta sin confirmación mantiene filtros y permite reintentar sin crear objetos. Un Guardado sin confirmación no muestra éxito. La sesión sin vigencia impide sincronizar o confirmar en servidor; la continuidad de nuevas capturas locales sigue la Política de Sesiones de Seguridad NOVA y los datos ya ingresados se conservan. Las consultas sin coincidencias muestran un estado vacío, distinto de error técnico o falta de permiso. 

Catálogo maestro de mensajes

<!-- pdf p.105 -->
|**Código**|**Texto literal**|**Casos de uso**|
|---|---|---|
|**MSG-001**|**Configuración guardada correctamente.**|**CU-BC01-01, CU-BC01-04, CU-**<br>**BC01-05, CU-BC01-06**|
|**MSG-002**|**¿Deseas descartar los cambios sin guardar?**|**CU-BC01-01, CU-BC01-04, CU-**<br>**BC01-05, CU-BC01-06, CU-**<br>**BC03-01, CU-CD-03**|
|**MSG-003**|**No tienes permiso para realizar esta acción.**|**CU-BC01-01, CU-BC01-04, CU-**<br>**BC01-05, CU-BC01-06, CU-**<br>**BC01-08, CU-BC02-01, CU-**<br>**BC03-01, CU-BC03-02, CU-**<br>**BC03-03, CU-BC03-04, CU-**<br>**BC04-01, CU-BC05-02, CU-CD-**<br>**03, CU-CD-05, CU-CD-06, CU-**<br>**CD-07**|
|**MSG-004**|**Ingresa el nombre del elemento.**|**CU-BC01-01, CU-BC01-04, CU-**<br>**BC01-05, CU-BC01-06**|
|**MSG-005**|**Ya existe un elemento con ese nombre en el contexto**<br>**seleccionado.**|**CU-BC01-01, CU-BC01-04, CU-**<br>**BC01-05, CU-BC01-06, CU-**<br>**BC02-01**|
|**MSG-006**|**No se pudo confirmar el guardado. Verifica su**<br>**situación antes de reintentar.**|**CU-BC01-01, CU-BC01-04, CU-**<br>**BC01-05, CU-BC01-06**|
|**MSG-007**|**No hay elementos que coincidan con los filtros.**|**CU-BC01-08**|
|**MSG-008**|**No se pudo completar la consulta del catálogo.**|**CU-BC01-08**|
|**MSG-009**|**Formulario guardado correctamente.**|**CU-BC02-01**|
|**MSG-010**|**Esta definición tiene resultados. Crea una nueva**<br>**definición para cambiar su significado.**|**CU-BC02-01**|
|**MSG-011**|**Completa el dato obligatorio señalado.**|**CU-BC02-01**|
|**MSG-012**|**Completa el mínimo y el máximo de este rango.**|**CU-BC02-01**|
|**MSG-013**|**El mínimo no puede superar el máximo.**|**CU-BC02-01**|
|**MSG-014**|**La Especificación debe quedar dentro del Rango de**<br>**Valor.**|**CU-BC02-01**|
|**MSG-015**|**Ya existe un Formulario activo de este Tipo para el**<br>**Equipo en la Sede seleccionada.**|**CU-BC02-01**|
|**MSG-016**|**No hay Formularios que coincidan con la búsqueda.**|**CU-BC02-01**|
|**MSG-017**|**Resultados guardados correctamente.**|**CU-BC03-01, CU-CD-03**|
|**MSG-018**|**No hay resultados guardados para esta Fecha y Hora.**|**CU-BC03-01, CU-CD-03**|
|**MSG-019**|**Captura guardada en este dispositivo. Por**<br>**sincronizar.**|**CU-BC03-01, CU-BC06-02, CU-**<br>**CD-03**|
|**MSG-020**|**La selección no está dentro de tu alcance vigente.**|**CU-BC03-01, CU-BC03-03, CU-**<br>**BC03-04, CU-BC04-01, CU-CD-**<br>**03, CU-CD-05, CU-CD-06, CU-**<br>**CD-07**|
|**MSG-021**|**No existe un Formulario activo aplicable al contexto**<br>**seleccionado.**|**CU-BC03-01, CU-CD-03**|
|**MSG-022**|**Existe más de un Formulario activo aplicable. La**<br>**captura no está disponible.**|**CU-BC03-01, CU-CD-03**|
|**MSG-023**|**Completa esta Pregunta.**|**CU-BC03-01, CU-CD-03**|
|**MSG-024**|**El valor admite como máximo {decimales} decimales.**|**CU-BC03-01, CU-CD-03**|
|**MSG-025**|**El valor debe estar entre {mínimo} y {máximo} del**<br>**Rango de Valor.**|**CU-BC03-01, CU-CD-03**|

<!-- pdf p.106 -->
|**MSG-026**<br>**MSG-027**|**El valor debe estar entre {mínimo} y {máximo} de**<br>**Especificación.**<br>**Ya existe una Inspección para esa Fecha y Hora.**<br>**Consulta su registro para editarlo.**|**CU-BC03-01**<br>**CU-BC03-01, CU-CD-03**|
|---|---|---|
|**MSG-028**|**No se permite registrar ni editar una Fecha futura.**|**CU-BC03-01, CU-CD-03**|
|**MSG-029**|**No se pudo confirmar el guardado. Se conservará la**<br>**captura para verificar su resultado.**|**CU-BC03-01, CU-CD-03**|
|**MSG-030**|**El Formulario está inactivo y sus resultados son de**<br>**solo lectura.**|**CU-BC03-01, CU-BC03-02, CU-**<br>**CD-04, CU-CD-05**|
|**MSG-031**|**No tienes un alcance de datos vigente asignado.**<br>**Solicita su configuración al Administrador de**<br>**APUNTASA**|**CU-BC03-01, CU-BC03-02, CU-**<br>**BC03-03, CU-BC03-04, CU-CD-**<br>**03, CU-CD-06, CU-CD-07**|
|**MSG-032**|**No hay resultados para los filtros seleccionados.**|**CU-BC03-03, CU-CD-06**|
|**MSG-033**|**Fecha Desde no puede ser posterior a Fecha Hasta.**|**CU-BC03-03, CU-BC03-04, CU-**<br>**CD-06, CU-CD-07**|
|**MSG-034**|**No se pudo completar la consulta.**|**CU-BC03-03, CU-CD-06**|
|**MSG-035**|**Archivo de resultados disponible.**|**CU-BC03-03, CU-CD-06**|
|**MSG-036**|**No hay datos para el contexto y período**<br>**seleccionados.**|**CU-BC03-04, CU-CD-07**|
|**MSG-037**|**No calculable: se requieren al menos dos**<br>**observaciones.**|**CU-BC03-04, CU-CD-07**|
|**MSG-038**|**Coeficiente de variación no calculable: promedio**<br>**igual a cero.**|**CU-BC03-04, CU-CD-07**|
|**MSG-039**|**No se pudo completar la consulta de gráficos.**|**CU-BC03-04, CU-CD-07**|
|**MSG-040**|**Alcance de datos guardado correctamente.**|**CU-BC04-01**|
|**MSG-041**|**¿Confirmas guardar el alcance de este Usuario?**|**CU-BC04-01**|
|**MSG-042**|**El inicio de una vigencia utilizada se conserva.**<br>**Registra el cierre o la corrección trazable.**|**CU-BC04-01**|
|**MSG-043**|**Selecciona un Usuario existente.**|**CU-BC04-01**|
|**MSG-044**|**Selecciona Negocio, Sede y Tipo de Formulario.**|**CU-BC04-01**|
|**MSG-045**|**Fecha Fin no puede ser anterior a Fecha Inicio.**|**CU-BC04-01**|
|**MSG-046**|**Ya existe una vigencia que se superpone para esta**<br>**combinación.**|**CU-BC04-01**|
|**MSG-047**|**No hay cambios de maestros para los filtros**<br>**seleccionados.**|**CU-BC05-02**|
|**MSG-048**|**Detalle del cambio.**|**CU-BC05-02**|
|**MSG-049**|**No se pudo guardar en este dispositivo**|**CU-BC06-02**|
|**MSG-050**|**Existe una modificación posterior**|**CU-CD-05**|
|**MSG-051**|**Conflicto de modificación simultánea**|**CU-CD-05**|
|**MSG-052**|**La Inspección cambió durante la revisión. Revisa los**<br>**valores actuales antes de confirmar**|**CU-CD-05**|
|**MSG-053**|**La Pregunta no pertenece al Formulario**<br>**seleccionado. Actualiza la captura.**|**CU-CD-03**|
|**MSG-054**|**La opción seleccionada no pertenece a esta**<br>**Pregunta. Revisa la respuesta.**|**CU-CD-03**|
|**MSG-055**|**El campo {nombre del campo} admite como máximo**<br>**{longitud máxima} caracteres.**|**CU-BC01-01, CU-BC01-04, CU-**<br>**BC01-05, CU-BC01-06, CU-**<br>**BC02-01, CU-CD-03**|

<!-- pdf p.107 -->
|**MSG-056**|**El valor ingresado no corresponde al tipo de**<br>**respuesta de esta Pregunta.**|**CU-CD-03**|
|---|---|---|
|**MSG-057**|**No se pudo recuperar la Inspección seleccionada.**<br>**Actualiza la consulta e intenta nuevamente.**|**CU-CD-04**|
|**MSG-058**|**No se pudo completar la sincronización. Las**<br>**capturas se conservan en este dispositivo. Intenta**<br>**nuevamente cuando haya conexión.**|**CU-BC06-02, CU-CD-05**|
|**MSG-059**|**No se pudo preparar el archivo de resultados. Intenta**<br>**nuevamente.**|**CU-CD-06**|
|**MSG-060**|**No se pudo cargar el detalle del gráfico. Intenta**<br>**nuevamente.**|**CU-CD-07**|
|**MSG-061**|**Selecciona {nivel requerido} para continuar.**|**CU-BC01-04, CU-BC01-05, CU-**<br>**BC01-06**|
|**MSG-062**|**El elemento seleccionado ya no está disponible.**<br>**Actualiza la selección.**|**CU-BC01-04, CU-BC01-05, CU-**<br>**BC01-06**|
|**MSG-063**|**El contexto seleccionado está inactivo y no permite**<br>**esta operación.**|**CU-BC01-04, CU-BC01-05, CU-**<br>**BC01-06**|
|**MSG-064**|**No se puede eliminar esta Pregunta porque tiene**<br>**respuestas registradas. Puedes inactivarla.**|**CU-BC02-01**|
|**MSG-065**|**No se puede eliminar esta opción porque tiene**<br>**respuestas registradas. Puedes inactivarla.**|**CU-BC02-01**|
|**MSG-066**|**No se pudo confirmar el guardado del Formulario. Se**<br>**conservarán los cambios para verificar su resultado.**|**CU-BC02-01**|
|**MSG-067**|**Ya existe una Pregunta con ese orden en este**<br>**Formulario.**|**CU-BC02-01**|
|**MSG-068**|**Ya existe una opción con ese orden en esta**<br>**Pregunta.**|**CU-BC02-01**|
|**MSG-069**|**Ya existe una opción con ese valor en esta Pregunta.**|**CU-BC02-01**|
|**MSG-070**|**No hay resultados registrados para el contexto y la**<br>**fecha seleccionados.**|**CU-BC03-02**|
|**MSG-071**|**No se pudo cargar el Resumen del Día. Intenta**<br>**nuevamente.**|**CU-BC03-02**|
|**MSG-072**|**Los elementos seleccionados no pertenecen a la**<br>**misma estructura. Revisa la selección.**|**CU-BC04-01**|
|**MSG-073**|**Ingresa la Fecha Inicio del alcance.**|**CU-BC04-01**|
|**MSG-074**|**No se pudo confirmar el guardado del alcance. Se**<br>**conservarán los datos para verificar su resultado.**|**CU-BC04-01**|
|**MSG-075**|**Tu sesión ha vencido. Inicia sesión para continuar**<br>**capturando. Los datos ingresados se conservan en**<br>**este dispositivo.**|**CU-BC06-02**|
|**MSG-076**|**Tu sesión ha vencido. Inicia sesión para sincronizar.**<br>**Las capturas se conservan en este dispositivo.**|**CU-BC06-02**|
|**MSG-077**|**¿Confirmas quitar esta configuración particular de la**<br>**Sede {sede}? Al guardar el Formulario se utilizará la**<br>**configuración general.**|**CU-BC02-01**|
|**MSG-078**|**El día operativo está cerrado. Solo puede consultar**<br>**los resultados.**|**CU-BC03-01**|
|**MSG-079**|**Ingresa al menos una Respuesta válida para guardar**<br>**la Inspección.**|**CU-BC03-01**|

<!-- pdf p.108 -->
|**MSG-080**|**El Formulario activo debe tener al menos una Sede**<br>**disponible y una Pregunta visible que admita**<br>**respuesta en cada Sede aplicada.**|**CU-BC02-01**|
|---|---|---|
|**MSG-081**|**Inactiva primero los descendientes activos de la**<br>**estructura.**|**CU-BC01-01**|
|**MSG-082**|**No se puede cambiar la asignación de un elemento**<br>**guardado. Inactívalo y crea otro en el contexto**<br>**correcto.**|**CU-BC01-01**|
