---
titulo: "6.3 Relaciones entre entidades"
tipo: modelo-datos
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 237-247
---
# 6.3 Relaciones entre entidades

## 6.3. Relaciones entre Entidades

Una FK obligatoria exige exactamente un padre por fila hija; una FK nullable permite cero o un padre. Desde el padre se admiten cero a muchas filas hijas, salvo que la FK hija sea a la vez PK o tenga unicidad individual, caso en que el máximo es uno. Una relación opcional no

<!-- pdf p.238 -->
crea una fila vacía. Las UK compuestas no convierten cada FK participante en única por separado. 

## 6.3.1. Relaciones físicas dentro del Bounded Context

|**Padre y BC**<br>**propietario**|**Hijo y FK**|**Padres**<br>**por**<br>**hijo**|**Hijos**<br>**por**<br>**padre**|**Responsabilidad**|
|---|---|---|---|---|
|cat_estados.id<br>BC01|ms_negocios.cat_estado<br>s_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_negocios_cat<br>_estados|
|cat_estados.id<br>BC01|ms_sedes.cat_estados_i<br>d<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_sedes_cat_es<br>tados|
|ms_negocios.id<br>BC01|config_negocios_sedes.<br>ms_negocios_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_negocios_s<br>edes_ms_negocios|
|ms_sedes.id<br>BC01|config_negocios_sedes.<br>ms_sedes_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_negocios_s<br>edes_ms_sedes|
|cat_estados.id<br>BC01|config_negocios_sedes.<br>cat_estados_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_negocios_s<br>edes_cat_estados|
|ms_negocios.id<br>BC01|ms_categorias_proceso.<br>ms_negocios_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_categorias_pr<br>oceso_ms_negocios|
|cat_estados.id<br>BC01|ms_categorias_proceso.<br>cat_estados_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_categorias_pr<br>oceso_cat_estados|
|ms_categorias_proces<br>o.id<br>BC01|ms_procesos.ms_categ<br>orias_proceso_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_procesos_ms<br>_categorias_proceso|
|cat_estados.id<br>BC01|ms_procesos.cat_estad<br>os_id<br>BC01|1|0..N|<br>El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_procesos_cat<br>_estados|

<!-- pdf p.239 -->
|**Padre y BC**<br>**propietario**|**Hijo y FK**|**Padres**<br>**por**<br>**hijo**|**Hijos**<br>**por**<br>**padre**|**Responsabilidad**|
|---|---|---|---|---|
|ms_procesos.id<br>BC01|ms_equipos.ms_proces<br>os_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_equipos_ms_<br>procesos|
|cat_estados.id<br>BC01|ms_equipos.cat_estados<br>_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_equipos_cat_<br>estados|
|ms_formularios.id<br>BC02|config_formularios_sede<br>s.ms_formularios_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_config_formularios<br>_sedes_ms_formulario<br>s|
|ms_formularios.id<br>BC02|ms_preguntas.ms_formu<br>larios_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_ms_preguntas_ms<br>_formularios|
|ms_preguntas.id<br>BC02|config_preguntas_numer<br>icas.ms_preguntas_id<br>BC02|1|0..1|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_config_preguntas_<br>numericas_ms_pregu<br>ntas|
|ms_preguntas.id<br>BC02|config_preguntas_sedes<br>.ms_preguntas_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_config_preguntas_<br>sedes_ms_preguntas|
|config_formularios_sed<br>es.id<br>BC02|config_preguntas_sedes<br>.config_formularios_sed<br>es_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_config_preguntas_<br>sedes_config_formular<br>ios_sedes|
|ms_preguntas.id<br>BC02|config_preguntas_opcio<br>nes.ms_preguntas_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_config_preguntas_<br>opciones_ms_pregunt<br>as|
|h_inspecciones.id<br>BC03|h_respuestas.h_inspecci<br>ones_id<br>BC03|1|0..N|El hijo conserva la<br>referencia; BC03<br>administra el dato padre.<br>FK_h_respuestas_h_i<br>nspecciones|

<!-- pdf p.240 -->
|**Padre y BC**<br>**propietario**|**Hijo y FK**|**Padres**<br>**por**<br>**hijo**|**Hijos**<br>**por**<br>**padre**|**Responsabilidad**|
|---|---|---|---|---|
|cat_acciones_auditoria.<br>id<br>BC05|h_operaciones_auditoria<br>.cat_acciones_auditoria_<br>id<br>BC05|1|0..N|El hijo conserva la<br>referencia; BC05<br>administra el dato padre.<br>FK_h_operaciones_au<br>ditoria_cat_acciones_<br>auditoria|
|h_operaciones_auditori<br>a.id<br>BC05|h_eventos_auditoria.h_o<br>peraciones_auditoria_id<br>BC05|1|0..N|El hijo conserva la<br>referencia; BC05<br>administra el dato padre.<br>FK_h_eventos_auditor<br>ia_h_operaciones_aud<br>itoria|
|cat_tipos_objeto_audit<br>oria.id<br>BC05|h_eventos_auditoria.cat<br>_tipos_objeto_auditoria_<br>id<br>BC05|1|0..N|El hijo conserva la<br>referencia; BC05<br>administra el dato padre.<br>FK_h_eventos_auditor<br>ia_cat_tipos_objeto_a<br>uditoria|
|cat_estados.id<br>BC01|cat_unidades_medida.c<br>at_estados_id<br>BC01|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_cat_unidades_me<br>dida_cat_estados|

Relaciones de este grupo: 22. 

## 6.3.2. Relaciones físicas entre Bounded Contexts

|**Padre y BC**<br>**propietario**|**Hijo y FK**|**Padres**<br>**por**<br>**hijo**|**Hijos**<br>**por**<br>**padre**|**Responsabilidad**|
|---|---|---|---|---|
|ms_equipos.id<br>BC01|ms_formularios.ms_equi<br>pos_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_formularios_m<br>s_equipos|
|cat_tipos_formulario.id<br>BC01|ms_formularios.cat_tipo<br>s_formulario_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_formularios_c<br>at_tipos_formulario|
|cat_estados.id<br>BC01|ms_formularios.cat_esta<br>dos_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_formularios_c<br>at_estados|

<!-- pdf p.241 -->
|**Padre y BC**<br>**propietario**|**Hijo y FK**|**Padres**<br>**por**<br>**hijo**|**Hijos**<br>**por**<br>**padre**|**Responsabilidad**|
|---|---|---|---|---|
|config_negocios_sedes<br>.id<br>BC01|config_formularios_sede<br>s.config_negocios_sede<br>s_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_formularios<br>_sedes_config_negoci<br>os_sedes|
|cat_estados.id<br>BC01|config_formularios_sede<br>s.cat_estados_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_formularios<br>_sedes_cat_estados|
|cat_tipos_pregunta.id<br>BC01|ms_preguntas.cat_tipos<br>_pregunta_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_preguntas_cat<br>_tipos_pregunta|
|cat_estados.id<br>BC01|ms_preguntas.cat_estad<br>os_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_ms_preguntas_cat<br>_estados|
|cat_unidades_medida.i<br>d<br>BC01|config_preguntas_numer<br>icas.cat_unidades_medi<br>da_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_preguntas_<br>numericas_cat_unidad<br>es_medida|
|cat_unidades_medida.i<br>d<br>BC01|config_preguntas_sedes<br>.cat_unidades_medida_i<br>d<br>BC02|0..1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_preguntas_<br>sedes_cat_unidades_<br>medida|
|cat_estados.id<br>BC01|config_preguntas_opcio<br>nes.cat_estados_id<br>BC02|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_preguntas_<br>opciones_cat_estados|
|config_formularios_sed<br>es.id<br>BC02|h_inspecciones.config_f<br>ormularios_sedes_id<br>BC03|1|0..N|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_h_inspecciones_c<br>onfig_formularios_sed<br>es|
|ms_preguntas.id<br>BC02|h_respuestas.ms_pregu<br>ntas_id<br>BC03|1|0..N|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_h_respuestas_ms<br>_preguntas|

<!-- pdf p.242 -->
|**Padre y BC**<br>**propietario**|**Hijo y FK**|**Padres**<br>**por**<br>**hijo**|**Hijos**<br>**por**<br>**padre**|**Responsabilidad**|
|---|---|---|---|---|
|config_preguntas_opci<br>ones.id<br>BC02|h_respuestas.config_pre<br>guntas_opciones_id<br>BC03|0..1|0..N|El hijo conserva la<br>referencia; BC02<br>administra el dato padre.<br>FK_h_respuestas_con<br>fig_preguntas_opcione<br>s|
|config_negocios_sedes<br>.id<br>BC01|config_usuarios_alcance<br>s.config_negocios_sede<br>s_id<br>BC04|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_usuarios_a<br>lcances_config_negoci<br>os_sedes|
|cat_tipos_formulario.id<br>BC01|config_usuarios_alcance<br>s.cat_tipos_formulario_i<br>d<br>BC04|1|0..N|El hijo conserva la<br>referencia; BC01<br>administra el dato padre.<br>FK_config_usuarios_a<br>lcances_cat_tipos_for<br>mulario|
|h_inspecciones.id<br>BC03|h_acciones_sincronizaci<br>on.h_inspecciones_id<br>BC06|0..1|0..N|El hijo conserva la<br>referencia; BC03<br>administra el dato padre.<br>FK_h_acciones_sincro<br>nizacion_h_inspeccion<br>es|

Relaciones de este grupo: 16. 

## 6.3.3. Referencias lógicas externas y polimórficas

Las columnas siguientes identifican Usuarios de Seguridad NOVA. No se agrega una FK física a ms_usuario ni se replica la administración de identidad en las 24 tablas propias. La obligatoriedad de cada referencia se conserva en 6.2. 

|**Tabla APUNTASA**|**Referencias externas**|**Responsabilidad**|
|---|---|---|
|cat_estados|creado_por, actualizado_por,<br>autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|ms_negocios|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|ms_sedes|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|

<!-- pdf p.243 -->
|**Tabla APUNTASA**|**Referencias externas**|**Responsabilidad**|
|---|---|---|
|config_negocios_sedes|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|ms_categorias_proceso|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|ms_procesos|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|ms_equipos|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|cat_tipos_formulario|creado_por, actualizado_por,<br>autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|cat_tipos_pregunta|creado_por, actualizado_por,<br>autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|cat_unidades_medida|creado_por, actualizado_por,<br>autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|ms_formularios|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|config_formularios_sedes|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|ms_preguntas|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|

<!-- pdf p.244 -->
|**Tabla APUNTASA**|**Referencias externas**|**Responsabilidad**|
|---|---|---|
|config_preguntas_numericas|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|config_preguntas_sedes|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|config_preguntas_opciones|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|h_inspecciones|usuario_registro_id,<br>usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|h_respuestas|usuario_actualizo_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|config_usuarios_alcances|usuario_id, usuario_actualizo_id,<br>creado_por, actualizado_por,<br>autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|cat_acciones_auditoria|creado_por, actualizado_por,<br>autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|cat_tipos_objeto_auditoria|creado_por, actualizado_por,<br>autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|h_operaciones_auditoria|usuario_actor_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|
|h_eventos_auditoria|creado_por, actualizado_por,<br>autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|

<!-- pdf p.245 -->
|**Tabla APUNTASA**|**Referencias externas**|**Responsabilidad**|
|---|---|---|
|h_acciones_sincronizacion|usuario_id, creado_por,<br>actualizado_por, autorizado_por|Referencias lógicas a Seguridad<br>NOVA según su función de<br>creación, autorización,<br>actualización u operación; sin FK<br>física externa.|

h_eventos_auditoria.objeto_id se interpreta junto con cat_tipos_objeto_auditoria_id. El tipo de objeto sí se relaciona físicamente con su catálogo; objeto_id conserva una referencia funcional al objeto afectado y no se convierte en una FK universal. campo_modificado, valor_anterior, valor_nuevo y detalle conservan evidencia sin reemplazar el estado operativo actual. 

creado_por, actualizado_por y autorizado_por almacenan IDs del Usuario de Seguridad NOVA como varchar(100), nunca nombres de personas, y se identifican como REF lógicas, sin FK física externa. creado_por y autorizado_por son NOT NULL; actualizado_por admite NULL hasta la primera actualización y representa la misma operación que fecha_actualizacion. usuario_actualizo_id se conserva como referencia preexistente; su equivalencia con actualizado_por y su contrato de identidad deben verificarse antes de una depuración adicional. usuario_registro_id, usuario_actor_id y usuario_id mantienen sus finalidades operativas. Las tres fechas de auditoría utilizan datetime y no sustituyen fechas funcionales o técnicas con propósito propio. cat_estados contiene exactamente diez atributos; los demás catálogos mantienen sus atributos propios y los seis atributos de auditoría estándar. 

## 6.3.4. Coherencia referencial y conservación del histórico

La jerarquía se obtiene mediante ms_equipos.ms_procesos_id → ms_procesos.ms_categorias_proceso_id → ms_categorias_proceso.ms_negocios_id. ms_formularios conserva ms_equipos_id y cat_tipos_formulario_id, sin duplicar como columnas estructurales Negocio, Categoría o Proceso derivables. 

config_formularios_sedes combina Formulario y Negocio/Sede. 

config_preguntas_sedes.ms_preguntas_id debe pertenecer al mismo Formulario de su config_formularios_sedes_id. La FK por sí sola no expresa toda esa coherencia de dominio. 

La aplicación ACTIVA es única funcionalmente por Equipo + Negocio/Sede + Tipo. La UK de config_formularios_sedes impide repetir Formulario + Negocio/Sede, pero no sustituye por sí sola toda la validación de aplicabilidad entre Formularios distintos. 

La UK de h_inspecciones conserva unicidad por config_formularios_sedes_id + fecha_hora_inspeccion. La UK de h_respuestas conserva una Respuesta por h_inspecciones_id + ms_preguntas_id. La Pregunta corresponde al Formulario de la Inspección y la Opción seleccionada pertenece a la misma Pregunta. 

Los valores de una Respuesta se informan conforme a su naturaleza. Título/División no genera Respuesta. Los catálogos y definiciones con referencias históricas no se eliminan físicamente para corregir su estado operativo. 

Cuando ambos rangos están configurados, la Especificación efectiva debe estar contenida en el Rango de Valor general. Los límites son inclusivos: Rango mínimo ≤ Especificación

<!-- pdf p.246 -->
mínima ≤ Valor ≤ Especificación máxima ≤ Rango máximo. Cada par de límites es opcional, se informa completo y cumple mínimo ≤ máximo; los límites ausentes no se presuponen. La configuración particular por Sede reemplaza la Especificación general, mantiene la contención y no modifica el Rango de Valor general. Ambos rangos configurados bloquean el Guardado cuando se incumplen; se conserva la escala física decimal(18,6). 

Las vigencias de alcance no se superponen para Usuario + Negocio/Sede + Tipo. Los índices de búsqueda declarados no equivalen a una restricción física de exclusión temporal; la validación conserva el histórico de asignaciones. 

La última modificación realizada sobre la misma Inspección prevalece al sincronizar, conservando su Fecha/Hora operativa y la trazabilidad del Usuario y de actualización. fecha_recepcion_servidor no representa la prioridad de modificación. accion_id conserva idempotencia y resultado mantiene APLICADA, RECHAZADA o DUPLICADA. 

Los estados locales de conectividad y sincronización no agregan filas ni valores a cat_estados ni nuevos resultados físicos. La información guardada localmente se distingue de la confirmada en el servidor. 

No se declaran acciones ON DELETE u ON UPDATE, propiedades IDENTITY, valores predeterminados ni nombres de CHECK adicionales en estas estructuras. Las validaciones funcionales no se convierten en mecanismos físicos por inferencia.

<!-- pdf p.247 -->
