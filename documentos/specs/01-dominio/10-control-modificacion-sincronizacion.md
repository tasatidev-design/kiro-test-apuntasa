---
titulo: "5.0.5 Control de modificación y sincronización"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 102-103
---
# 5.0.5 Control de modificación y sincronización

## 5.0.5. Control de modificación y sincronización

Para esta operación se aplican RN-030 y la sección 7.3.6: identidad de acción, imagen completa, fuente temporal, precedencia, versión, reintento y resultado. La revisión y disposición del contenido local se ejecutan en los pasos de recuperación de esta sección. 

La operación offline se limita a Ingreso de Resultados: crear Inspecciones y Respuestas con contexto autorizado previamente disponible y corregir capturas locales aún sin sincronizar durante el mismo día operativo. No permite editar registros ya sincronizados ni operar sin conexión en Formularios, Gestión de Servicios, Configuración de Accesos, Reportes o Gráficos. El vencimiento de sesión no elimina datos; nuevas capturas se sujetan a la Política de Sesiones de Seguridad NOVA. Para sincronizar se exige autenticación vigente y revalidación de permisos, alcance y disponibilidad. La recepción tardía de una captura realizada en su día no cambia su Fecha/Hora original ni sus límites aplicados. Una captura sin evidencia temporal verificable se conserva y no se confirma como registro retroactivo. La reconfirmación no asigna una nueva fecha para eludir el cierre; después del cierre no se corrige su contenido. 

## Recuperación de capturas y revisión temporal

Cada captura local conserva Usuario de origen, dispositivo, secuencia, accion_id, Formulario/Sede, Fecha/Hora operativa, version_base, imagen completa de Respuestas, retiros explícitos, referencia temporal y situación de procesamiento. Reiniciar, perder conexión, vencer la sesión o cerrar la aplicación no elimina el contenido. El almacenamiento y su recuperación están separados por Usuario. 

Al iniciar, el sistema identifica al Usuario y recupera exclusivamente sus capturas. Comprueba su integridad y distingue las acciones con instante confiable de las que requieren revisión temporal. Las primeras conservan identificador, contenido e instante original; no adquieren prioridad por reconectar o reiniciar. Antes de enviarlas exige autenticación vigente y revalida los permisos, el alcance y la disponibilidad del Formulario. 

Para una captura en Requiere revisión temporal, el Usuario autenticado selecciona Revisar captura con conexión. El servidor valida autorización y recupera la Inspección actual, su versión y las reglas aplicables. La interfaz presenta valores locales y valores actuales del servidor por Pregunta e identifica diferencias. La consulta no aplica ni combina valores automáticamente.

<!-- pdf p.103 -->
El Usuario puede confirmar los valores revisados únicamente si la captura pertenece al día operativo actual de RN-041, conservarla sin aplicar o descartarla con confirmación y motivo. La confirmación exige imagen completa con todas las obligatorias, al menos una Respuesta válida, tipo y precisión permitidos, Valor cumplido y opciones propias; Especificación incumplida advierte. La corrección conserva límites originales por RN-042. Sin permiso o con Formulario inactivo no se habilita confirmar. En día cerrado solo se conservan o consultan los datos y se muestra MSG-078. 

Dentro del día operativo actual, confirmar valores revisados genera otro accion_id vinculado por accion_origen_id, toma el instante actual del servidor y la version_base mostrada. Conserva Fecha/Hora de la medición, límites originales e identidad de la acción anterior. No se usa esta confirmación para editar una Inspección ya sincronizada desde modo offline ni para reabrir un día cerrado. 

Antes de aplicar una confirmación revisada, el servidor compara de forma atómica la versión actual con version_base. Si coinciden, valida y aplica la imagen completa. Si cambió desde la revisión, rechaza con «La Inspección cambió durante la revisión. Revisa los valores actuales antes de confirmar», conserva los valores locales y presenta la nueva comparación. Esta confirmación no utiliza su fecha reciente para sobrescribir una versión que el Usuario no vio. 

Si la Inspección no existía al revisar, la creación comprueba la clave única Formulario/Sede + Fecha/Hora. Si otra operación la crea antes de confirmar, no la sustituye: recupera sus valores y exige revisar nuevamente. La confirmación autorizada incrementa version_registro y conserva fecha_ultima_modificacion, version_aplicada y auditoría del cambio. 

La pérdida de conexión durante la revisión conserva tanto el contenido original como las correcciones locales. Al reconectar se renuevan autenticación y autorización y se obtiene de nuevo la versión actual antes de confirmar. Reintentar una acción enviada utiliza el mismo accion_id y contenido; una corrección posterior a un rechazo genera otra acción relacionada. Una acción procesada nunca cambia de contenido durante un reintento. 

El descarte local exige confirmación y motivo, registra Usuario, captura e instante disponible y no altera Resultados del servidor. Sin conexión conserva la evidencia para remitirla al recuperar autenticación y conectividad. Otro Usuario no puede revisar, reenviar ni descartar capturas del Usuario de origen. 

## Criterios de aceptación de recuperación offline

Criterios de recuperación offline: CA-BC06-02-007, CA-BC06-02-008, CA-BC06-02-009, CA-BC06-02-010, CA-BC06-02-011, CA-BC06-02-012, CA-BC06-02-013, CA-BC06-02-014, CA-BC06-02-015. 

Criterios de recuperación offline: CA-CD-05-008, CA-CD-05-009, CA-CD-05-010, CA-CD05-011, CA-CD-05-012, CA-CD-05-013, CA-CD-05-014, CA-CD-05-015.
