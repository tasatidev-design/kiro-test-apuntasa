---
titulo: "CU-BC04-01 — Gestionar alcance datos"
tipo: caso-de-uso
bc: APU-BC04
cu: CU-BC04-01
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 156-162
---
# CU-BC04-01 — Gestionar alcance datos

## 5.4.1. CU-BC04-01 — Gestionar Alcance de Datos

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC04-01|
|2. Nombre|Gestionar Alcance de Datos|
|3. BC responsable|APU-BC04 — Alcance Datos|
|4. Objetivo|Consultar y configurar las combinaciones de datos que un Usuario NOVA<br>existente puede utilizar, conservando vigencias válidas y sin administrar<br>sus capacidades.|
|5. Actor principal|Administrador autorizado para Configurar Accesos.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC05 — Auditoría Funcional|
|7. Vista o proceso|Configurar Accesos / búsqueda de Usuario / Negocio, Planta/Sede y Tipo /<br>Confirmar configuración de acceso.|
|8. Disparador|El Usuario accede a Configurar Accesos y solicita gestionar alcance de<br>datos.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Referencia del Usuario destinatario existente en Seguridad NOVA.<br>Negocio, Sede y Tipo de Formulario de la asignación. Fecha Inicio y Fecha<br>Fin opcional del período de alcance.|

## 12. Flujo principal

1. El Administrador abre Configurar Accesos. El sistema verifica su autorización para administrar alcance; la vista no administra identidad ni permisos. 

2. El Usuario busca y selecciona un Usuario existente de Seguridad NOVA. El sistema identifica al destinatario sin crear una cuenta local.

<!-- pdf p.157 -->
3. El sistema recupera sus asignaciones y vigencias históricas consultables. 

4. El Usuario selecciona Negocio. El sistema presenta las Sedes relacionadas mediante Negocio/Sede. 

5. El Usuario selecciona Sede y Tipo de Formulario del catálogo transversal. El sistema no solicita Categoría, Proceso, Equipo o Nombre de Formulario para definir el alcance. 

6. El Usuario informa Fecha Inicio y, cuando corresponde, Fecha Fin. El sistema admite Fin vacío y exige Fin no anterior a Inicio. 

7. El sistema comprueba que el período no se superponga con otro del mismo Usuario, Negocio/Sede y Tipo. 

8. El Usuario revisa el destinatario, la combinación y su vigencia, y solicita guardar. El sistema presenta la confirmación de la asignación. 

9. El Usuario confirma. El sistema vuelve a validar autorización, combinación y período y conserva el alcance válido. 

10. BC05 conserva evidencia funcional de la asignación o modificación confirmada. El sistema informa el resultado y actualiza las asignaciones del destinatario. 

11. El Usuario consulta el alcance actualizado. El sistema conserva las vigencias históricas y no modifica roles, perfiles o permisos de Seguridad NOVA. 

## 13. Subflujos

SF-01. Cancelar confirmación 

SF-02. Modificar vigencia informada 

SF-03. Consultar otro Usuario 

## 14. Flujos alternos

## FA-01 Cancelar confirmación

Origen: paso 8. Condición: El Usuario decide no confirmar la asignación. 

FA-01.1. El sistema cierra la confirmación sin guardar el cambio. 

FA-01.2. Conserva la selección para revisión. 

Resultado y retorno: Retorna al paso 8. 

## FA-02 Modificar vigencia informada

Origen: paso 6. Condición: El Usuario edita un período existente. 

FA-02.1. El sistema recupera la asignación y el período identificado. 

FA-02.2. El Usuario modifica la vigencia; el sistema comprueba orden de fechas y ausencia de solapamiento, conservando su trazabilidad. 

Resultado y retorno: Retorna al paso 7. 

## FA-03 Consultar otro Usuario

Origen: paso 11. Condición: El Usuario selecciona otro destinatario. 

FA-03.1. El sistema recupera las asignaciones del nuevo Usuario.

<!-- pdf p.158 -->
FA-03.2. No copia automáticamente el alcance del destinatario anterior. 

Resultado y retorno: Retorna al paso 3. 

## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 9. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Combinación incompleta o incoherente

Origen: paso 5. Condición: Falta un nivel o Sede no corresponde al Negocio. 

FE-02.1. El sistema identifica la selección inválida y no confirma un alcance sin combinación válida. 

FE-02.2. Retorna al paso 4 o 5. 

## FE-03 Vigencia inválida

Origen: paso 6. Condición: Falta Inicio o Fin informado es anterior. 

FE-03.1. El sistema muestra el error de fecha, conserva la edición y bloquea la asignación. 

FE-03.2. Retorna al paso 6. 

## FE-04 Vigencias superpuestas

Origen: paso 7. Condición: Existe un período que se solapa para la misma combinación. 

FE-04.1. El sistema informa el solapamiento y no confirma la asignación incompatible. 

FE-04.2. Retorna al paso 6 para corregir. 

## FE-05 Operación no confirmada

Origen: paso 9. Condición: No se obtiene confirmación de guardar el alcance. 

FE-05.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-05.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

Fecha Fin es opcional. 

La asignación no concede una capacidad ausente en Seguridad NOVA. 

Los Tipos no dependen de un Proceso para existir. 

No se crean combinaciones masivas automáticamente por seleccionar varios valores.

<!-- pdf p.159 -->
## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Éxito — Cambio<br>confirmado<br>correctamente|Informar el registro o actualización<br>completados y actualizar la información<br>visible del contexto.|Mantener el contexto y<br>permitir continuar con las<br>acciones autorizadas.|
|Error o bloqueo — La<br>acción o los datos<br>solicitados ya no están<br>autorizados.|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al<br>alcance y comunica la restricción<br>funcional.|Finaliza la acción<br>intentada; permite<br>seleccionar un contexto<br>autorizado.|
|Error o bloqueo — Falta<br>un nivel o Sede no<br>corresponde al<br>Negocio.|El sistema identifica la selección inválida y<br>no confirma un alcance sin combinación<br>válida.|Retorna al paso 4 o 5.|
|Error o bloqueo — Falta<br>Inicio o Fin informado<br>es anterior.|El sistema muestra el error de fecha,<br>conserva la edición y bloquea la<br>asignación.|Retorna al paso 6.|
|Error o bloqueo —<br>Existe un período que<br>se solapa para la<br>misma combinación.|El sistema informa el solapamiento y no<br>confirma la asignación incompatible.|Retorna al paso 6 para<br>corregir.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de guardar el alcance.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

## 18. Postcondiciones

Exitosa: La configuración válida queda guardada bajo la identidad del elemento o asignación correspondiente y conserva su trazabilidad histórica. La vista presenta el conjunto confirmado. 

No exitosa: La configuración inválida o descartada no reemplaza al conjunto confirmado. Se conservan identidades y referencias existentes; el sistema no comunica éxito sin confirmación. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|config_usuarios_alcance<br>s · BC04|Consultar / asignar /<br>modificar vigencia|Conservar la asignación del destinatario y<br>sus fechas, sin estado independiente.|
|ms_negocios · BC01|Consultar|Mostrar el primer nivel de selección.|
|config_negocios_sedes ·<br>BC01|Consultar / validar|Identificar el par territorial concreto.|
|ms_sedes · BC01|Consultar|Mostrar Planta/Sede.|
|cat_tipos_formulario ·<br>BC01|Consultar / validar|Ofrecer CTP, CTQ, Pruebas y Reg. PROD.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia<br>funcional|Agrupar el cambio de alcance confirmado.|

<!-- pdf p.160 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_eventos_auditoria ·<br>BC05|Registrar evidencia<br>funcional|Identificar asignaciones o periodos<br>cambiados.|

## 20. Salidas

Configuración confirmada y actualizada en la vista, con las identidades conservadas. 

Evidencia funcional de los cambios efectivamente confirmados; datos de edición conservados para corrección cuando corresponda. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-018|Configurar Accesos contiene únicamente Negocio → Planta/Sede → Tipo de<br>Formulario.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-021|No se crean Roles por CTP/CTQ/Pruebas/Reg. PROD. para resolver alcance.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|
|RS-010|No deben existir periodos de alcance superpuestos para la misma<br>combinación funcional.|

## 22. Criterios de aceptación

CA-01. Dado Usuario con lectura, cuando se amplía su alcance, entonces no obtiene permiso de registro. 

CA-02. Dado Inicio posterior a Fin, cuando se intenta guardar, entonces se rechaza el período. 

CA-03. Dado alcance vigente de la misma combinación, cuando se intenta un período superpuesto, entonces se impide confirmarlo. 

CA-04. Dado una asignación histórica, cuando se consulta, entonces se conserva su identificación y vigencia. 

## 23. Referencias cruzadas

CU relacionados: . Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC04-01.puml, carpeta Capitulo_5.

<!-- pdf p.161 -->

![Diagrama/mockup — pág. 161](../../../assets/p161.png)


<!-- pdf p.162 -->
Diagrama de Flujo: CU-BC04-01 — Gestionar Alcance de Datos
