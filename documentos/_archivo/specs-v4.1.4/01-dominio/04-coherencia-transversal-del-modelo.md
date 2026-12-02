---
titulo: "3.7 Coherencia transversal del modelo"
tipo: dominio
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 55-58
---
# 3.7 Coherencia transversal del modelo

## 3.7. Coherencia transversal del modelo

Las entidades de APUNTASA deben conservar coherencia entre Bounded Contexts sin duplicar información derivable ni transferir responsabilidades. Las siguientes reglas sintetizan los límites estructurales que deben mantenerse durante diseño, desarrollo y pruebas. 

|**Regla transversal**|**Interpretación**|
|---|---|
|Formulario deriva contexto<br>superior|Negocio, Categoría y Proceso se obtienen desde Equipo;<br>no se duplican en ms_formularios.|
|Formulario/Sede mantiene<br>coherencia de Negocio|El Negocio de config_negocios_sedes debe coincidir con el<br>Negocio derivado del Equipo del Formulario.|
|Pregunta/Sede pertenece al<br>mismo Formulario|config_preguntas_sedes no puede relacionar una Pregunta<br>con un Formulario/Sede perteneciente a otro Formulario.|
|Respuesta pertenece al<br>Formulario de la Inspección|La Pregunta respondida debe formar parte del Formulario<br>usado por la Inspección.|
|Opción pertenece a la<br>Pregunta|config_preguntas_opciones_id debe corresponder a una<br>opción configurada para la misma Pregunta.|
|Una columna de valor por<br>naturaleza|Numérico, Texto u Opción múltiple utilizan únicamente el<br>valor compatible con su Tipo; Título/División no genera<br>Respuesta.|
|Resolución unívoca de<br>Formulario|Equipo + Negocio/Sede + Tipo de Formulario debe resolver<br>como máximo un Formulario ACTIVO aplicable.|
|Unicidad de Inspección|Formulario/Sede + Fecha/Hora identifica una única<br>Inspección.|
|Unicidad de Respuesta|Inspección + Pregunta identifica como máximo una<br>Respuesta.|

<!-- pdf p.56 -->
|Alcance sin solapamiento|No existen periodos solapados para Usuario +<br>Negocio/Sede + Tipo de Formulario.|
|---|---|
|Seguridad externa|Usuario, Rol, Perfil y Permiso permanecen en Seguridad<br>NOVA; APUNTASA conserva referencias lógicas cuando<br>corresponde.|
|Auditoría no sustituye estado|<sup>El estado vigente pertenece a la entidad responsable;</sup><br>Auditoría conserva evidencia histórica.|
|Offline no sustituye Registro<br>Resultados|BC06 controla procesamiento e idempotencia; BC03 sigue<br>siendo dueño de Inspecciones y Respuestas.|

## 3.7.1. Referencias externas de Seguridad NOVA

Las referencias de Usuario utilizadas en APUNTASA son referencias lógicas hacia Seguridad NOVA. No deben convertirse en tablas maestras propias del módulo ni en FK físicas entre dominios cuando la integración sea externa. 

creado_por, actualizado_por y autorizado_por almacenan IDs del Usuario de Seguridad NOVA como varchar(100), nunca nombres de personas, y se identifican como REF lógicas, sin FK física externa. creado_por y autorizado_por son NOT NULL; actualizado_por admite NULL hasta la primera actualización y representa la misma operación que fecha_actualizacion. usuario_actualizo_id se conserva como referencia preexistente; su equivalencia con actualizado_por y su contrato de identidad deben verificarse antes de una depuración adicional. usuario_registro_id, usuario_actor_id y usuario_id mantienen sus finalidades operativas. Las tres fechas de auditoría utilizan datetime y no sustituyen fechas funcionales o técnicas con propósito propio. 

usuario_registro_id identifica al Usuario que registró una Inspección. 

usuario_id en config_usuarios_alcances identifica al Usuario cuyo alcance de datos se configura. 

usuario_actor_id identifica al actor de una Operación de Auditoría. 

usuario_id en h_acciones_sincronizacion identifica al Usuario asociado a la acción offline. 

## 3.7.2. Elementos que no constituyen entidades propias del dominio

Reportes: son proyecciones derivadas de Inspecciones y Respuestas. 

Gráficos de Control: son representaciones derivadas de Resultados. 

Resumen de Datos del Día: es una vista derivada por Hora/Pregunta. 

Gestión de Servicios: es una capacidad administrativa principalmente sobre BC01, no un Bounded Context independiente. 

Roles, Perfiles, Permisos y Usuarios: pertenecen a Seguridad NOVA. 

Subproceso: no se incorpora como entidad independiente cuando corresponde funcionalmente a Equipo. 

Snapshots o versionado de Formularios: no forman parte del alcance vigente. 

Tablas propias para Reportes o Gráficos: no forman parte del MER aprobado.

<!-- pdf p.57 -->


<!-- pdf p.58 -->
