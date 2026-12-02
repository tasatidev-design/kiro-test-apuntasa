---
titulo: "CU-BC02-01 — Gestionar formularios"
tipo: caso-de-uso
bc: APU-BC02
cu: CU-BC02-01
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 143-159
---
# CU-BC02-01 — Gestionar formularios

**5.2.1. CU-BC02-01 — Gestionar Formularios** 

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC02-01|
|2. Nombre|Gestionar Formularios|
|3. BC responsable|APU-BC02 — Gestión Formularios|
|4. Objetivo|Administrar la definición del control y sus aplicaciones por Sede, con<br>Preguntas y parámetros coherentes, preservando la identidad y evitando<br>captura ambigua.|
|5. Actor principal|Administrador de APUNTASA con permiso efectivo para la acción y<br>acceso integral al módulo.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC05 — Auditoría Funcional|
|7. Vista o proceso|Gestión de Formularios / listado y filtros / Nuevo Formulario / Ver / Editar /<br>Configurar sedes / Exportar Formularios.|

<!-- pdf p.144 -->
|**Elemento**|**Definición**|
|---|---|
|8. Disparador|El Administrador abre Gestión de Formularios y selecciona consultar el<br>inventario, crear o editar una definición, cambiar su estado o exportar el<br>inventario, según el permiso de cada acción.|
|9. Precondiciones|Administrador autenticado con FORMULARIOS_CONSULTAR para<br>consultar, FORMULARIOS_ADMINISTRAR para guardar<br>definiciones o estados y FORMULARIOS_EXPORTAR para<br>exportar inventario. El acceso es integral; estado, uso, pertenencia y<br>unicidad se comprueban para cada acción por RN-028, RN-038 y<br>RN-045 a RN-051.|
|10. Autorizaciones y<br>alcance|Capacidades por acción: FORMULARIOS_CONSULTAR,<br>FORMULARIOS_ADMINISTRAR, FORMULARIOS_EXPORTAR. Se<br>aplican los roles de 5.0.1. En operaciones sobre Formularios y<br>Resultados, el Administrador tiene acceso integral y los demás<br>Usuarios requieren una combinación vigente de Negocio + Sede +<br>Tipo. Las referencias de auditoría y de Usuario no conceden<br>acceso.|
|11. Entradas y datos<br>requeridos|Filtros de Nombre, Negocio, Sede, Categoría, Proceso, Equipo, Tipo,<br>Estado y Actualizado por. Nombre, Equipo, Tipo y Sedes de aplicación del<br>Formulario. Texto, Tipo, orden y obligatoriedad de Preguntas; códigos<br>opcionales sin exposición visual. Unidad y Valor generales por Pregunta.<br>Especificación general o particular y ocultamiento por Sede, sin Unidad<br>particular.|

**_12. Flujo principal — FP-01_** 

1. El Administrador abre Gestión de Formularios. El sistema valida la autorización y carga el inventario consultable. 

2. El Usuario informa los filtros de nombre, contexto, Tipo, estado o Actualizado por que correspondan. El sistema presenta el resultado filtrado y su paginación. 

3. El Usuario selecciona Nuevo Formulario. El sistema abre la definición y presenta la selección de Equipo, Tipo y Nombre del Formulario. 

4. El Usuario selecciona la cadena Negocio, Categoría, Proceso y Equipo. El sistema deriva la pertenencia del Formulario desde el Equipo y restringe cada selector a relaciones existentes. 

5. El Usuario informa el Nombre y selecciona un Tipo vigente. El sistema conserva separados el Tipo y la identidad del Formulario. 

6. El Usuario agrega explícitamente las Sedes de aplicación. El sistema verifica su relación con el Negocio y habilita su configuración particular. 

7. El Usuario incorpora y ordena las Preguntas. El sistema permite Numérica, Texto, Opción múltiple y Título/División. 

8. El Usuario informa el texto y la obligatoriedad aplicable. Para Título/División el sistema no solicita una Respuesta ni lo trata como campo obligatorio de captura. 

9. El sistema asigna un ID interno a cada Pregunta; codigo_variable puede permanecer NULL y no se muestra en la interfaz. Su asociación posterior se ejecuta mediante SQL autorizado, con unicidad global de los valores informados.

<!-- pdf p.145 -->
10. Para cada Pregunta numérica, el Administrador configura Unidad general, mínimo y máximo obligatorios de Valor y el par opcional de Especificación. Comprueba pares completos, mínimo ≤ máximo y Especificación contenida en Valor, con igualdad admitida. 

El registro funcional del Formulario no exige un Código de Formulario. Las referencias externas no sustituyen los identificadores internos ni determinan las asociaciones con Equipo, Tipo, Sedes o Preguntas. 

11. El sistema aplica el máximo de dos decimales a la captura numérica. La presentación de gráficas y la precisión de exportación se mantienen separadas. 

12. Para cada Sede agregada, el Administrador configura visibilidad y, para Preguntas numéricas, la Especificación particular opcional. Unidad y Valor permanecen generales para todas las Sedes. 

13. Para Opción múltiple, el Usuario informa las opciones de esa Pregunta. El sistema mantiene su pertenencia y orden sin reutilizar opciones de otra Pregunta. 

14. El Usuario revisa la definición y solicita guardarla. El sistema comprueba la autorización, los datos obligatorios, la pertenencia de las configuraciones y los rangos. 

15. El sistema verifica que la aplicación ACTIVA no se superponga con otro Formulario para el mismo Equipo, Negocio/Sede y Tipo. Sedes disjuntas pueden utilizar Formularios distintos del mismo Tipo. 

El sistema comprueba además que no coexistan Formularios ACTIVOS con el mismo Nombre para un mismo Equipo y Tipo de Formulario, aunque se apliquen en Sedes diferentes. La duplicidad nominal se rechaza con «Ya existe un elemento con ese nombre en el contexto seleccionado.» y conserva la edición. Esta validación es distinta de la superposición para Equipo + Negocio/Sede + Tipo. Formularios con nombres distintos pueden aplicarse en Sedes disjuntas conforme a las reglas de disponibilidad. 

16. BC02 confirma Formulario, Preguntas y configuraciones válidas; BC05 registra los cambios funcionales relevantes. 

17. El sistema informa el guardado correcto y actualiza el inventario. El Usuario puede consultar el Formulario guardado. 

## 13. Subflujos

SF-01. Gestionar cabecera y aplicación por Sede. 

Se ejecutan los pasos 3 a 6 de FP-01; las Sedes se agregan explícitamente y su particularidad sigue FA-02. 

SF-02. Configurar Preguntas, Unidad y rangos. 

Se ejecutan los pasos 7 a 11 de FP-01 para naturaleza, enunciado, obligatoriedad, Unidad, precisión y pares de límites; el ID interno es automático y la referencia externa es opcional y no visible. 

SF-03. Configurar opciones, orden y visibilidad por Sede. 

Se ejecutan los pasos 12 y 13 de FP-01; retirar una particularidad sigue FA-03.

<!-- pdf p.146 -->
SF-04. Consultar, editar, cambiar estado y exportar el inventario. 

Consultar o editar sigue FA-01; cambiar estado sigue FA-04; exportar sigue FA-05. 

## 14. Flujos alternos

## FA-01 Consultar o modificar un Formulario

Origen: paso 3. Condición: El Usuario selecciona Ver o Editar un Formulario del inventario. 

FA-01.1. El sistema recupera la definición y sus Sedes, Preguntas, opciones y parámetros. 

FA-01.2. Ver presenta información sin permitir modificaciones. Editar habilita las acciones autorizadas conservando identidades. 

FA-01.3. Si el Formulario tiene Inspecciones, permite únicamente correcciones cosméticas, orden y disponibilidad; bloquea cambios de significado, conjunto de Preguntas/opciones, obligatoriedad, unidad y límites. Los datos históricos conservan su configuración. 

Resultado y retorno: Ver finaliza en consulta; Editar retorna al paso 14. 

## FA-02 Configurar solo algunas Sedes

Origen: paso 6. Condición: El Formulario se aplica exclusivamente en Sedes agregadas por el Usuario. 

FA-02.1. El sistema habilita configuración particular solo para las Sedes seleccionadas. 

FA-02.2. Sin particularidad para una Pregunta se utiliza su configuración general. 

FA-02.3. El ocultamiento conserva configuración y excluye la Pregunta de obligatoriedad durante captura en esa Sede. 

Resultado y retorno: Retorna al paso 7. 

## FA-03 Quitar configuración particular

Origen: paso 12. Condición: El Usuario retira una particularidad existente de una Sede. 

FA-03.1. El sistema muestra «¿Confirmas quitar esta configuración particular de la Sede {sede}? Al guardar el Formulario se utilizará la configuración general.», con las acciones Confirmar y Cancelar. {sede} corresponde al nombre de la Sede cuya particularidad se retira. 

FA-03.2. Cancelar cierra el diálogo y conserva la configuración particular. 

FA-03.3. Confirmar prepara el retiro de la particularidad en la edición; el cambio se aplica únicamente al guardar válidamente el Formulario. Descartar la edición conserva la configuración previamente guardada. Una configuración utilizada no puede retirarse si ello altera el significado de sus Resultados históricos. El retiro no elimina la Sede maestra ni altera las demás configuraciones. 

Resultado y retorno: Retorna al paso 12; los cambios se confirman en el guardado del Formulario. 

## FA-04 Inactivar o reactivar

Origen: paso 17. Condición: El Usuario solicita un cambio de estado desde el inventario. 

FA-04.1. El sistema verifica autorización e identidad del Formulario.

<!-- pdf p.147 -->
FA-04.2. Inactivar conserva la definición y el histórico e impide nuevas capturas y edición de sus Inspecciones. 

FA-04.3. Reactivar exige comprobar efectividad y ausencia de superposición de aplicación ACTIVA. 

FA-04.4. El sistema confirma el cambio válido, registra auditoría y actualiza el estado mostrado. 

Resultado y retorno: Finaliza en inventario. 

## FA-05 Exportar Formularios

Origen: paso 2. Condición: El Usuario solicita exportar el resultado filtrado. 

FA-05.1. El sistema verifica autorización y existencia de coincidencias. 

FA-05.2. Con coincidencias prepara todos los Formularios del resultado filtrado, no solo la página visible. 

FA-05.3. La descarga conserva los filtros de consulta y no modifica configuraciones. 

FA-05.4. Sin coincidencias mantiene deshabilitada la exportación y conserva los filtros. 

Resultado y retorno: Finaliza en inventario. 

## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 14. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Datos incompletos o rangos inválidos

Origen: paso 14. Condición: Falta un dato requerido, un par de límites está incompleto o mínimo supera máximo. 

FE-02.1. El sistema identifica el campo y la configuración afectada. Impide confirmar la definición inválida y conserva la edición. 

FE-02.2. Retorna al paso correspondiente entre 5 y 13. 

## FE-03 Correspondencia externa duplicada dentro del Formulario

Origen: asociación técnica de referencias externas del paso 9. Condición: el codigo_variable informado ya identifica otra Pregunta de APUNTASA, aunque pertenezca a otro Formulario. 

FE-03.1. La carga técnica rechaza esa asociación duplicada, identifica en su diagnóstico el Formulario y las Preguntas afectadas y conserva los datos existentes. La ausencia de código no bloquea Guardar; no se presenta una validación de Código Variable en la interfaz. 

FE-03.2. El responsable de la carga corrige la asociación externa antes de volver a enviarla; no modifica el ID interno ni las Respuestas.

<!-- pdf p.148 -->
## FE-04 Aplicación ACTIVA superpuesta

Origen: paso 15. Condición: Existe otro Formulario ACTIVO aplicable a la misma combinación. 

FE-04.1. El sistema identifica la inconsistencia y no confirma la superposición. No selecciona un Formulario por orden de aparición. 

FE-04.2. Retorna al paso 6 para corregir aplicación o revisar el estado. 

## FE-05 Eliminación de elemento con Respuestas

Origen: paso 14. Condición: Se intenta eliminar físicamente una Pregunta u opción con Respuestas asociadas. 

FE-05.1. El sistema impide eliminarla físicamente y conserva su identidad y trazabilidad histórica. 

FE-05.2. Permanece en edición sin ejecutar la eliminación. 

## FE-06 Operación no confirmada

Origen: paso 16. Condición: No se obtiene confirmación de guardar el Formulario. 

FE-06.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-06.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

El ID interno no se sustituye por codigo_variable. 

El código externo informado no se asigna a dos Preguntas distintas, aunque pertenezcan a Formularios diferentes. Es opcional, estable y no reutilizable. La asociación utiliza el ID interno de la Pregunta, nunca su posición visual o solamente su enunciado. 

En este ámbito se aplican Valor obligatorio, Especificación opcional y Unidad general común; RN-007, RN-008, RN-026 y RN-027 y la sección 7.3.4 precisan límites, contención, bloqueo y advertencia. 

Un Formulario puede aplicarse en varias Sedes sin duplicar su definición. 

La configuración del Formulario comprende Nombre, Equipo, Tipo, Sedes, Preguntas y opciones, orden, obligatoriedad y configuración numérica general y particular por Sede. Código Variable es una referencia opcional sin control visual. 

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-009|FP-01, SF-01, RN-005, RN-006,<br>RN-031, RN-032, RS-007, RS-<br>014|
|MSG-010|FA-01, 5.0.4|
|MSG-011|FE-02|
|MSG-012|SF-02, FE-02, RN-007|

<!-- pdf p.149 -->
|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-013|FE-02, RN-007|
|MSG-014|FE-02, RN-007|
|MSG-015|FA-04, FE-04, RN-038, RN-039,<br>RS-017|
|MSG-016|FA-05|
|MSG-003|FE-01, RN-020, RS-003, RN-<br>SEG-001, RN-SEG-002|
|MSG-|Criterios de aceptación del|
|055|caso de uso|
|MSG-|Criterios de aceptación del|
|064|caso de uso|
|MSG-|Criterios de aceptación del|
|065|caso de uso|
|MSG-|Criterios de aceptación del|
|066|caso de uso|
|MSG-|Criterios de aceptación del|
|067|caso de uso|
|MSG-|Criterios de aceptación del|
|068|caso de uso|
|MSG-|Criterios de aceptación del|
|069|caso de uso|
|MSG-|FA-03; CA-BC02-01-040;|
|077|CA-BC02-01-041|
|MSG-|FP-01; unicidad nominal;|
|005|CA-BC02-01-043|
|MSG-|Condiciones|
|080|transversales; criterios de<br>aceptación|

Parámetros de mensajes: {nombre del campo} es la etiqueta visible del campo; {longitud máxima} es su longitud declarada en el capítulo 6. {nivel requerido} es Negocio, Categoría de Proceso o Proceso según el selector padre de la operación. Un error señala el campo o selector, conserva la entrada y no confirma la operación rechazada. 

## 18. Postcondiciones

Exitosa: La configuración válida queda guardada bajo la identidad del elemento o asignación correspondiente y conserva su trazabilidad histórica. La vista presenta el conjunto confirmado. 

No exitosa: La configuración inválida o descartada no reemplaza al conjunto confirmado. Se conservan identidades y referencias existentes; el sistema no comunica éxito sin confirmación. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|ms_formularios · BC02|Consultar / registrar /<br>modificar / inactivar /<br>reactivar|Conservar nombre, asociación a<br>Equipo/Tipo y estado de un control.|
|config_formularios_sede<br>s · BC02|Consultar / registrar /<br>modificar disponibilidad|Determinar las aplicaciones concretas, sin<br>duplicarlas.|

<!-- pdf p.150 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|ms_preguntas · BC02|Consultar / registrar /<br>modificar / inactivar<br>cuando corresponda|Conservar definición, orden, naturaleza y<br>obligatoriedad; permitir completar la<br>referencia externa opcional sin alterar<br>Resultados.|
|config_preguntas_numeri<br>cas · BC02|Consultar / registrar /<br>modificar|Conservar parámetros generales de<br>Preguntas Numéricas.|
|config_preguntas_sedes<br>· BC02|Consultar / registrar /<br>modificar|Conservar particularidades explícitas y<br>visibilidad.|
|config_preguntas_opcion<br>es · BC02|Consultar / registrar /<br>modificar / inactivar<br>cuando corresponda|Mantener alternativas e interpretación de<br>selecciones históricas.|
|cat_tipos_formulario ·<br>BC01|Consultar|Obtener el Tipo transversal.|
|cat_tipos_pregunta ·<br>BC01|Consultar|Determinar naturaleza de cada Pregunta.|
|cat_unidades_medida ·<br>BC01|Consultar / validar|Seleccionar Unidades válidas; no<br>administrar el catálogo desde esta vista.|
|ms_equipos · BC01|Consultar / validar|Seleccionar el nivel propietario del<br>Formulario.|
|ms_procesos · BC01|Consultar|Derivar el contexto del Equipo.|
|ms_categorias_proceso ·<br>BC01|Consultar|Derivar Categoría.|
|cat_negocios · BC01|Consultar|Derivar Negocio y comprobar Sedes<br>compatibles.|
|config_negocios_sedes ·<br>BC01|Consultar / validar|Comprobar el par al que aplica el control.|
|Sedes (referencia<br>externa) · BC01|Consultar|Presentar Sedes aplicables.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia<br>funcional|Agrupar cambios funcionales confirmados.|
|h_eventos_auditoria ·<br>BC05|Registrar evidencia<br>funcional|Identificar objeto y atributos modificados.|

## 20. Salidas

Configuración confirmada y actualizada en la vista, con las identidades conservadas. 

Evidencia funcional de los cambios efectivamente confirmados; datos de edición conservados para corrección cuando corresponda. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-004|Los Tipos de Formulario constituyen un catálogo transversal.|
|RN-009|Una Pregunta puede ocultarse por Sede.|
|RN-031|Todo Formulario se crea asociado a un Equipo.|
|RN-039|Si existen múltiples Formularios ACTIVOS aplicables para la misma<br>combinación operativa, la configuración debe considerarse inconsistente.|
|RN-042|Aplicar la definición íntegra de RN-042 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|

<!-- pdf p.151 -->
|**ID**|**Aplicación**|
|---|---|
|RN-045|Aplicar la definición íntegra de RN-045 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-047|Aplicar la definición íntegra de RN-047 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-049|Aplicar la definición íntegra de RN-049 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-050|Aplicación local de RN-050 definida en 7.1 y concretada en los criterios de<br>este CU.|
|RN-051|Aplicación local de RN-051 definida en 7.1 y concretada en los criterios de<br>este CU.|

## 22. Criterios de aceptación

CA-BC02-01-001 [FP-01, SF-01, RN-005, RN-006, RN-031, RN-032, RS-007, RS-014]: Dado el Administrador con FORMULARIOS_ADMINISTRAR, Equipo ACTIVO, Tipo y Sedes del Negocio, nombre y Preguntas completos, cuando confirma Guardar, entonces se conserva un Formulario asociado a Equipo y Tipo con sus aplicaciones por Sede y se actualiza el inventario después de confirmar. Mensaje MSG-009 en la vista de la operación: «Formulario guardado correctamente.». 

CA-BC02-01-002 [SF-01, FA-02, RN-006, RS-007]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Formulario y dos Sedes agregadas de su Negocio, cuando guarda sus aplicaciones, entonces se conserva una definición con dos aplicaciones Formulario/Sede. 

CA-BC02-01-003 [FA-01]: Dado un Formulario existente y el Administrador con FORMULARIOS_CONSULTAR, cuando selecciona Ver, entonces se recupera la definición sin modificar datos. 

CA-BC02-01-004 [FA-01, 5.0.4]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una definición con Resultados, cuando intenta cambiar el tipo, obligatoriedad, conjunto de Preguntas u opciones o significado utilizado por esas Respuestas, entonces rechaza ese cambio conservando la definición y sus datos, con MSG-010. Los cambios de rangos se prueban en CA-BC02-01-045 y la Unidad en CABC02-01-020. Mensaje MSG-010: «Esta definición tiene resultados. Crea una nueva definición para cambiar su significado.». 

CA-BC02-01-005 [FA-01, RN-050]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Formulario con Resultados, cuando cambia el nombre y confirma Guardar, entonces conserva identidad y relaciones, registra anterior/nuevo y presenta el nombre vigente en consultas operativas e históricas; no limita la cantidad de renombrados. 

CA-BC02-01-006 [SF-02, FE-02, 5.0.4]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una Pregunta de captura sin codigo_variable, cuando confirma Guardar con los demás datos completos, entonces se guarda la Pregunta con ID interno propio y codigo_variable NULL, sin solicitar ese código en pantalla. 

CA-BC02-01-007 [SF-02, 5.0.4]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una Pregunta Título/División, cuando se confirma la definición, entonces se conserva codigo_variable NULL sin exigir ni generar Respuesta.

<!-- pdf p.152 -->
CA-BC02-01-008 [FE-03, RN-049]: Dado el responsable de una asociación SQL autorizada y un codigo_variable informado en una Pregunta del mismo Formulario, cuando intenta asignarlo a otra Pregunta, entonces rechaza la duplicidad global sin modificar identidades ni Respuestas. No aplica mensaje visible en APUNTASA: esta asociación no se ejecuta en sus interfaces. 

CA-BC02-01-009 [FE-03, RN-049]: Dado el responsable de una asociación SQL autorizada y Preguntas de Formularios diferentes, cuando intenta asignar a una el codigo_variable de la otra, entonces rechaza la segunda asociación por unicidad global, sin compartir Respuestas. No aplica mensaje visible en APUNTASA: la operación es técnica y no tiene control en las vistas. 

CA-BC02-01-010 [SF-02, 5.0.4]: Dado un Formulario sin Inspecciones y una Pregunta que se copia, cuando se confirma la copia con los demás datos completos, entonces la nueva Pregunta recibe un ID interno propio y codigo_variable vacío, sin exigir un código externo para guardar. 

CA-BC02-01-011 [FE-02]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Formulario sin Nombre, Equipo o Tipo, o una Pregunta sin enunciado, o una Numérica sin Unidad general, cuando se solicita guardar, entonces se señala el dato obligatorio ausente sin confirmar la definición. Mensaje MSG-011 en la vista de la operación debajo del campo afectado: «Completa el dato obligatorio señalado.». 

CA-BC02-01-012 [FE-02, 6.2.2.1, 6.2.2.3, 6.2.2.6]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Nombre de Formulario mayor de 180 caracteres, enunciado mayor de 500 u opción mayor de 250, cuando solicita Guardar, entonces se señala el campo que supera su longitud documentada, se conserva la entrada y no se confirma la operación. Mensaje MSG-055 en la vista de la operación: «El campo {nombre del campo} admite como máximo {longitud máxima} caracteres.». 

CA-BC02-01-013 [SF-02, FE-02, RN-007]: Dado el Administrador con 

FORMULARIOS_ADMINISTRAR y un rango con solo mínimo o solo máximo informado, cuando se solicita guardar, entonces se bloquea la configuración hasta completar o retirar ambos límites. Mensaje MSG-012 en la vista de la operación debajo del campo afectado: «Completa el mínimo y el máximo de este rango.». 

CA-BC02-01-014 [FE-02, RN-007]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un par de límites con mínimo mayor que máximo, cuando se solicita guardar, entonces se bloquea el rango invertido. Mensaje MSG-013 en la vista de la operación debajo del campo afectado: «El mínimo no puede superar el máximo.». 

CA-BC02-01-015 [SF-02, RN-007]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una Pregunta numérica sin los dos límites obligatorios de Valor, cuando solicita Guardar, entonces rechaza la configuración y conserva la edición, con MSG-012. Mensaje MSG-012: «Completa el mínimo y el máximo de este rango.». 

CA-BC02-01-016 [FE-02, RN-007]: Dado el Administrador con 

FORMULARIOS_ADMINISTRAR y Rango de Valor y Especificación efectivos configurados y la Especificación fuera del Rango de Valor, cuando se solicita guardar, entonces se

<!-- pdf p.153 -->
rechaza la configuración incompatible. Mensaje MSG-014 en la vista de la operación debajo del campo afectado: «La Especificación debe quedar dentro del Rango de Valor.». 

CA-BC02-01-017 [RN-007]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y Especificación mínima y máxima iguales a los límites de Valor, cuando se confirma una configuración completa, entonces se admite la igualdad de límites. 

CA-BC02-01-018 [SF-03, RN-008]: Dado el Administrador con 

FORMULARIOS_ADMINISTRAR y una Sede con par particular de Especificación completo y unidad compatible, cuando se confirma la configuración, entonces la Especificación particular sustituye al par general exclusivamente en esa Sede. 

CA-BC02-01-019 [FA-03, RN-042]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y el retiro confirmado de una Especificación particular, cuando guarda el Formulario, entonces aplica el par general a nuevas Respuestas de esa Sede y conserva los límites originales de las existentes, sin cambiar Valor ni Unidad. 

CA-BC02-01-020 [FE-02, RN-008]: Dado el Administrador con 

FORMULARIOS_ADMINISTRAR y una Pregunta con al menos una Respuesta en cualquier Sede, cuando intenta cambiar su Unidad general, entonces rechaza el cambio conservando Unidad, datos e historial, con MSG-010. Mensaje MSG-010: «Esta definición tiene resultados. Crea una nueva definición para cambiar su significado.». 

CA-BC02-01-021 [RN-008]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una Pregunta sin ninguna Respuesta en todas las Sedes, cuando cambia y guarda su Unidad general, entonces audita anterior/nuevo y aplica la misma Unidad a todas las Sedes, sin conversiones automáticas. 

CA-BC02-01-022 [SF-03, RN-009]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una Pregunta que se oculta en una Sede, cuando se confirma el ocultamiento, entonces deja de exigirse en nuevas capturas de esa Sede sin eliminar su definición ni sus valores históricos. 

CA-BC02-01-023 [FA-04, RN-028, RNF-008]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Formulario ACTIVO con Resultados, cuando se confirma su inactivación, entonces se conserva la consulta histórica autorizada y se impide nueva captura o edición de sus Inspecciones. 

CA-BC02-01-024 [FA-04, FE-04, RN-038, RN-039, RS-017]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y otro Formulario ACTIVO del mismo Equipo, Negocio/Sede y Tipo, cuando se intenta activar o guardar una aplicación superpuesta, entonces se rechaza la superposición en la confirmación. Mensaje MSG-015 en la vista de la operación debajo del campo afectado: «Ya existe un Formulario activo de este Tipo para el Equipo en la Sede seleccionada.». 

CA-BC02-01-025 [RN-038, RS-017]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y dos Formularios con nombres distintos del mismo Equipo y Tipo con aplicaciones en Sedes disjuntas, cuando se confirma su activación, entonces se conservan ambas definiciones sin considerar superposición entre Sedes diferentes.

<!-- pdf p.154 -->
CA-BC02-01-026 [SF-04, FA-05]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un inventario filtrado con varias páginas y FORMULARIOS_EXPORTAR, cuando se solicita exportar, entonces el archivo contiene todas las coincidencias del filtro sin modificar definiciones. 

CA-BC02-01-027 [FA-05]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un inventario sin coincidencias, cuando se ejecuta la búsqueda, entonces se conserva el filtro y se deshabilita la exportación vacía. Mensaje MSG-016 en la vista de la operación: «No hay Formularios que coincidan con la búsqueda.». 

CA-BC02-01-028 [FE-01, RN-020, RS-003, RN-SEG-001, RN-SEG-002]: Dado un Usuario sin FORMULARIOS_ADMINISTRAR, cuando intenta modificar una definición, entonces se rechaza la escritura en servidor. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-BC02-01-029 [FE-05, RN-028, RNF-008]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una Pregunta con Respuestas registradas, cuando intenta eliminarla físicamente, entonces se impide la eliminación y se conserva su identidad e información histórica. Mensaje MSG-064 en la vista de la operación: «No se puede eliminar esta Pregunta porque tiene respuestas registradas. Puedes inactivarla.». 

CA-BC02-01-029-B [FE-05, RN-028, RNF-008]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una opción con Respuestas registradas, cuando intenta eliminarla físicamente, entonces se impide la eliminación y se conserva su identidad e información histórica. Mensaje MSG-065 en la vista de la operación: «No se puede eliminar esta opción porque tiene respuestas registradas. Puedes inactivarla.». 

CA-BC02-01-030 [FE-06]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Guardado de Formulario sin confirmación conocida, cuando se recibe el fallo, entonces se conserva la edición sin comunicar éxito y se verifica la misma operación antes de repetirla. Mensaje MSG-066 en la vista de la operación: «No se pudo confirmar el guardado del Formulario. Se conservarán los cambios para verificar su resultado.». 

CA-BC02-01-031 [SF-03, 6.2.2.3, 6.2.2.6]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y dos Preguntas del mismo Formulario con el mismo orden, cuando solicita Guardar, entonces se rechaza el orden duplicado, se señala el campo y se conserva la edición. Mensaje MSG-067 en la vista de la operación: «Ya existe una Pregunta con ese orden en este Formulario.». 

CA-BC02-01-031-B [SF-03, 6.2.2.3, 6.2.2.6]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y dos opciones de la misma Pregunta con el mismo orden, cuando solicita Guardar, entonces se rechaza el orden duplicado, se señala el campo y se conserva la edición. Mensaje MSG-068 en la vista de la operación: «Ya existe una opción con ese orden en esta Pregunta.». 

CA-BC02-01-031-C [SF-03, 6.2.2.3, 6.2.2.6]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y dos opciones de la misma Pregunta con el mismo valor, cuando solicita Guardar, entonces se rechaza el valor duplicado, se señala el campo y se conserva la edición. Mensaje MSG-069 en la vista de la operación: «Ya existe una opción con ese valor en esta Pregunta.».

<!-- pdf p.155 -->
CA-BC02-01-032 [RN-003, RN-004, RN-036]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y el catálogo transversal de Tipos de Formulario, cuando se crea la cabecera, entonces se selecciona CTP, CTQ, Pruebas o Reg. PROD. como clasificación del Formulario sin crear una relación maestra directa con Proceso. 

CA-BC02-01-033 [RN-002, RN-DAT-001]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Equipo asociado a Proceso, Categoría y Negocio, cuando se agregan Sedes y se revisa el nombre del Equipo, entonces las aplicaciones usan la relación Negocio/Sede registrada sin convertir Sede en padre de Categoría ni crear entidades por una barra del nombre. 

CA-BC02-01-034 [SF-02, RN-049]: Dado el responsable de una asociación SQL autorizada y una Pregunta sin código identificada por su ID interno, cuando informa un codigo_variable global disponible de hasta 80 caracteres, entonces completa la referencia sin alterar identidad, enunciado o Respuestas aunque existan Inspecciones. No aplica mensaje visible en APUNTASA: el campo no está expuesto en sus interfaces. 

CA-BC02-01-035 [5.0.4, SF-02]: Dado el Administrador autorizado y una Pregunta con código externo informado, cuando abre registro, edición o consulta de Formularios, entonces no se presenta el campo Código Variable y se conserva su asociación en los datos. 

CA-BC02-01-036 [5.0.4, RN-006]: Dado el Formulario PRESTREINER - CTQ habilitado en dos Sedes y las Preguntas Temperatura Licor 1 a 4, cuando se consulta su configuración, entonces cada Pregunta pertenece a una sola definición de ese Formulario, sin duplicarse por Sede ni pertenecer a COCINA-CTQ. 

CA-BC02-01-037 [5.0.4, RN-006]: Dado un Usuario autorizado para dos Sedes de PRESTREINER - CTQ, cuando registra valores de Temperatura Licor 1 en Inspecciones de ambas Sedes, entonces cada resultado queda asociado exclusivamente a su Sede e Inspección y no se replica en Cocina ni en la otra Sede. 

CA-BC02-01-038 [6.2.2.3, RN-049]: Dado el responsable de una asociación SQL autorizada y un codigo_variable de más de 80 caracteres, cuando intenta asociarlo a una Pregunta, entonces rechaza el valor por longitud y conserva la asociación anterior; el diagnóstico técnico identifica la Pregunta y el máximo de 80 caracteres. No aplica mensaje visible en APUNTASA: la operación no se ejecuta en sus interfaces. 

CA-BC02-01-039 [FE-04, RN-038, RN-039, 5.0.7]: Dado dos Administradores con FORMULARIOS_ADMINISTRAR que intentan activar aplicaciones diferentes para el mismo Equipo, Negocio/Sede y Tipo, cuando ambas solicitudes se procesan simultáneamente, entonces solo una aplicación incompatible queda confirmada como ACTIVA; la otra conserva su configuración ingresada y no altera la aplicación que ya se confirmó. Mensaje MSG-015 en la vista de la operación: «Ya existe un Formulario activo de este Tipo para el Equipo en la Sede seleccionada.». 

CA-BC02-01-040 [FA-03]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una particularidad que puede retirarse sin alterar una definición utilizada, cuando solicita quitarla y confirma el diálogo, entonces el retiro queda preparado en la edición y los datos persistidos permanecen sin cambios hasta Guardar válidamente el Formulario. Mensaje

<!-- pdf p.156 -->
MSG-077 en el diálogo: «¿Confirmas quitar esta configuración particular de la Sede {sede}? Al guardar el Formulario se utilizará la configuración general.». 

CA-BC02-01-041 [FA-03]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y el diálogo para quitar una particularidad abierto, cuando selecciona Cancelar, entonces se cierra el diálogo y se conserva la configuración particular en edición y en los datos guardados. Mensaje MSG-077 en el diálogo: «¿Confirmas quitar esta configuración particular de la Sede {sede}? Al guardar el Formulario se utilizará la configuración general.». 

CA-BC02-01-042 [FA-03]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y el retiro de una particularidad preparado sin Guardar, cuando descarta la edición, entonces se recupera la configuración particular previamente guardada sin aplicar el retorno a la configuración general. 

CA-BC02-01-043 [FP-01, 6.2.2.1, 7.3.7]: Dado el Administrador con FORMULARIOS_ADMINISTRAR, un Formulario ACTIVO y otro del mismo Equipo y Tipo con el mismo Nombre, cuando intenta confirmar el segundo como ACTIVO, entonces se rechaza la duplicidad nominal aunque sus Sedes sean disjuntas, se conservan los datos de edición y no se confirma otra definición activa con ese nombre. Mensaje MSG-005 en la vista de la operación: «Ya existe un elemento con ese nombre en el contexto seleccionado.». 

## Cobertura

CA-BC02-01-044 [RN-045]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Formulario que se guarda activo sin Sede disponible o con alguna Sede aplicada disponible sin Pregunta activa visible que admita Respuesta, cuando solicita Guardar o activar, entonces rechaza la confirmación y conserva la edición, con MSG-080. Mensaje MSG-080: «El Formulario activo debe tener al menos una Sede disponible y una Pregunta visible que admita respuesta en cada Sede aplicada.». 

CA-BC02-01-045 [RN-042]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y una Pregunta con Respuestas, cuando guarda otro par de rangos completo, ordenado y contenido, entonces las nuevas Respuestas utilizan los límites nuevos y las existentes conservan los cuatro límites aplicados originales, con auditoría del cambio. 

CA-BC02-01-046 [RN-047]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Formulario guardado aun sin Inspecciones, cuando intenta cambiar su Equipo, entonces rechaza la reasignación conservando identidad, contexto y datos, con MSG-082. Mensaje MSG-082: «No se puede cambiar la asignación de un elemento guardado. Inactívalo y crea otro en el contexto correcto.». 

CA-BC02-01-047 [RN-045, RN-051]: Dado el Administrador con FORMULARIOS_ADMINISTRAR, una aplicación por Sede retirada, Sede disponible, Formulario y ancestros activos y ausencia de superposición, cuando reincorpora la Sede y guarda, entonces reutiliza la misma identidad de aplicación conservando configuración e histórico. 

CA-BC02-01-015-B [RN-007]: Dado el Administrador con FORMULARIOS_ADMINISTRAR, una Pregunta numérica con Unidad y ambos límites de Valor y sin ambos límites de Especificación, cuando guarda la configuración, entonces admite Especificación ausente sin inventar límites y conserva Valor obligatorio.

<!-- pdf p.157 -->
CA-BC02-01-047-B [RN-045, RN-051]: Dado el Administrador con FORMULARIOS_ADMINISTRAR y un Formulario activo con al menos dos Sedes disponibles y una Pregunta respondible visible en cada una, cuando retira una aplicación y guarda, entonces inactiva solo esa aplicación conservando identidad, configuración e histórico; el Formulario mantiene su estado activo y la otra aplicación. 

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-BC02-01-001; CA-BC02-01-043|
|SF-01 — Gestionar cabecera y<br>aplicación por Sede|CA-BC02-01-001; CA-BC02-01-002|
|SF-02 — Configurar Preguntas, código<br>de variable, Unidad y rangos|CA-BC02-01-006; CA-BC02-01-007; CA-BC02-01-010; CA-<br>BC02-01-013; CA-BC02-01-015|
|SF-03 — Configurar opciones, orden y<br>visibilidad por Sede|CA-BC02-01-018; CA-BC02-01-022; CA-BC02-01-031, CA-<br>BC02-01-031-B, CA-BC02-01-031-C|
|SF-04 — Consultar, editar, cambiar<br>estado y exportar el inventario|CA-BC02-01-026|
|FA-01 — Consultar o modificar un<br>Formulario|CA-BC02-01-003; CA-BC02-01-004; CA-BC02-01-005|
|FA-02 — Configurar solo algunas<br>Sedes|CA-BC02-01-002|
|FA-03 — Quitar configuración particular|CA-BC02-01-019; CA-BC02-01-040; CA-BC02-01-041; CA-<br>BC02-01-042|
|FA-04 — Inactivar o reactivar|CA-BC02-01-023; CA-BC02-01-024|
|FA-05 — Exportar Formularios|CA-BC02-01-026; CA-BC02-01-027|
|FE-01 — Autorización o alcance no<br>vigente|CA-BC02-01-028|
|FE-02 — Datos incompletos o rangos<br>inválidos|CA-BC02-01-006; CA-BC02-01-011; CA-BC02-01-012; CA-<br>BC02-01-013; CA-BC02-01-014; CA-BC02-01-016; CA-BC02-<br>01-020|
|FE-03 — Correspondencia externa<br>duplicada dentro del Formulario|CA-BC02-01-008; CA-BC02-01-009|
|FE-04 — Aplicación ACTIVA<br>superpuesta|CA-BC02-01-024|
|FE-05 — Eliminación de elemento con<br>Respuestas|CA-BC02-01-029, CA-BC02-01-029-B|
|FE-06 — Operación no confirmada|CA-BC02-01-030|
|5.0.4|CA-BC02-01-004; CA-BC02-01-005; CA-BC02-01-006; CA-<br>BC02-01-007; CA-BC02-01-008; CA-BC02-01-010|
|6.2.2.1|CA-BC02-01-012|
|6.2.2.3|CA-BC02-01-009; CA-BC02-01-012; CA-BC02-01-031, CA-<br>BC02-01-031-B, CA-BC02-01-031-C|
|6.2.2.6|CA-BC02-01-012; CA-BC02-01-031, CA-BC02-01-031-B, CA-<br>BC02-01-031-C|
|RN-002|CA-BC02-01-033|
|RN-003|CA-BC02-01-032|
|RN-004|CA-BC02-01-032|
|RN-005|CA-BC02-01-001|
|RN-006|CA-BC02-01-001; CA-BC02-01-002; CA-BC02-01-036; CA-<br>BC02-01-037|

<!-- pdf p.158 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RN-007|CA-BC02-01-013; CA-BC02-01-014; CA-BC02-01-015; CA-<br>BC02-01-015-B; CA-BC02-01-016; CA-BC02-01-017|
|RN-008|CA-BC02-01-018; CA-BC02-01-019; CA-BC02-01-020; CA-<br>BC02-01-021|
|RN-009|CA-BC02-01-022|
|RN-020|CA-BC02-01-028|
|RN-026|CA-CD-03-015; CA-CD-03-038|
|RN-027|CA-CD-03-016|
|RN-028|CA-BC02-01-023; CA-BC02-01-029; CA-BC02-01-029-B|
|RN-031|CA-BC02-01-001|
|RN-032|CA-BC02-01-001|
|RN-035|CA-CD-03-002|
|RN-036|CA-BC02-01-032|
|RN-038|CA-BC02-01-024; CA-BC02-01-025; CA-BC02-01-039; CA-CD-<br>03-011|
|RN-039|CA-BC02-01-024; CA-BC02-01-039; CA-CD-03-011|
|RN-DAT-001|CA-BC02-01-033|
|RN-FOR-001|CA-CD-03-011|
|RN-SEG-001|CA-BC02-01-028|
|RN-SEG-002|CA-BC02-01-028|
|RNF-008|CA-BC02-01-023; CA-BC02-01-029; CA-BC02-01-029-B|
|RS-003|CA-BC02-01-028|
|RS-007|CA-BC02-01-001; CA-BC02-01-002|
|RS-014|CA-BC02-01-001|
|RS-017|CA-BC02-01-024; CA-BC02-01-025|
|5.0.4, SF-02|CA-BC02-01-034|
|5.0.4, SF-02|CA-BC02-01-035|
|5.0.4, RN-006|CA-BC02-01-036|
|5.0.4, RN-006|CA-BC02-01-037|
|<br>5.0.4, 6.2.2.3|CA-BC02-01-038|
|<br>6.2.2.4, FE-03|CA-CD-03-038|
|<br>RNF-003, RS-001, 5.0.7|CA-CD-03-034-B|
|FE-04, RN-038, RN-039, 5.0.7|CA-BC02-01-039|
|6.2.2.1; 7.3.7 — Unicidad|CA-BC02-01-043|
|nominal||
|RN-045|CA-BC02-01-044|
|RN-042|CA-BC02-01-019; CA-BC02-01-045|
|RN-047|<br>CA-BC02-01-046|
|RN-045|CA-BC02-01-044; CA-BC02-01-047; CA-BC02-01-<br>047-B|
|RN-051|CA-BC02-01-047; CA-BC02-01-047-B|
|RN-017|<br>CA-CD-03-002|
|RN-037|CA-CD-03-002|
|RNF-003|CA-CD-03-034-B|
|RS-001|CA-CD-03-034-B|

<!-- pdf p.159 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|RN-049|CA-BC02-01-008; CA-BC02-01-009; CA-BC02-01-<br>034; CA-BC02-01-038|
|RS-013|CA-CD-03-011|
|RN-050|CA-BC02-01-005|

## 23. Referencias cruzadas

CU relacionados: CU-BC03-01. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de Flujo: CU-BC02-01 — Gestionar Formularios 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Dato obligatorio|No confirmar; conservar los demás campos.|
|Código ausente|Permitir Guardar sin código externo y conservar NULL.|
|Código utilizado|En SQL autorizado, rechazar el codigo_variable ya utilizado globalmente; conservar<br>identidades y Respuestas.|
|Par incompleto|Completar ambos límites de Valor; Especificación se informa como par completo o<br>se deja ausente.|
|Orden de límites|Bloquear configuración inválida.|
|Contención|No guardar límites incompatibles.|
|Cambio de Unidad con<br>Respuestas|Conservar la Unidad general y rechazar su cambio por RN-008, con MSG-010.|
|Aplicabilidad superpuesta|Identificar Sedes en conflicto y no confirmar.|
|Cambio semántico con<br>resultados|Conservar configuración y valores históricos.|
|Definición confirmada|Mostrar identidad, estado y Sedes confirmadas.|
|Consulta sin filas|Conservar filtros y deshabilitar exportación vacía.|
