---
titulo: "CU-BC01-06 — Gestionar equipos"
tipo: caso-de-uso
bc: APU-BC01
cu: CU-BC01-06
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 107-114
---
# CU-BC01-06 — Gestionar equipos

## 5.1.4. CU-BC01-06 — Gestionar Equipos

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC01-06|
|2. Nombre|Gestionar Equipos|
|3. BC responsable|APU-BC01 — Estructura Operativa|
|4. Objetivo|Administrar Equipos dentro de la jerarquía, corrigiendo su denominación y<br>estado sin alterar su identidad ni borrar referencias históricas.|
|5. Actor principal|Administrador con autorización de Gestión de Servicios y alcance<br>aplicable.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC05 — Auditoría Funcional|
|7. Vista o proceso|Gestión de Servicios / Estructura Maestra / nivel Equipos / Editar elemento<br>de catálogo / Guardar configuración.|
|8. Disparador|El Usuario accede a Gestión de Servicios y solicita gestionar equipos.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Denominación del elemento y selección de la cadena padre cuando<br>corresponda. Identidad existente para editar o cambiar estado; intención de<br>Guardar configuración o Descartar cambios.|

## 12. Flujo principal

1. El Usuario abre Gestión de Servicios y Estructura Maestra. El sistema muestra la vista únicamente si Seguridad NOVA autoriza su acceso. 

2. El sistema recupera los elementos de Equipo y sus estados; presenta la estructura existente sin modificarla por consulta. 

3. El Usuario selecciona el nivel Equipo. El sistema delimita su lista por la cadena padre: Negocio, Categoría de Proceso y Proceso. 

4. El Usuario solicita incorporar un Equipo e informa su denominación y, cuando tiene correspondencia con SAP, su codigo_origen_sap opcional de hasta 80 caracteres. El sistema identifica el contexto padre seleccionado y conserva el ID interno de NOVA. 

5. El sistema verifica que la denominación esté informada y que el padre requerido pertenezca a la cadena y sea efectivo. No cambia el padre automáticamente. 

6. El sistema comprueba las restricciones de identidad de ms_equipos; evita duplicar la combinación funcional restringida y muestra el elemento incorporado al conjunto en edición. 

7. El Usuario revisa el nombre y el estado de los elementos en edición. El sistema conserva la identidad de los registros existentes. 

8. El Usuario selecciona Guardar configuración. El sistema vuelve a verificar la capacidad para modificar y la coherencia de la estructura.

<!-- pdf p.108 -->
9. BC01 confirma los cambios válidos de ms_equipos. La inactivación conserva sus referencias y no borra información histórica. 

10. BC05 conserva la evidencia del cambio funcional y del Usuario responsable. Una consulta o un descarte no se registra como modificación ejecutada. 

11. El sistema informa que la configuración quedó guardada y actualiza la estructura mostrada. El Usuario permanece en Gestión de Servicios. 

## 13. Subflujos

SF-01. Registrar y revisar un elemento dentro de la cadena padre. 

SF-02. Corregir denominación conservando identidad. 

SF-03. Inactivar o reactivar; guardar o descartar la configuración. 

## 14. Flujos alternos

## FA-01 Modificar denominación

Origen: paso 6. Condición: El Usuario selecciona un elemento existente para corregir su nombre. 

FA-01.1. El sistema carga la denominación actual del Equipo y su identidad. 

FA-01.2. El Usuario corrige el nombre; el sistema valida los datos y conserva el identificador. 

FA-01.3. El sistema incorpora la corrección al conjunto en edición sin crear un elemento nuevo. 

Resultado y retorno: Retorna al paso 7 para revisión y guardado. 

## FA-02 Inactivar o reactivar

Origen: paso 7. Condición: El Usuario cambia el estado propio de un elemento. 

FA-02.1. El sistema conserva la identidad y presenta el estado solicitado. 

FA-02.2. Un padre INACTIVO vuelve no efectivos a sus descendientes sin cambiar físicamente sus estados propios. 

FA-02.3. Reactivar al padre no reactiva un hijo cuyo estado propio continúe INACTIVO. 

Resultado y retorno: Retorna al paso 8 para confirmar la configuración. 

## FA-03 Descartar cambios

Origen: paso 8. Condición: El Usuario elige Descartar cambios en lugar de guardar. 

FA-03.1. El sistema retira del conjunto en edición las modificaciones no confirmadas. 

FA-03.2. La vista recupera la configuración previamente guardada. 

FA-03.3. El sistema informa el descarte sin borrar registros previamente confirmados. 

Resultado y retorno: Finaliza sin ejecutar los pasos 9 y 10.

<!-- pdf p.109 -->
## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 8. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Dato o padre requerido ausente

Origen: paso 5. Condición: Falta denominación o la cadena padre requerida. 

FE-02.1. El sistema identifica el dato o selector incompleto e impide confirmar el elemento. Conserva lo informado para corregir. 

FE-02.2. Retorna al paso 4. 

## FE-03 Duplicidad o relación incoherente

Origen: paso 6. Condición: La identidad funcional restringida existe o el padre no es efectivo. 

FE-03.1. El sistema informa el elemento incompatible y no agrega una nueva relación inválida. 

FE-03.2. Retorna al paso 3 o 4 para elegir contexto o corregir denominación. 

## FE-04 Operación no confirmada

Origen: paso 9. Condición: No se obtiene confirmación de guardar la configuración. 

FE-04.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-04.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

La identidad no cambia por corregir el texto. 

Sede no es padre de Categoría de Proceso. 

El estado propio y la efectividad por padres son conceptos distintos. 

Las bajas de maestros conservan información histórica. 

## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Éxito — Cambio<br>confirmado<br>correctamente|Informar el registro o actualización<br>completados y actualizar la información<br>visible del contexto.|Mantener el contexto y<br>permitir continuar con las<br>acciones autorizadas.|
|Error o bloqueo — La<br>acción o los datos|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al|Finaliza la acción<br>intentada; permite|

<!-- pdf p.110 -->
|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|solicitados ya no están<br>autorizados.|alcance y comunica la restricción<br>funcional.|seleccionar un contexto<br>autorizado.|
|Error o bloqueo — Falta<br>denominación o la<br>cadena padre<br>requerida.|El sistema identifica el dato o selector<br>incompleto e impide confirmar el elemento.<br>Conserva lo informado para corregir.|Retorna al paso 4.|
|Error o bloqueo — La<br>identidad funcional<br>restringida existe o el<br>padre no es efectivo.|El sistema informa el elemento<br>incompatible y no agrega una nueva<br>relación inválida.|Retorna al paso 3 o 4 para<br>elegir contexto o corregir<br>denominación.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de guardar la<br>configuración.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

## 18. Postcondiciones

Exitosa: La configuración válida queda guardada bajo la identidad del elemento o asignación correspondiente y conserva su trazabilidad histórica. La vista presenta el conjunto confirmado. 

No exitosa: La configuración inválida o descartada no reemplaza al conjunto confirmado. Se conservan identidades y referencias existentes; el sistema no comunica éxito sin confirmación. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|ms_equipos · BC01|Consultar / registrar /<br>modificar / inactivar /<br>reactivar|Administrar la identidad y el estado propio<br>del elemento confirmado.|
|ms_negocios · BC01|Consultar / validar|Seleccionar y comprobar la cadena padre,<br>sin modificarla al administrar otro nivel.|
|ms_categorias_proceso ·<br>BC01|Consultar / validar|Seleccionar y comprobar la cadena padre,<br>sin modificarla al administrar otro nivel.|
|ms_procesos · BC01|Consultar / validar|Seleccionar y comprobar la cadena padre,<br>sin modificarla al administrar otro nivel.|
|cat_estados · BC01|Consultar|Interpretar ACTIVO e INACTIVO.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia<br>funcional|Agrupar el cambio funcional confirmado.|
|h_eventos_auditoria ·<br>BC05|Registrar evidencia<br>funcional|Identificar el elemento o atributo cambiado.|

## 20. Salidas

Configuración confirmada y actualizada en la vista, con las identidades conservadas. 

Evidencia funcional de los cambios efectivamente confirmados; datos de edición conservados para corrección cuando corresponda.

<!-- pdf p.111 -->
## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-001|La jerarquía operativa es Negocio → Categoría de Proceso → Proceso →<br>Equipo.|
|RN-002|Sede se relaciona con Negocio y no constituye padre de Categoría.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-028|Un elemento INACTIVO no está disponible para nuevas operaciones, pero<br>conserva histórico.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|

## 22. Criterios de aceptación

CA-01. Dado un elemento existente, cuando se corrige su denominación y se guarda, entonces conserva su identidad y muestra el nombre actualizado. 

CA-02. Dado un padre INACTIVO, cuando se consulta la disponibilidad de sus descendientes, entonces no se ofrecen como efectivos para nuevas operaciones. 

CA-03. Dado un hijo INACTIVO, cuando se reactiva su padre, entonces el hijo conserva su estado INACTIVO. 

CA-04. Dado cambios sin confirmar, cuando se descartan, entonces la configuración confirmada anterior permanece. 

CA-05. Dado datos requeridos incompletos, cuando se intenta guardar, entonces se identifica el dato faltante sin confirmar la alta. 

## 23. Referencias cruzadas

CU relacionados: CU-BC01-08, CU-BC05-02. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC01-06.puml, carpeta Capitulo_5.

<!-- pdf p.112 -->

![Diagrama/mockup — pág. 112](../../../assets/p112.png)


<!-- pdf p.113 -->
## Diagrama de Flujo: CU-BC01-06 — Gestionar Equipos
![Diagrama/mockup — pág. 113](../../../assets/p113.png)


<!-- pdf p.114 -->
