---
titulo: "CU-BC01-08 — Consultar catalogo consolidado"
tipo: caso-de-uso
bc: APU-BC01
cu: CU-BC01-08
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 139-143
---
# CU-BC01-08 — Consultar catalogo consolidado

|**5.1.5. CU-BC01-08**|**— Consultar Catálogo Consolidado**|
|---|---|
|**Elemento**|**Definición**|
|1. Código único|CU-BC01-08|
|2. Nombre|Consultar Catálogo Consolidado|
|3. BC responsable|APU-BC01 — Estructura Operativa|
|4. Objetivo|Consultar la estructura confirmada y filtrar sus relaciones para identificar<br>Negocio, Categoría, Proceso, Equipo, Tipo presentado y disponibilidad.|
|5. Actor principal|Administrador de APUNTASA con permiso efectivo para la acción y<br>acceso integral al módulo.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; componentes de consulta del<br>contexto.|
|7. Vista o proceso|Gestión de Servicios / Catálogo Consolidado.|
|8. Disparador|El Usuario abre Gestión de Servicios en Catálogo Consolidado y consulta<br>las relaciones entre Negocio, Categoría, Proceso, Equipo y Tipo.|
|9. Precondiciones|Administrador autenticado con SERVICIOS_CONSULTAR. Consulta<br>las relaciones existentes del módulo mediante los filtros Negocio,<br>Categoría, Proceso, Equipo y Tipo; no crea ni modifica maestros.|
|10. Autorizaciones y<br>alcance|Capacidades por acción: SERVICIOS_CONSULTAR. Se aplican los<br>roles de 5.0.1. El Administrador de APUNTASA accede a todos los<br>Negocios y Sedes habilitados sin asignación individual de alcance;<br>la edición no cambia relaciones padre.|
|11. Entradas y datos<br>requeridos|Los filtros Negocio, Categoría, Proceso, Equipo y Tipo de Formulario<br>permiten seleccionar uno o varios valores. Dentro de un mismo filtro se<br>incluyen las coincidencias con cualquiera de los valores seleccionados;<br>entre filtros se aplican conjuntamente las condiciones. El resultado muestra<br>exclusivamente relaciones existentes, sin generar combinaciones entre<br>elementos no relacionados. Un filtro sin selección no restringe el conjunto<br>consultado. Limpiar filtros elimina las selecciones y vuelve a mostrar el<br>conjunto autorizado.|

**_12. Flujo principal — FP-01_** 

1. El Usuario accede a Gestión de Servicios y selecciona Catálogo Consolidado. El sistema comprueba la autorización de consulta.

<!-- pdf p.140 -->
2. El sistema recupera la estructura confirmada y muestra las relaciones entre Negocio, Categoría, Proceso y Equipo, con su estado. 

3. El Usuario selecciona uno o varios valores en Negocio, Categoría, Proceso, Equipo y Tipo de Formulario. El sistema incluye cualquiera de los valores del mismo filtro y exige conjuntamente los filtros informados, respetando exclusivamente relaciones existentes. Un filtro sin selección no restringe el conjunto autorizado. 

4. El sistema presenta las coincidencias y el contexto de cada fila. No crea relaciones por mostrar conjuntamente denominaciones. 

5. El Usuario revisa los elementos y sus estados. El sistema diferencia un elemento INACTIVO de un elemento no efectivo por su cadena padre. 

6. El Usuario cambia o limpia filtros. Limpiar filtros elimina todas las selecciones y vuelve a presentar el conjunto autorizado sin alterar los maestros. 

## 13. Subflujos

SF-01. Sin coincidencias 

Se ejecuta FA-01 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

## 14. Flujos alternos

## FA-01 Sin coincidencias

Origen: paso 4. Condición: Los filtros no recuperan elementos. 

FA-01.1. El sistema muestra ausencia de coincidencias. 

FA-01.2. Conserva las selecciones para que el Usuario las modifique. 

Resultado y retorno: Retorna al paso 3. 

## 15. Flujos de excepción

## FE-01 Autorización o alcance no vigente

Origen: paso 1. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Operación no confirmada

Origen: paso 2. Condición: No se obtiene confirmación de consultar el catálogo. 

FE-02.1. El sistema informa que no pudo completar la operación y no muestra éxito. Conserva el contexto. El reintento repite la consultacon los filtros conservados y no ejecuta una escritura operativa. 

FE-02.2. Reintentar la consulta con los mismos filtros; sin crear ni modificar entidades de negocio. 

## 16. Reglas de validación

La consulta utiliza configuración confirmada.

<!-- pdf p.141 -->
El catálogo no asigna Tipos de Formulario directamente a Proceso. 

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-007|SF-01, FA-01|
|MSG-003|FE-01, RN-020, RS-003|
|MSG-008|FE-02|

## 18. Postcondiciones

Exitosa: Se presentan las relaciones existentes que cumplen los filtros de catálogo; maestros y relaciones permanecen sin cambios. 

No exitosa: No se entrega un resultado de otro criterio ni se amplía el alcance. Se conserva el contexto para corregir o reintentar la consulta; no se modifican los registros operativos. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|cat_negocios · BC01|Consultar|Identificar Negocios del conjunto.|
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
|RN-044|Aplicar la definición íntegra de RN-044 en la Matriz Consolidada de Reglas y<br>sus criterios de aceptación.|

## 22. Criterios de aceptación

CA-BC01-08-001 [FP-01, RN-001, RN-002]: Dado el Administrador con SERVICIOS_CONSULTAR y relaciones maestras guardadas, cuando abre Catálogo Consolidado y consulta, entonces la vista presenta las relaciones existentes de Negocio, Sede y cadena Categoría–Proceso–Equipo sin modificarlas.

<!-- pdf p.142 -->
CA-BC01-08-002 [SF-01, FA-01]: Dado el Administrador con SERVICIOS_ADMINISTRAR y filtros que no corresponden a elementos existentes, cuando se ejecuta la consulta, entonces la vista conserva filtros y presenta el conjunto vacío. Mensaje MSG-007 en la vista de la operación: «No hay elementos que coincidan con los filtros.». 

CA-BC01-08-003 [FE-01, RN-020, RS-003]: Dado un Usuario sin SERVICIOS_CONSULTAR, cuando solicita acceder al catálogo, entonces se rechaza la lectura sin entregar los elementos. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-BC01-08-004 [FE-02]: Dado el Administrador con una consulta no completada, cuando reintenta consultar, entonces la interfaz conserva los filtros y comunica el fallo sin modificar maestros. Mensaje MSG-008 en la vista de la operación debajo del campo afectado: «No se pudo completar la consulta del catálogo.». 

CA-BC01-08-005 [RN-003, RN-004, RN-019, RN-036, RS-016]: Dado el Administrador con SERVICIOS_ADMINISTRAR y el catálogo transversal de Tipos de Formulario, cuando se consulta sin seleccionar un Proceso, entonces se mantienen disponibles CTP, CTQ, Pruebas y Reg. PROD. sin exigir una relación estructural Proceso–Tipo. 

CA-BC01-08-006 [RN-033, RN-034, RN-DAT-001]: Dado el Administrador con SERVICIOS_ADMINISTRAR y denominaciones compuestas de equipos y tipos y una referencia al nivel operativo Equipo, cuando se consulta el catálogo, entonces se presentan las entidades y relaciones registradas sin crear ms_subproceso ni nuevas relaciones por dividir el texto de un nombre con barra. 

CA-BC01-08-007 [FP-01]: Dado el Administrador con SERVICIOS_CONSULTAR y relaciones maestras existentes, cuando selecciona varios valores en uno o más filtros del Catálogo Consolidado, entonces el resultado incluye cualquiera de los valores de un mismo filtro y cumple conjuntamente los filtros informados, sin generar relaciones inexistentes; los filtros vacíos no restringen el conjunto autorizado. 

CA-BC01-08-008 [FP-01]: Dado el Administrador con SERVICIOS_CONSULTAR y filtros del Catálogo con selecciones informadas, cuando selecciona Limpiar filtros, entonces se eliminan las selecciones de los cinco filtros y se presenta el conjunto autorizado sin modificar las relaciones maestras. 

## Cobertura

CA-BC01-08-010 [RN-044]: Dado el Administrador con RESULTADOS_CONSULTAR y una Sede retirada por TI del contexto del módulo, cuando Ingreso de Resultados solicita sus opciones de Sede al contexto de Estructura Operativa, entonces excluye la Sede retirada y conserva los datos. Es una condición del catálogo consumido: no agrega un selector de Sede a la vista Catálogo Consolidado; sus efectos en Reportes y Gráficos se concretan en CA-CD-06-020 y CA-CD-07-022. 

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-BC01-08-001; CA-BC01-08-007; CA-BC01-08-008|
|SF-01 — Sin coincidencias|CA-BC01-08-002|
|FA-01 — Sin coincidencias|CA-BC01-08-002|
|FE-01 — Autorización o alcance no<br>vigente|CA-BC01-08-003|

<!-- pdf p.143 -->
|**Flujo o regla**|**Criterios**|
|---|---|
|FE-02 — Operación no confirmada|CA-BC01-08-004|
|RN-001|CA-BC01-08-001|
|RN-002|CA-BC01-08-001|
|RN-003|CA-BC01-08-005|
|RN-004|CA-BC01-08-005|
|RN-019|CA-BC01-08-005|
|RN-020|CA-BC01-08-003|
|RN-033|CA-BC01-08-006|
|RN-034|CA-BC01-08-006|
|RN-036|CA-BC01-08-005|
|RN-DAT-001|CA-BC01-08-006|
|RS-003|CA-BC01-08-003|
|RS-016|CA-BC01-08-005|
|RN-044|CA-BC01-08-010|

## 23. Referencias cruzadas

CU relacionados: CU-BC04-01. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de Flujo: CU-BC01-08 — Consultar Catálogo Consolidado 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Consulta vacía|Mantener filtros sin modificar maestros.|
|Consulta fallida|Permitir reintento de lectura.|
