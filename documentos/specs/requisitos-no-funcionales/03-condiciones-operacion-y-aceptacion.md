---
titulo: "8.4 Condiciones funcionales de operación y aceptación (offline, exportación, capacidad)"
tipo: rnf
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 314-318
---
# 8.4 Condiciones funcionales de operación y aceptación (offline, exportación, capacidad)

## 8.4. Condiciones funcionales de operación y aceptación

## 8.4.1. Continuidad offline y protección local

La autenticación y la posibilidad de continuar nuevas capturas después del vencimiento se rigen por la Política de Sesiones de Seguridad NOVA. APUNTASA consume y respeta esa política sin establecer una duración propia. El vencimiento conserva toda la información ya capturada, incluso valores escritos todavía no confirmados, y no equivale a una confirmación en servidor. Antes de sincronizar exige autenticación vigente y revalida permisos funcionales, alcance actual y disponibilidad del contexto. La desconexión no amplía la información descargada. 

El almacenamiento local está cifrado y separado por identidad de Usuario. Cerrar sesión bloquea el acceso al contenido de ese Usuario y conserva cifradas las capturas sin

<!-- pdf p.315 -->
procesar; otro Usuario no puede consultarlas ni reenviarlas. Se elimina información sincronizada del dispositivo únicamente mediante cierre de sesión confirmado y después de verificar que no quedan capturas locales sin disposición. No se purgan automáticamente capturas por sincronizar o rechazadas. 

Si el almacenamiento local no puede conservar una nueva acción, muestra «No se pudo guardar en este dispositivo», conserva la entrada en pantalla y no la presenta como guardada. No elimina capturas anteriores para aceptar la nueva. Al recuperar conexión, la sincronización automática requiere primero autenticación vigente y revalidación de permisos y alcance. 

El contexto autorizado disponible sin conexión (Negocios, Sedes, Tipos de Formulario y alcance vigente) se refresca al recuperar conexión y, como máximo, cada 24 horas con conexión. Cada Usuario puede tener hasta 500 acciones offline pendientes de sincronizar. Al alcanzar ese límite, APUNTASA no admite nuevas capturas locales, conserva las existentes y muestra un aviso de límite alcanzado; sincronizar o descartar acciones con motivo libera capacidad. 

## 8.4.2. Procesamiento paginación y exportación

La aceptación de consultas y exportaciones comprueba el conjunto autorizado, la paginación y la integridad de los valores. La consulta de una página no carga en la interfaz todas las filas del período. El conjunto exportado corresponde a todos los registros que cumplen el filtro y no se limita a las filas visibles. 

Durante el procesamiento se identifica la operación en curso y se evita duplicar solicitudes de Guardado. El éxito solo se muestra después de una confirmación válida. Un error se distingue de una consulta sin coincidencias; no se sustituye un fallo por un conjunto vacío. Una interrupción conserva el contexto para recuperar el resultado o reintentar con la misma identidad de acción. 

Las consultas usan páginas de 10, 25, 50 o 100 filas, con 25 por defecto. El archivo es XLSX y contiene todas las coincidencias autorizadas, no solo la página. Cada hoja contiene como máximo 1048575 filas de datos más cabecera; se crean hojas sucesivas cuando se supera esa capacidad. Una exportación extensa se prepara como tarea con progreso y entrega final, sin truncar filas ni modificar la precisión. Cambiar filtros invalida la descarga anterior hasta ejecutar una nueva búsqueda. El rango de fechas de una consulta no supera 12 meses; si se solicita un rango mayor, se pide dividir la consulta en periodos de hasta 12 meses. Límites de rango, paginación y exportación definidos en esta versión. 

Reportes contiene Fecha, Hora, Negocio, Sede, Categoría, Proceso, Equipo, Tipo de Formulario, Pregunta, Valor y Unidad. Unidad es la unidad efectiva de la captura numérica y queda vacía para texto o selección. La exportación conserva la precisión registrada y el mismo orden de columnas. El contexto del archivo incluye filtros aplicados y fecha de generación. 

## 8.4.3. Disponibilidad conservación y recuperación

Una indisponibilidad del servidor no se comunica como Guardado confirmado. La interfaz identifica la pérdida de conexión, conserva la captura local y permite su recuperación bajo la Política de Sesiones de Seguridad NOVA. El restablecimiento de conectividad reanuda el procesamiento autorizado sin duplicar operaciones ya confirmadas.

<!-- pdf p.316 -->
Los Resultados y la auditoría funcional se conservan durante la vida operativa del módulo y no tienen purga automática. La recuperación de datos debe mantener integridad entre Inspecciones, Respuestas, acciones de sincronización y auditoría. Después de una recuperación, el reenvío de una acción confirmada conserva la idempotencia y no crea otra Inspección ni vuelve a aplicar el cambio. 

Los logs técnicos tienen acceso restringido al personal de operación autorizado y no contienen contraseñas ni tokens reutilizables. La evidencia de un rechazo incluye actor, instante, causa y contexto; si corresponde a sincronización, incluye accion_id y permite localizar su contenido sin sustituir datos operativos. La descarga autorizada registra actor, fecha, filtros y cantidad entregada en trazabilidad de acceso, sin crear una modificación funcional ficticia. 

## 8.4.4. Comprobación integral de aceptación

Las pruebas deben verificar límites inclusivos, campos obligatorios, Código Variable opcional con unicidad global entre Preguntas, separación por Sede y minuto, estado inactivo, permisos por acción y no solapamiento de alcances. Dos solicitudes concurrentes no pueden confirmar Formularios activos superpuestos, Inspecciones duplicadas o alcances incompatibles. La operación que pierde la carrera recibe una validación y conserva datos para corregir. 

La exportación se reconcilia por cantidad y valor contra el conjunto filtrado autorizado. Los gráficos usan el mismo conjunto numérico: con cero observaciones muestran sin datos; con una muestran valor y promedio, sin desviación ni segmentos; con media cero no muestran un CV numérico. Cambiar período recalcula todos los límites y no mezcla unidades ni contextos. 

Offline se comprueba con pérdida y recuperación de red, reintento de la misma acción, acciones fuera de orden, empate entre dispositivos, reloj civil alterado, vencimiento de contexto, cierre de sesión y rechazo por Formulario inactivo o alcance revocado. Ninguna prueba admite pérdida silenciosa de captura, éxito sin confirmación ni acceso de otro Usuario a datos locales. 

## 8.4.5. Capacidad concurrente y aceptación del servicio

APUNTASA deberá soportar la operación simultánea de 200 operarios. Esta capacidad comprende las operaciones habilitadas para sus roles y alcances de datos. Bajo esta concurrencia, el sistema mantendrá las reglas de autorización, integridad, idempotencia, trazabilidad, validación de valores y presentación de mensajes definidas para el módulo, sin pérdida de capturas ni duplicación de operaciones confirmadas. 

Los SLA, RPO y RTO de NOVA APUNTASA no se fijan en este documento; se acordarán con TI y el área responsable de NOVA y se incorporarán en una versión posterior. 

Durante el procesamiento de consultas, Guardados, sincronizaciones y exportaciones, el sistema mostrará que la operación está en curso y evitará ejecuciones duplicadas de la misma solicitud. Solo comunicará éxito cuando exista confirmación del resultado. Ante una falla, informará lo ocurrido y conservará la información capturada para permitir su recuperación o reintento. Las operaciones simultáneas mantendrán las reglas de autorización, integridad y resolución de conflictos definidas para el módulo.

<!-- pdf p.317 -->
Verificación de capacidad: ejecutar una prueba con 200 operarios activos simultáneamente, distribuidos entre las Sedes, Formularios y operaciones de captura, Guardado, consulta, sincronización y exportación autorizadas. La prueba comprobará la conservación de capturas, la integridad de los Resultados, el respeto del alcance de cada Usuario y la resolución de solicitudes concurrentes conforme a las reglas del módulo. La evidencia registrará el ambiente, los datos de prueba, la distribución de operaciones, la concurrencia alcanzada, los tiempos observados, los errores y el resultado de cada comprobación. 

La aceptación de capacidad requiere acreditar la operación concurrente de 200 operarios y el cumplimiento de los resultados funcionales establecidos. Las exportaciones respetarán los tamaños de página, el contenido y la partición de XLSX definidos; las consultas, los Gráficos y las sincronizaciones conservarán los filtros, cálculos, permisos y reglas de integridad aplicables. El indicador de procesamiento y el tratamiento de fallas se mantendrán durante la ejecución de las operaciones.

<!-- pdf p.318 -->
