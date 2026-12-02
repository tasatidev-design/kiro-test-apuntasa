---
titulo: "CU-BC01-06 — Gestionar equipos"
tipo: caso-de-uso
bc: APU-BC01
cu: CU-BC01-06
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 131-139
---
# CU-BC01-06 — Gestionar equipos

## 5.1.4. CU-BC01-06 — Gestionar Equipos

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC01-06|
|2. Nombre|Gestionar Equipos|
|3. BC responsable|APU-BC01 — Estructura Operativa|
|4. Objetivo|Administrar Equipos dentro de la jerarquía, corrigiendo su denominación y<br>estado sin alterar su identidad ni borrar referencias históricas.|
|5. Actor principal|Administrador de APUNTASA con permiso efectivo para la acción y<br>acceso integral al módulo.|

<!-- pdf p.132 -->
|**Elemento**|**Definición**|
|---|---|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC05 — Auditoría Funcional|
|7. Vista o proceso|Gestión de Servicios / Estructura Operativa / nivel Equipos / Editar<br>elemento de catálogo / Guardar configuración.|
|8. Disparador|El Administrador abre Gestión de Servicios en el nivel Equipos y selecciona<br>incorporar un elemento del catálogo corporativo, renombrarlo o cambiar su<br>estado.|
|9. Precondiciones|Administrador autenticado con SERVICIOS_CONSULTAR para<br>consultar y SERVICIOS_ADMINISTRAR para incorporar, renombrar<br>o cambiar estado. Conserva acceso integral al módulo; el alta<br>comprueba el origen o padre requerido, y los estados y<br>asignaciones se rigen por RN-028 y RN-047.|
|10. Autorizaciones y<br>alcance|Capacidades por acción: SERVICIOS_CONSULTAR,<br>SERVICIOS_ADMINISTRAR. Se aplican los roles de 5.0.1. El<br>Administrador de APUNTASA accede a todos los Negocios y Sedes<br>habilitados sin asignación individual de alcance; la edición no<br>cambia relaciones padre.|
|11. Entradas y datos<br>requeridos|Para incorporar: nombre obligatorio y Proceso padre existente de la<br>cadena seleccionada. Para editar: ID existente y cambio de nombre o<br>estado solicitado. El padre guardado no se modifica; Guardar configuración<br>confirma y Descartar cambios conserva lo persistido.|

**_12. Flujo principal — FP-01_** 

1. El Usuario abre Gestión de Servicios y Estructura Operativa. El sistema muestra la vista únicamente si Seguridad NOVA autoriza su acceso. 

2. El sistema recupera los elementos de Equipo y sus estados; presenta la estructura existente sin modificarla por consulta. 

3. El Usuario selecciona el nivel Equipo. El sistema delimita su lista por la cadena padre: Negocio, Categoría de Proceso y Proceso. 

4. El Usuario incorpora un Equipo con denominación y contexto padre seleccionado. El sistema genera su ID interno. El Equipo representa una agrupación funcional local, sin código SAP ni integración automática con activos físicos. 

5. El sistema verifica que la denominación esté informada y que el padre requerido pertenezca a la cadena y sea efectivo. No cambia el padre automáticamente. 

6. El sistema comprueba las restricciones de identidad de ms_equipos; evita duplicar la combinación funcional restringida y muestra el elemento incorporado al conjunto en edición. 

7. El Usuario revisa el nombre y el estado de los elementos en edición. El sistema conserva la identidad de los registros existentes. 

8. El Usuario selecciona Guardar configuración. El sistema vuelve a verificar la capacidad para modificar y la coherencia de la estructura. 

9. BC01 confirma los cambios válidos de ms_equipos. La inactivación conserva sus referencias y no borra información histórica. 

10. BC05 conserva la evidencia del cambio funcional y del Usuario responsable. Una consulta o un descarte no se registra como modificación ejecutada.

<!-- pdf p.133 -->
11. El sistema informa que la configuración quedó guardada y actualiza la estructura mostrada. El Usuario permanece en Gestión de Servicios. 

## 13. Subflujos

SF-01. Registrar y revisar un elemento dentro de la cadena padre. 

Se ejecutan los pasos 4 a 7 de FP-01 para incorporar y revisar el elemento antes de Guardar. 

SF-02. Corregir denominación conservando identidad. 

Se ejecuta FA-01 y se retorna a la revisión del paso 7 de FP-01. 

SF-03. Inactivar o reactivar; guardar o descartar la configuración. 

El cambio de estado sigue FA-02; el descarte sigue FA-03. Guardar continúa con los pasos 8 a 11 de FP-01. 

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

FA-02.2. Si existen descendientes estructurales activos, se rechaza la inactivación con MSG-081 y se conservan todos los estados. Sin descendientes activos se inactiva únicamente el elemento seleccionado; no se ejecuta cascada. 

FA-02.3. Reactivar exige todos los ancestros activos y comprobar unicidad; no reactiva hijos automáticamente. 

Resultado y retorno: Retorna al paso 8 para confirmar la configuración. 

## FA-03 Descartar cambios

Origen: paso 8. Condición: El Usuario elige Descartar cambios en lugar de guardar. 

FA-03.1. El sistema retira del conjunto en edición las modificaciones no confirmadas. 

FA-03.2. La vista recupera la configuración previamente guardada. 

FA-03.3. El sistema informa el descarte sin borrar registros previamente confirmados. 

Resultado y retorno: Finaliza sin ejecutar los pasos 9 y 10.

<!-- pdf p.134 -->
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

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-001|FP-01, SF-01, RN-001|
|MSG-002|SF-03, FA-03|
|MSG-003|FE-01, RN-020, RS-003, RN-<br>SEG-001, RN-SEG-002|
|MSG-004|FE-02|
|MSG-005|FE-03|

<!-- pdf p.135 -->
|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-006|FE-04|
|MSG-<br>061|Criterios de aceptación del<br>caso de uso|
|MSG-<br>062|Criterios de aceptación del<br>caso de uso|
|MSG-<br>063|Criterios de aceptación del<br>caso de uso|
|MSG-<br>055|Criterios de aceptación del<br>caso de uso|

Parámetros de mensajes: {nombre del campo} es la etiqueta visible del campo; {longitud máxima} es su longitud declarada en el capítulo 6. {nivel requerido} es Negocio, Categoría de Proceso o Proceso según el selector padre de la operación. Un error señala el campo o selector, conserva la entrada y no confirma la operación rechazada. 

## 18. Postcondiciones

Exitosa: La configuración válida queda guardada bajo la identidad del elemento o asignación correspondiente y conserva su trazabilidad histórica. La vista presenta el conjunto confirmado. 

No exitosa: La configuración inválida o descartada no reemplaza al conjunto confirmado. Se conservan identidades y referencias existentes; el sistema no comunica éxito sin confirmación. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|ms_equipos · BC01|Consultar / registrar /<br>modificar / inactivar /<br>reactivar|Administrar la identidad y el estado propio<br>del elemento confirmado.|
|cat_negocios · BC01|Consultar / validar|Seleccionar y comprobar la cadena padre,<br>sin modificarla al administrar otro nivel.|
|ms_categorias_proceso ·<br>BC01|Consultar / validar|Seleccionar y comprobar la cadena padre,<br>sin modificarla al administrar otro nivel.|
|ms_procesos · BC01|Consultar / validar|Seleccionar y comprobar la cadena padre,<br>sin modificarla al administrar otro nivel.|
|cat_estados · BC01|Consultar|Interpretar ACTIVO e INACTIVO.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia<br>funcional|Agrupar el cambio funcional confirmado.|
|h_eventos_auditoria ·<br>BC05|Registrar evidencia<br>funcional|Identificar el elemento o atributo cambiado.|

## 20. Salidas

Configuración confirmada y actualizada en la vista, con las identidades conservadas. 

Evidencia funcional de los cambios efectivamente confirmados; datos de edición conservados para corrección cuando corresponda. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-001|La jerarquía operativa es Negocio → Categoría de Proceso → Proceso →<br>Equipo.|

<!-- pdf p.136 -->
|**ID**|**Aplicación**|
|---|---|
|RN-002|Sede se relaciona con Negocio y no constituye padre de Categoría.|
|RN-020|Seguridad NOVA determina capacidades; APUNTASA determina alcance de<br>datos.|
|RN-028|Aplicación local de RN-028: ejecutar la condición de la Matriz Consolidada de<br>Reglas y comprobar sus criterios de aceptación en este CU.|
|RS-003|El backend debe revalidar permisos y alcance; ocultar controles en frontend<br>no es suficiente.|
|RN-047|Aplicar la definición íntegra de RN-047 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|
|RN-050|Aplicación local de RN-050 definida en 7.1 y concretada en los criterios de<br>este CU.|

## 22. Criterios de aceptación

CA-BC01-06-001 [FP-01, SF-01, RN-001]: Dado el Administrador con 

SERVICIOS_ADMINISTRAR y un nombre de Equipo no utilizado en el mismo Proceso y un Proceso ACTIVO, cuando confirma Guardar configuración, entonces se incorpora un Equipo con su identidad propia y se actualiza la estructura después de la confirmación. Mensaje MSG-001 en la vista de la operación: «Configuración guardada correctamente.». 

CA-BC01-06-002 [SF-02, FA-01, RN-050]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Equipo existente, cuando el Administrador corrige su nombre y confirma Guardar configuración, entonces se muestra el nuevo nombre en la misma identidad y con las mismas relaciones después del guardado. Mensaje MSG-001 en la vista de la operación: «Configuración guardada correctamente.». 

CA-BC01-06-003 [FA-02, RN-028]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Equipo activo sin descendientes estructurales activos, cuando confirma su inactivación, entonces inactiva solo ese elemento y conserva identidad e histórico, sin cascada. 

CA-BC01-06-004 [FA-02, RN-028]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Equipo con algún descendiente estructural activo, cuando solicita inactivarlo, entonces rechaza la operación sin cambiar estados y muestra MSG-081. Mensaje MSG-081: «Inactiva primero los descendientes activos de la estructura.». 

CA-BC01-06-005 [FA-02, RN-028]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Equipo inactivo que cumple unicidad y cuyos ancestros están activos, cuando confirma reactivarlo, entonces activa solo ese elemento sin reactivar descendientes. 

CA-BC01-06-006 [SF-03, FA-03]: Dado el Administrador con SERVICIOS_ADMINISTRAR y una configuración con cambios sin guardar, cuando el Administrador confirma Descartar cambios, entonces la vista recupera el conjunto previamente confirmado sin modificar los registros persistidos. Mensaje MSG-002 en la vista de la operación: «¿Deseas descartar los cambios sin guardar?». 

CA-BC01-06-007 [FA-03]: Dado el Administrador con SERVICIOS_ADMINISTRAR y el diálogo de descarte abierto, cuando el Administrador decide continuar editando, entonces se conservan los cambios locales sin ejecutar el descarte. Mensaje MSG-002 en la vista de la operación: «¿Deseas descartar los cambios sin guardar?».

<!-- pdf p.137 -->
CA-BC01-06-008 [FE-01, RN-020, RS-003, RN-SEG-001, RN-SEG-002]: Dado un Usuario sin SERVICIOS_ADMINISTRAR efectivo, cuando solicita guardar incluso mediante una llamada directa, entonces el servidor rechaza la modificación en ese intento. Mensaje MSG003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-BC01-06-009 [FE-02]: Dado el Administrador con SERVICIOS_ADMINISTRAR y el nombre de Equipo vacío, cuando se solicita guardar, entonces el campo nombre queda señalado sin confirmar el alta. Mensaje MSG-004 en la vista de la operación debajo del campo afectado: «Ingresa el nombre del elemento.». 

CA-BC01-06-010 [FE-02, FE-03, RN-001]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Equipo sin Proceso seleccionado, cuando solicita Guardar, entonces se señala el selector del nivel requerido y no se confirma el alta; se conserva la entrada. Mensaje MSG-061 en la vista de la operación: «Selecciona {nivel requerido} para continuar.». 

CA-BC01-06-010-B [FE-02, FE-03, RN-001]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Equipo cuyo Proceso seleccionado ya no existe, cuando solicita Guardar, entonces se rechaza el alta y se conserva la entrada para actualizar la selección. Mensaje MSG-062 en la vista de la operación: «El elemento seleccionado ya no está disponible. Actualiza la selección.». 

CA-BC01-06-010-C [FE-02, FE-03, RN-001]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Equipo cuyo padre está inactivo, cuando solicita confirmar una nueva operación, entonces se impide la operación y se conserva la configuración anterior. Mensaje MSG-063 en la vista de la operación: «El contexto seleccionado está inactivo y no permite esta operación.». 

CA-BC01-06-011 [FE-03]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Equipo cuyo nombre ya existe en el mismo Proceso, cuando se intenta confirmar otro registro con ese nombre, entonces el sistema rechaza el duplicado sin crear otra identidad. Mensaje MSG-005 en la vista de la operación debajo del campo afectado: «Ya existe un elemento con ese nombre en el contexto seleccionado.». 

CA-BC01-06-012 [FE-02, 6.2.1.7]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un nombre de Equipo de más de 120 caracteres, cuando solicita Guardar, entonces se señala el campo que supera su longitud documentada, se conserva la entrada y no se confirma la operación. Mensaje MSG-055 en la vista de la operación: «El campo {nombre del campo} admite como máximo {longitud máxima} caracteres.». 

CA-BC01-06-013 [FE-04]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un Guardado cuya confirmación no se conoce, cuando se recibe la falta de confirmación, entonces la interfaz conserva el contexto sin mostrar éxito y exige verificar el resultado antes de repetir la misma operación. Mensaje MSG-006 en la vista de la operación debajo del campo afectado: «No se pudo confirmar el guardado. Verifica su situación antes de reintentar.». 

CA-BC01-06-014 [RN-002, RN-001]: Dado el Administrador en la selección de la cadena padre, cuando prepara un Equipo, entonces la cadena conserva Negocio → Categoría de Proceso → Proceso → Equipo y no utiliza Sede como padre de Categoría.

<!-- pdf p.138 -->
CA-BC01-06-015 [5.0.6, RNF-005]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un cambio confirmado de Equipo, cuando se consulta su evidencia, entonces se recuperan actor, instante, objeto y valores anterior/nuevo asociados al mismo cambio. 

## Cobertura

CA-BC01-06-016 [RN-047]: Dado el Administrador con SERVICIOS_ADMINISTRAR y un elemento guardado de este nivel, aun sin Resultados, cuando intenta cambiar su padre estructural, entonces rechaza la reasignación, conserva identidad y relaciones y muestra MSG-082. Mensaje MSG-082: «No se puede cambiar la asignación de un elemento guardado. Inactívalo y crea otro en el contexto correcto.». 

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-BC01-06-001|
|SF-01 — Registrar y revisar un<br>elemento dentro de la cadena padre|CA-BC01-06-001|
|SF-02 — Corregir denominación<br>conservando identidad|CA-BC01-06-002|
|SF-03 — Inactivar o reactivar; guardar<br>o descartar la configuración|CA-BC01-06-003; CA-BC01-06-006|
|FA-01 — Modificar denominación|CA-BC01-06-002|
|FA-02 — Inactivar o reactivar|CA-BC01-06-003; CA-BC01-06-004; CA-BC01-06-005|
|FA-03 — Descartar cambios|CA-BC01-06-006; CA-BC01-06-007|
|FE-01 — Autorización o alcance no<br>vigente|CA-BC01-06-008|
|FE-02 — Dato o padre requerido<br>ausente|CA-BC01-06-009; CA-BC01-06-010, CA-BC01-06-010-B, CA-<br>BC01-06-010-C; CA-BC01-06-012|
|FE-03 — Duplicidad o relación<br>incoherente|CA-BC01-06-010, CA-BC01-06-010-B, CA-BC01-06-010-C; CA-<br>BC01-06-011|
|FE-04 — Operación no confirmada|CA-BC01-06-013|
|5.0.6|CA-BC01-06-015|
|6.2.1.7|CA-BC01-06-012|
|RN-001|CA-BC01-06-001; CA-BC01-06-010; CA-BC01-06-010-B; CA-<br>BC01-06-010-C; CA-BC01-06-014|
|RN-002|CA-BC01-06-014|
|RN-020|CA-BC01-06-008|
|RN-028|CA-BC01-06-003; CA-BC01-06-004; CA-BC01-06-005|
|RN-033|CA-BC01-08-006|
|RN-034|CA-BC01-08-006|
|RN-SEG-001|CA-BC01-06-008|
|RN-SEG-002|CA-BC01-06-008|
|RNF-005|CA-BC01-06-015|
|RS-003|CA-BC01-06-008|
|RN-050|CA-BC01-06-002|
|RN-DAT-001|CA-BC01-08-006|
|RN-047|CA-BC01-06-016|

<!-- pdf p.139 -->
## 23. Referencias cruzadas

CU relacionados: CU-BC01-08, CU-BC05-02. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de Flujo: CU-BC01-06 — Gestionar Equipos 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Nombre requerido|Mantener edición y señalar el campo.|
|Nombre duplicado|No crear otro maestro.|
|Cambio confirmado|Actualizar la estructura y conservar evidencia del cambio.|
|Cancelación de edición|Continuar editando conserva entradas; confirmar descarta solo la edición local.|
|Resultado incierto|Recuperar la misma operación sin duplicarla.|
