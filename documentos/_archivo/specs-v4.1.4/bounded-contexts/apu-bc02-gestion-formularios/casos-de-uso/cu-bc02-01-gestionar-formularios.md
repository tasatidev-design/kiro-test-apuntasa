---
titulo: "CU-BC02-01 — Gestionar formularios"
tipo: caso-de-uso
bc: APU-BC02
cu: CU-BC02-01
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 118-128
---
# CU-BC02-01 — Gestionar formularios

## 5.2.1. CU-BC02-01 — Gestionar Formularios

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC02-01|
|2. Nombre|Gestionar Formularios|
|3. BC responsable|APU-BC02 — Gestión Formularios|
|4. Objetivo|Administrar la definición del control y sus aplicaciones por Sede, con<br>Preguntas y parámetros coherentes, preservando la identidad y evitando<br>captura ambigua.|
|5. Actor principal|Administrador con autorización de Gestión de Formularios y alcance<br>aplicable.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC05 — Auditoría Funcional|
|7. Vista o proceso|Gestión de Formularios / listado y filtros / Nuevo Formulario / Ver / Editar /<br>Configurar sedes / Exportar Formularios.|
|8. Disparador|El Usuario accede a Gestión de Formularios y solicita gestionar<br>formularios.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura. La administración mantiene la identidad y la interpretación<br>histórica de las definiciones con Resultados asociados.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Filtros de Nombre, Negocio, Sede, Categoría, Proceso, Equipo, Tipo,<br>Estado y Actualizado por. Nombre, Equipo, Tipo y Sedes de aplicación del<br>Formulario. Texto, Tipo, orden y obligatoriedad de Preguntas;<br>codigo_variable obligatorio para Preguntas que generan Respuesta y<br>NULL para Título/División. Unidad general, Rango de Valor y Rango de<br>Especificación generales; opciones de Pregunta. Unidad, Especificación y<br>ocultamiento particulares de las Sedes agregadas.|

<!-- pdf p.119 -->
## 12. Flujo principal

1. El Administrador abre Gestión de Formularios. El sistema valida la autorización y carga el inventario consultable. 

2. El Usuario informa los filtros de nombre, contexto, Tipo, estado o Actualizado por que correspondan. El sistema presenta el resultado filtrado y su paginación. 

3. El Usuario selecciona Nuevo Formulario. El sistema abre la definición y presenta la selección de Equipo, Tipo y Nombre del Formulario. 

4. El Usuario selecciona la cadena Negocio, Categoría, Proceso y Equipo. El sistema deriva la pertenencia del Formulario desde el Equipo y restringe cada selector a relaciones existentes. 

5. El Usuario informa el Nombre y selecciona un Tipo vigente. El sistema conserva separados el Tipo y la identidad del Formulario. 

6. El Usuario agrega explícitamente las Sedes de aplicación. El sistema verifica su relación con el Negocio y habilita su configuración particular. 

7. El Usuario incorpora y ordena las Preguntas. El sistema permite Numérica, Texto, Opción múltiple y Título/División. 

8. El Usuario informa el texto y la obligatoriedad aplicable. Para Título/División el sistema no solicita una Respuesta ni lo trata como campo obligatorio de captura. 

9. El Usuario proporciona codigo_variable para cada Pregunta que genera Respuesta. El sistema conserva un ID interno independiente, comprueba la unicidad global del código y mantiene NULL para Título/División. 

10. Para cada Pregunta numérica, el Usuario configura Unidad general y los pares opcionales de Rango de Valor y Especificación. El sistema comprueba pares completos, mínimo ≤ máximo y contención de la Especificación efectiva dentro del Rango de Valor, con igualdad admitida. 

El código de formulario es opcional, tiene hasta 80 caracteres y no sustituye su ID interno. Su uso no modifica las asociaciones con Equipo, Tipo, Sedes o Preguntas. 

11. El sistema aplica el máximo de dos decimales a la captura numérica. La presentación de gráficas y la precisión de exportación se mantienen separadas. 

12. Para cada Sede agregada, el Usuario configura, cuando corresponde, Unidad, Rango de Especificación y ocultamiento. El sistema conserva Rango de Valor como configuración general. 

13. Para Opción múltiple, el Usuario informa las opciones de esa Pregunta. El sistema mantiene su pertenencia y orden sin reutilizar opciones de otra Pregunta. 

14. El Usuario revisa la definición y solicita guardarla. El sistema comprueba la autorización, los datos obligatorios, la pertenencia de las configuraciones y los rangos. 

15. El sistema verifica que la aplicación ACTIVA no se superponga con otro Formulario para el mismo Equipo, Negocio/Sede y Tipo. Sedes disjuntas pueden utilizar Formularios distintos del mismo Tipo.

<!-- pdf p.120 -->
16. BC02 confirma Formulario, Preguntas y configuraciones válidas; BC05 registra los cambios funcionales relevantes. 

17. El sistema informa el guardado correcto y actualiza el inventario. El Usuario puede consultar el Formulario guardado. 

## 13. Subflujos

SF-01. Gestionar cabecera y aplicación por Sede. 

SF-02. Configurar Preguntas, código de variable, Unidad y rangos. 

SF-03. Configurar opciones, orden y visibilidad por Sede. 

SF-04. Consultar, editar, cambiar estado y exportar el inventario. 

## 14. Flujos alternos

## FA-01 Consultar o modificar un Formulario

Origen: paso 3. Condición: El Usuario selecciona Ver o Editar un Formulario del inventario. 

FA-01.1. El sistema recupera la definición y sus Sedes, Preguntas, opciones y parámetros. 

FA-01.2. Ver presenta información sin permitir modificaciones. Editar habilita las acciones autorizadas conservando identidades. 

FA-01.3. El Usuario modifica los datos de configuración y revisa sus valores; los cambios no transforman por sí mismos las Respuestas históricas. 

Resultado y retorno: Ver finaliza en consulta; Editar retorna al paso 14. 

## FA-02 Configurar solo algunas Sedes

Origen: paso 6. Condición: El Formulario se aplica exclusivamente en Sedes agregadas por el Usuario. 

FA-02.1. El sistema habilita configuración particular solo para las Sedes seleccionadas. 

FA-02.2. Sin particularidad para una Pregunta se utiliza su configuración general. 

FA-02.3. El ocultamiento conserva configuración y excluye la Pregunta de obligatoriedad durante captura en esa Sede. 

Resultado y retorno: Retorna al paso 7. 

## FA-03 Quitar configuración particular

Origen: paso 12. Condición: El Usuario retira una particularidad existente de una Sede. 

FA-03.1. El sistema solicita confirmación e informa el retorno a valores generales para esa configuración. 

FA-03.2. Cancelar conserva los valores particulares. 

FA-03.3. Confirmar retira la particularidad seleccionada sin eliminar la Sede maestra ni alterar las demás configuraciones. 

Resultado y retorno: Retorna al paso 12; los cambios se confirman en el guardado del Formulario.

<!-- pdf p.121 -->
## FA-04 Inactivar o reactivar

Origen: paso 17. Condición: El Usuario solicita un cambio de estado desde el inventario. 

FA-04.1. El sistema verifica autorización e identidad del Formulario. 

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

## FE-03 Código de variable utilizado

Origen: paso 9. Condición: El código informado corresponde a otra Pregunta. 

FE-03.1. El sistema impide asignar un código duplicado y permite corregirlo. También impide guardar una Pregunta de captura sin código; Título/División conserva NULL. 

FE-03.2. Retorna al paso 9.

<!-- pdf p.122 -->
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

El código suministrado no se reutiliza para otra Pregunta y permanece estable frente al cambio de texto. 

Unidad y Especificación pueden tener particularidad por Sede; Rango de Valor permanece general. Cuando ambos rangos están configurados, la Especificación efectiva debe estar contenida en el Rango de Valor general. Los límites son inclusivos: Rango mínimo ≤ Especificación mínima ≤ Valor ≤ Especificación máxima ≤ Rango máximo. Cada par de límites es opcional, se informa completo y cumple mínimo ≤ máximo; los límites ausentes no se presuponen. La configuración particular por Sede reemplaza la Especificación general, mantiene la contención y no modifica el Rango de Valor general. 

Un Formulario puede aplicarse en varias Sedes sin duplicar su definición. 

Los campos o controles retirados no forman parte de la configuración vigente. 

## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Éxito — Cambio<br>confirmado<br>correctamente|Informar el registro o actualización<br>completados y actualizar la información<br>visible del contexto.|Mantener el contexto y<br>permitir continuar con las<br>acciones autorizadas.|

<!-- pdf p.123 -->
|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Error o bloqueo — La<br>acción o los datos<br>solicitados ya no están<br>autorizados.|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al<br>alcance y comunica la restricción<br>funcional.|Finaliza la acción<br>intentada; permite<br>seleccionar un contexto<br>autorizado.|
|Error o bloqueo — Falta<br>un dato requerido, un<br>par de límites está<br>incompleto o mínimo<br>supera máximo.|El sistema identifica el campo y la<br>configuración afectada. Impide confirmar<br>la definición inválida y conserva la edición.|Retorna al paso<br>correspondiente entre 5 y<br>13.|
|Error o bloqueo — El<br>código informado<br>corresponde a otra<br>Pregunta.|El sistema impide asignar un código<br>duplicado y permite corregirlo. También<br>impide guardar una Pregunta de captura<br>sin código; Título/División conserva NULL.|Retorna al paso 9.|
|Error o bloqueo —<br>Existe otro Formulario<br>ACTIVO aplicable a la<br>misma combinación.|El sistema identifica la inconsistencia y no<br>confirma la superposición. No selecciona<br>un Formulario por orden de aparición.|Retorna al paso 6 para<br>corregir aplicación o<br>revisar el estado.|
|Error o bloqueo — Se<br>intenta eliminar<br>físicamente una<br>Pregunta u opción con<br>Respuestas asociadas.|El sistema impide eliminarla físicamente y<br>conserva su identidad y trazabilidad<br>histórica.|Permanece en edición sin<br>ejecutar la eliminación.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de guardar el<br>Formulario.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

## 18. Postcondiciones

Exitosa: La configuración válida queda guardada bajo la identidad del elemento o asignación correspondiente y conserva su trazabilidad histórica. La vista presenta el conjunto confirmado. 

No exitosa: La configuración inválida o descartada no reemplaza al conjunto confirmado. Se conservan identidades y referencias existentes; el sistema no comunica éxito sin confirmación. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|ms_formularios · BC02|Consultar / registrar /<br>modificar / inactivar /<br>reactivar|Conservar nombre, asociación a<br>Equipo/Tipo y estado de un control.|
|config_formularios_sede<br>s · BC02|Consultar / registrar /<br>modificar disponibilidad|Determinar las aplicaciones concretas, sin<br>duplicarlas.|
|ms_preguntas · BC02|Consultar / registrar /<br>modificar / inactivar<br>cuando corresponda|Conservar definición, orden, naturaleza,<br>obligatoriedad y código estable.|
|config_preguntas_numeri<br>cas · BC02|Consultar / registrar /<br>modificar|Conservar parámetros generales de<br>Preguntas Numéricas.|

<!-- pdf p.124 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|config_preguntas_sedes<br>· BC02|Consultar / registrar /<br>modificar|Conservar particularidades explícitas y<br>visibilidad.|
|config_preguntas_opcion<br>es · BC02|Consultar / registrar /<br>modificar / inactivar<br>cuando corresponda|Mantener alternativas e interpretación de<br>selecciones históricas.|
|cat_tipos_formulario ·<br>BC01|Consultar|Obtener el Tipo transversal.|
|cat_tipos_pregunta ·<br>BC01|Consultar|Determinar naturaleza de cada Pregunta.|
|cat_unidades_medida ·<br>BC01|Consultar / validar|Seleccionar Unidades válidas; no<br>administrar el catálogo desde esta vista.|
|ms_equipos · BC01|Consultar / validar|Seleccionar el nivel propietario del<br>Formulario.|
|ms_procesos · BC01|Consultar|Derivar el contexto del Equipo.|
|ms_categorias_proceso ·<br>BC01|Consultar|Derivar Categoría.|
|ms_negocios · BC01|Consultar|Derivar Negocio y comprobar Sedes<br>compatibles.|
|config_negocios_sedes ·<br>BC01|Consultar / validar|Comprobar el par al que aplica el control.|
|ms_sedes · BC01|Consultar|Presentar Sedes aplicables.|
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
|RN-039|Si existen múltiples Formularios ACTIVOS aplicables para la misma<br>combinación operacional, la configuración debe considerarse inconsistente.|

## 22. Criterios de aceptación

CA-01. Dado un Formulario de un Equipo, cuando se aplica a dos Sedes válidas, entonces se mantiene una definición con dos aplicaciones.

<!-- pdf p.125 -->
CA-02. Dada una Pregunta que genera Respuesta, cuando se intenta guardar sin codigo_variable, entonces se impide el guardado. Título/División se guarda con codigo_variable NULL y no genera Respuesta. 

CA-03. Dado dos Formularios del mismo Equipo y Tipo, cuando se intenta superponer una Sede ACTIVA, entonces se impide confirmar la superposición. 

CA-04. Dado un filtro sin coincidencias, cuando se consulta el inventario, entonces la exportación está deshabilitada y los filtros permanecen. 

CA-05. Dado un inventario de varias páginas, cuando se exporta el resultado filtrado, entonces se incluyen todas sus coincidencias. 

CA-06. Dado una Pregunta con Respuestas, cuando se intenta eliminar físicamente, entonces se conserva su identidad e histórico. 

CA-07. Con ambos rangos configurados, se rechaza una Especificación efectiva que exceda el Rango de Valor; se admite igualdad en los límites. Una Respuesta igual a los límites efectivos es válida cuando cumple las demás condiciones de captura. 

## 23. Referencias cruzadas

CU relacionados: CU-BC03-01. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC02-01.puml, carpeta Capitulo_5.

<!-- pdf p.126 -->

![Diagrama/mockup — pág. 126](../../../assets/p126.png)


<!-- pdf p.127 -->

![Diagrama/mockup — pág. 127](../../../assets/p127.png)


<!-- pdf p.128 -->
Diagrama de Flujo: CU-BC02-01 — Gestionar Formularios
