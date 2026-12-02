---
titulo: "5.0.1 Roles, capacidades y matriz de acciones"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 96-99
---
# 5.0.1 Roles, capacidades y matriz de acciones

## 5.0.1. Roles capacidades y matriz de acciones

Administrador, Editor y Visualizador son los roles funcionales iniciales de APUNTASA. Seguridad NOVA administra la identidad, autenticación, perfiles, roles y permisos y determina a qué interfaces, subvistas y acciones puede acceder el Usuario. APUNTASA evalúa en servidor los permisos efectivos y aplica su alcance de datos. Los códigos de la

<!-- pdf p.97 -->
matriz identifican capacidades funcionales que deben asociarse a los permisos registrados en Seguridad NOVA; no sustituyen su mecanismo de perfiles y roles. 

El Administrador de APUNTASA tiene el máximo nivel de acceso funcional del módulo: todas las interfaces, subvistas, acciones y datos habilitados, para todas las empresas del alcance del módulo, Negocios, Sedes y Tipos de Formulario. Su acceso integral proviene de la asignación efectiva de ese rol en Seguridad NOVA y no requiere filas individuales de alcance en APUNTASA. Incluye los nuevos registros que se habiliten posteriormente. Las validaciones de integridad, estado, obligatoriedad y concurrencia siguen siendo exigibles; el acceso integral no permite omitirlas. 

Para los Usuarios sin el rol Administrador de APUNTASA, el alcance se configura en Configurar Accesos por Usuario + Negocio + Sede + Tipo de Formulario, con su vigencia. El Administrador configura estas combinaciones para los demás Usuarios. Una unidad de negocio corresponde a Negocio y una planta corresponde a Sede. Categoría, Proceso y Equipo se derivan de la estructura y no son asignaciones independientes. La identidad del destinatario debe existir en Seguridad NOVA. Esta función no crea cuentas ni asigna perfiles, roles o permisos. 

Las operaciones de consulta no habilitan Guardar. El Visualizador consulta Resultados, Resumen, Reportes y Gráficos dentro de su alcance y puede descargar los Reportes autorizados; no registra, edita, sincroniza capturas ni administra definiciones. Actualizar registros en Reportes reconsulta la información y está habilitado únicamente para Administrador y Editor. 

|**Vista**|**Acción**|**Capacidad**|**Admin.**|**Editor**|**Visual.**|
|---|---|---|---|---|---|
|Gráficos de<br>Control|Ingresar y consultar filtros/gráficos|GRAFICOS_CONSULTAR|Sí|Sí|Sí|
|Gráficos de<br>Control|Generar gráficos y consultar detalle|GRAFICOS_CONSULTAR|Sí|Sí|Sí|
|Ingreso de<br>Resultados|Ingresar y consultar valores|RESULTADOS_CONSULTA<br>R|Sí|Sí|Sí|
|Ingreso de<br>Resultados|Registrar y guardar resultados|RESULTADOS_REGISTRAR|Sí|Sí|No|
|Ingreso de<br>Resultados|Preparar Nueva Inspección y<br>confirmarla con Guardar|RESULTADOS_REGISTRAR|Sí|Sí|No|
|Resumen del<br>Día|Consultar todas las horas registradas|RESULTADOS_CONSULTA<br>R|Sí|Sí|Sí|
|Resumen del<br>Día|Editar valores de una hora registrada|RESULTADOS_REGISTRAR|Sí|Sí|No|
|Descarga de<br>Reportes|Ingresar, buscar y consultar|REPORTES_CONSULTAR|Sí|Sí|Sí|
|Descarga de<br>Reportes|Actualizar registros consultados|REPORTES_ACTUALIZAR|Sí|Sí|No|
|Descarga de<br>Reportes|Descargar Excel|REPORTES_EXPORTAR|Sí|Sí|Sí|
|Gestión de<br>Formularios|Ingresar, consultar y ver definición|FORMULARIOS_CONSULTA<br>R|Sí|No|No|

<!-- pdf p.98 -->
|**Vista**|**Acción**|**Capacidad**|**Admin.**|**Editor**|**Visual.**|
|---|---|---|---|---|---|
|Gestión de<br>Formularios|Crear y editar definición|FORMULARIOS_ADMINIST<br>RAR|Sí|No|No|
|Gestión de<br>Formularios|Duplicar una Pregunta en una<br>definición|FORMULARIOS_ADMINIST<br>RAR|Sí|No|No|
|Gestión de<br>Formularios|Inactivar o reactivar|FORMULARIOS_ADMINIST<br>RAR|Sí|No|No|
|Gestión de<br>Formularios|Exportar inventario de Formularios|FORMULARIOS_EXPORTA<br>R|Sí|No|No|
|Gestión de<br>Servicios|Ingresar y consultar estructura y<br>catálogo|SERVICIOS_CONSULTAR|Sí|No|No|
|Gestión de<br>Servicios|Crear/editar nombres e<br>inactivar/reactivar maestros<br>administrables|SERVICIOS_ADMINISTRAR|Sí|No|No|
|Auditoría de<br>Cambios|Consultar cambios de estructura<br>operativa|AUDITORIA_CONSULTAR|Sí|No|No|
|Configurar<br>Accesos|Ingresar y consultar asignaciones|ALCANCES_CONSULTAR|Sí|No|No|
|Configurar<br>Accesos|Asignar, cerrar y corregir vigencias|ALCANCES_ADMINISTRAR|Sí|No|No|
|Captura offline|Registrar y modificar captura local<br>propia|RESULTADOS_REGISTRAR|Sí|Sí|No|
|Sincronización|Consultar y reenviar acciones propias|RESULTADOS_REGISTRAR|Sí|Sí|No|
|Acción<br>rechazada|Corregir y reenviar o descartar captura<br>propia con confirmación|RESULTADOS_REGISTRAR|Sí|Sí|No|
|Detalle de<br>Resultados|Consultar historial de modificaciones|AUDITORIA_CONSULTAR|Sí|No|No|

Los códigos de la columna Capacidad no son roles ni alcances de datos. Una asignación de datos no habilita una interfaz o acción sin permiso efectivo en Seguridad NOVA. El Administrador accede integralmente por su rol; para los demás Usuarios el servidor exige una combinación de datos vigente. Los controles de autorización y disponibilidad se repiten al consultar, guardar, exportar y sincronizar. 

## Precarga e independencia de la administración

La implementación inicial registra APUNTASA en Seguridad NOVA, registra sus interfaces, subvistas y acciones como permisos, crea los roles Administrador, Editor y Visualizador y asocia los permisos según esta matriz. Se asigna inicialmente a un Usuario un perfil que incluya el rol Administrador de APUNTASA. La precarga no impide crear posteriormente perfiles, roles o configuraciones de permisos en Seguridad NOVA. 

El rol Administrador de APUNTASA es independiente de los roles administrativos de Seguridad NOVA. No habilita administración de identidades ni acceso a otros módulos. Un Usuario puede recibir ambos niveles mediante asignaciones separadas. La creación de Usuarios y la asignación de perfiles o roles se realizan por los mecanismos autorizados de Seguridad NOVA, sin replicar su administración dentro de Configurar Accesos. 

El rol Administrador de APUNTASA se reconoce mediante su identificador estable registrado en Seguridad NOVA; no por el nombre visible ni por una marca enviada por el navegador. Seguridad NOVA resuelve los permisos efectivos de perfiles y roles y

<!-- pdf p.99 -->
APUNTASA consume ese resultado. Los roles adicionales no obtienen alcance global automáticamente. Si un Usuario pierde el rol Administrador y conserva otros permisos, solo puede operar sobre sus combinaciones individuales vigentes; sin ellas no recibe datos operativos. 

## Aplicación uniforme del alcance operativo

Un Usuario puede tener varias asignaciones. Cada una autoriza exclusivamente su combinación completa de Negocio + Sede + Tipo de Formulario durante su vigencia. Omega + Callao + CTP y otro Negocio + otra Sede + CTQ no autorizan cruces entre esas combinaciones. La ausencia de un valor no equivale a todos y no se admiten comodines implícitos. 

El mismo alcance se aplica a captura, modificación de Resultados, Resumen, Gráficos y Reportes, incluidos filtros, detalles y archivos descargados. Los permisos de Seguridad NOVA determinan qué acciones puede ejecutar el Usuario sobre esos datos. Un alcance de consulta no crea permiso de registro y un rol Editor no concede datos fuera de sus asignaciones. 

Un Usuario con permiso para una vista puede ingresar aunque no tenga alcance operativo vigente. La vista no entrega datos operativos, no habilita Guardar y muestra «No tienes un alcance de datos vigente asignado. Solicita su configuración al Administrador de APUNTASA». Esta regla no se aplica al Administrador, cuyo alcance integral no requiere asignaciones individuales. 

El alcance se evalúa al ejecutar cada consulta o acción. Retirar, vencer o cerrar una combinación impide también consultar sus registros históricos, aunque el Usuario los haya registrado. Los datos permanecen conservados. Las capturas locales no se borran; su sincronización requiere que el Usuario vuelva a tener autorización vigente para esa combinación. Los resultados y archivos nuevos nunca incluyen combinaciones retiradas. 

## Criterios de aceptación de seguridad y alcance

Criterios de seguridad y alcance: CA-BC04-01-005, CA-BC04-01-014, CA-BC04-01-015, CA-BC04-01-016, CA-BC04-01-017, CA-BC04-01-018, CA-BC04-01-019, CA-BC04-01-022.
