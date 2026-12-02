---
titulo: "CU-BC01-08 — Consultar catalogo consolidado"
tipo: caso-de-uso
bc: APU-BC01
cu: CU-BC01-08
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 114-118
---
# CU-BC01-08 — Consultar catalogo consolidado

## 5.1.5. CU-BC01-08 — Consultar Catálogo Consolidado

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC01-08|
|2. Nombre|Consultar Catálogo Consolidado|
|3. BC responsable|APU-BC01 — Estructura Operativa|
|4. Objetivo|Consultar la estructura confirmada y filtrar sus relaciones para identificar<br>Negocio, Categoría, Proceso, Equipo, Tipo presentado y disponibilidad.|
|5. Actor principal|Administrador con autorización de consulta de Gestión de Servicios.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; componentes de consulta del<br>contexto.|
|7. Vista o proceso|Gestión de Servicios / Catálogo Consolidado.|
|8. Disparador|El Usuario accede a Gestión de Servicios y solicita consultar catálogo<br>consolidado.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Selecciones de filtros Negocio, Categoría, Proceso, Equipo y Tipo de<br>Formulario; pueden seleccionarse varios valores cuando lo permite la vista.|

## 12. Flujo principal

1. El Usuario accede a Gestión de Servicios y selecciona Catálogo Consolidado. El sistema comprueba la autorización de consulta. 

2. El sistema recupera la estructura confirmada y muestra las relaciones entre Negocio, Categoría, Proceso y Equipo, con su estado. 

3. El Usuario selecciona los filtros disponibles del catálogo. El sistema restringe las opciones dependientes a las relaciones existentes. 

4. El sistema presenta las coincidencias y el contexto de cada fila. No crea relaciones por mostrar conjuntamente denominaciones. 

5. El Usuario revisa los elementos y sus estados. El sistema diferencia un elemento INACTIVO de un elemento no efectivo por su cadena padre. 

6. El Usuario cambia o limpia filtros. El sistema vuelve a presentar el conjunto autorizado sin alterar los maestros. 

## 13. Subflujos

SF-01. Sin coincidencias 

## 14. Flujos alternos

## FA-01 Sin coincidencias

Origen: paso 4. Condición: Los filtros no recuperan elementos. 

FA-01.1. El sistema muestra ausencia de coincidencias. 

FA-01.2. Conserva las selecciones para que el Usuario las modifique.

<!-- pdf p.115 -->
Resultado y retorno: Retorna al paso 3. 

## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 1. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Operación no confirmada

Origen: paso 2. Condición: No se obtiene confirmación de consultar el catálogo. 

FE-02.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. Cuando el resultado de un guardado es incierto, se recupera su situación antes de repetirlo. 

FE-02.2. Reintento de la misma operación después de comprobar su situación; sin crear otra identidad. 

## 16. Reglas de validación

La consulta utiliza configuración confirmada. 

El catálogo no asigna Tipos de Formulario directamente a Proceso. 

## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Error o bloqueo — La<br>acción o los datos<br>solicitados ya no están<br>autorizados.|El sistema impide la acción, no confirma<br>cambios ni presenta datos ajenos al<br>alcance y comunica la restricción<br>funcional.|Finaliza la acción<br>intentada; permite<br>seleccionar un contexto<br>autorizado.|
|Error o bloqueo — No<br>se obtiene confirmación<br>de consultar el<br>catálogo.|El sistema informa que no pudo completar<br>la operación y no muestra éxito. Conserva<br>el contexto. Cuando el resultado de un<br>guardado es incierto, se recupera su<br>situación antes de repetirlo.|Reintento de la misma<br>operación después de<br>comprobar su situación;<br>sin crear otra identidad.|

## 18. Postcondiciones

Exitosa: La información del criterio autorizado queda disponible para consulta o descarga cuando corresponda. Inspecciones, Respuestas, configuración y evidencia consultadas permanecen sin cambios por la lectura. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**<br>ms_negocios · BC01|**Operación funcional**<br>Consultar|**Participación**<br>Identificar Negocios del conjunto.|
|---|---|---|

<!-- pdf p.116 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|ms_categorias_proceso ·<br>BC01|Consultar|Agrupar por Negocio.|
|ms_procesos · BC01|Consultar|Mostrar pertenencia a Categoría.|
|ms_equipos · BC01|Consultar|Mostrar el nivel operativo.|
|cat_tipos_formulario ·<br>BC01|Consultar|Presentar Tipos del catálogo transversal<br>sin relacionarlos estructuralmente a<br>Proceso.|
|cat_estados · BC01|Consultar|Interpretar estado propio y disponibilidad<br>efectiva.|

## 20. Salidas

Conjunto consultado o estado sin datos correspondiente al criterio autorizado. 

Contexto, descripciones y valores de los registros recuperados; archivo filtrado cuando la función incluye exportación. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-001|La jerarquía operativa es Negocio → Categoría de Proceso → Proceso →<br>Equipo.|
|RN-004|Los Tipos de Formulario constituyen un catálogo transversal.|
|RN-036|No debe existir una relación estructural directa Proceso → Tipo de<br>Formulario; el Tipo de Formulario permanece como catálogo transversal.|

## 22. Criterios de aceptación

CA-01. Dado una estructura guardada, cuando se consulta el catálogo, entonces muestra sus relaciones sin modificarlas. 

CA-02. Dado filtros sin coincidencias, cuando se consulta, entonces se presenta estado vacío y se conservan filtros. 

## 23. Referencias cruzadas

CU relacionados: . Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC01-08.puml, carpeta Capitulo_5.

<!-- pdf p.117 -->

![Diagrama/mockup — pág. 117](../../../assets/p117.png)


<!-- pdf p.118 -->
Diagrama de Flujo: CU-BC01-08 — Consultar Catálogo Consolidado
