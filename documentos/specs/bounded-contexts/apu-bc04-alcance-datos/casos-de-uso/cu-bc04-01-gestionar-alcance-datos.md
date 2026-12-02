---
titulo: "CU-BC04-01 — Gestionar alcance datos"
tipo: caso-de-uso
bc: APU-BC04
cu: CU-BC04-01
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 185-193
---
# CU-BC04-01 — Gestionar alcance datos

## 5.4.1. CU-BC04-01 — Gestionar Alcance de Datos

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC04-01|
|2. Nombre|Gestionar Alcance de Datos|
|3. BC responsable|APU-BC04 — Alcance Datos|
|4. Objetivo|Consultar y configurar las combinaciones de datos que un Usuario NOVA<br>existente puede utilizar, conservando vigencias válidas y sin administrar<br>sus capacidades.|
|5. Actor principal|Administrador de APUNTASA con permiso efectivo para la acción y<br>acceso integral al módulo.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC01 — Estructura<br>Operativa; APU-BC05 — Auditoría Funcional|
|7. Vista o proceso|Configurar Accesos / búsqueda de Usuario / Negocio, Planta/Sede y Tipo /<br>Confirmar configuración de acceso.|
|8. Disparador|El Administrador abre Configurar Accesos y solicita consultar, asignar,<br>cerrar o corregir una vigencia de alcance para un Usuario existente.|
|9. Precondiciones|Administrador autenticado con ALCANCES_CONSULTAR para<br>consultar y ALCANCES_ADMINISTRAR para asignar, cerrar o<br>corregir vigencias. El destinatario existe en Seguridad NOVA y la<br>combinación Negocio/Sede existe en APUNTASA; esta operación<br>no crea Usuarios ni modifica roles o permisos.|

<!-- pdf p.186 -->
|**Elemento**|**Definición**|
|---|---|
|10. Autorizaciones y<br>alcance|Capacidades por acción: ALCANCES_CONSULTAR,<br>ALCANCES_ADMINISTRAR. Se aplican los roles de 5.0.1. En<br>operaciones sobre Formularios y Resultados, el Administrador tiene<br>acceso integral y los demás Usuarios requieren una combinación<br>vigente de Negocio + Sede + Tipo. Las referencias de auditoría y de<br>Usuario no conceden acceso.|
|11. Entradas y datos<br>requeridos|Referencia del Usuario destinatario existente en Seguridad NOVA.<br>Negocio, Sede y Tipo de Formulario de la asignación. Fecha Inicio y Fecha<br>Fin opcional del período de alcance.|

## 12. Flujo principal — FP-01

1. El Administrador abre Configurar Accesos. El sistema verifica su rol y permiso efectivo; dispone de todas las combinaciones habilitadas sin asignación individual y la vista no administra identidades, perfiles ni roles. 

2. El Usuario busca y selecciona un Usuario existente de Seguridad NOVA. El sistema identifica al destinatario y sus permisos sin crear una cuenta local. Las asignaciones operativas se configuran para Usuarios sin acceso integral; no son requisito para un Administrador. 

3. El sistema recupera sus asignaciones y vigencias históricas consultables. 

4. El Usuario selecciona Negocio. El sistema presenta las Sedes relacionadas mediante Negocio/Sede. 

5. El Usuario selecciona Sede y Tipo de Formulario del catálogo transversal. El sistema no solicita Categoría, Proceso, Equipo o Nombre de Formulario para definir el alcance. 

6. El Usuario informa Fecha Inicio y, cuando corresponde, Fecha Fin. El sistema admite Fin vacío y exige Fin no anterior a Inicio. 

7. El sistema comprueba que el período no se superponga con otro del mismo Usuario, Negocio/Sede y Tipo. 

8. El Usuario revisa el destinatario, la combinación y su vigencia, y solicita guardar. El sistema presenta la confirmación de la asignación. 

9. El Usuario confirma. El sistema vuelve a validar autorización, combinación y período y conserva el alcance válido. 

10. BC05 conserva evidencia funcional de la asignación o modificación confirmada. El sistema informa el resultado y actualiza las asignaciones del destinatario. 

11. El Usuario consulta el alcance actualizado. El sistema conserva las vigencias históricas, admite varias combinaciones completas sin cruces y no modifica roles, perfiles o permisos de Seguridad NOVA. El retiro de una combinación también impide consulta histórica y sincronización posteriores sobre ella. 

## 13. Subflujos

SF-01. Cancelar confirmación 

Se ejecuta FA-01 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo.

<!-- pdf p.187 -->
## SF-02. Modificar vigencia informada

Se ejecuta FA-02 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

SF-03. Consultar otro Usuario 

Se ejecuta FA-03 de este caso de uso con su condición, acciones y retorno. No crea una operación distinta de la descrita en ese flujo. 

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

FA-03.2. No copia automáticamente el alcance del destinatario anterior. 

Resultado y retorno: Retorna al paso 3. 

## 15. Flujos de excepción

**_FE-01 Autorización o alcance no vigente_** 

Origen: paso 9. Condición: La acción o los datos solicitados ya no están autorizados. 

FE-01.1. El sistema impide la acción, no confirma cambios ni presenta datos ajenos al alcance y comunica la restricción funcional. 

FE-01.2. Finaliza la acción intentada; permite seleccionar un contexto autorizado. 

## FE-02 Combinación incompleta o incoherente

Origen: paso 5. Condición: Falta un nivel o Sede no corresponde al Negocio. 

FE-02.1. El sistema identifica la selección inválida y no confirma un alcance sin combinación válida. 

FE-02.2. Retorna al paso 4 o 5.

<!-- pdf p.188 -->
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

## 17. Mensajes y respuestas funcionales

|**Código**|**Flujo o criterio; literal en 5.0.6**|
|---|---|
|MSG-040|FP-01, RN-018, RN-019, RN-<br>021, RNF-009|
|MSG-041|SF-01, FA-01|
|MSG-042|SF-02, FA-02|
|MSG-003|FE-01, RN-020, RS-003, RN-<br>SEG-001, RN-SEG-002|
|MSG-043|FE-02|
|MSG-044|FE-02, RN-018|
|MSG-045|FE-03|
|MSG-046|FE-04, RS-010|
|MSG-020|5.0.1|
|MSG-<br>072|Criterios de aceptación del<br>caso de uso|
|MSG-<br>073|Criterios de aceptación del<br>caso de uso|
|MSG-<br>074|Criterios de aceptación del<br>caso de uso|

<!-- pdf p.189 -->
## 18. Postcondiciones

Exitosa: La configuración válida queda guardada bajo la identidad del elemento o asignación correspondiente y conserva su trazabilidad histórica. La vista presenta el conjunto confirmado. 

No exitosa: La configuración inválida o descartada no reemplaza al conjunto confirmado. Se conservan identidades y referencias existentes; el sistema no comunica éxito sin confirmación. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|config_usuarios_alcance<br>s · BC04|Consultar / asignar /<br>modificar vigencia|Conservar la asignación del destinatario y<br>sus fechas, sin estado propio.|
|cat_negocios · BC01|Consultar|Mostrar el primer nivel de selección.|
|config_negocios_sedes ·<br>BC01|Consultar / validar|Identificar el par territorial concreto.|
|Sedes (referencia<br>externa) · BC01|Consultar|Mostrar Planta/Sede.|
|cat_tipos_formulario ·<br>BC01|Consultar / validar|Ofrecer CTP, CTQ, Pruebas y Reg. PROD.|
|h_operaciones_auditoria<br>· BC05|Registrar evidencia<br>funcional|Agrupar el cambio de alcance confirmado.|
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

CA-BC04-01-001 [FP-01, RN-018, RN-019, RN-021, RNF-009]: Dado el Administrador de APUNTASA y un destinatario existente, Negocio, Sede relacionada, Tipo y Fecha Inicio informados, cuando confirma Guardar alcance, entonces se conserva la combinación y vigencia sin crear cuentas, perfiles, roles ni permisos. Mensaje MSG-040 en la vista de la operación: «Alcance de datos guardado correctamente.».

<!-- pdf p.190 -->
CA-BC04-01-002 [SF-01, FA-01]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y una asignación en el diálogo de confirmación, cuando cancela la confirmación, entonces no se modifica el alcance persistido. Mensaje MSG-041 en la vista de la operación: «¿Confirmas guardar el alcance de este Usuario?». 

CA-BC04-01-003 [SF-02, FA-02]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y una asignación cuyo Inicio ya fue utilizado, cuando se intenta modificar ese Inicio, entonces se impide reescribir el período histórico. Mensaje MSG-042 en la vista de la operación: «El inicio de una vigencia utilizada se conserva. Registra el cierre o la corrección trazable.». 

CA-BC04-01-004 [SF-03, FA-03]: Dado el Administrador de APUNTASA con 

ALCANCES_ADMINISTRAR y un destinatario seleccionado y sus asignaciones en pantalla, cuando se selecciona otro Usuario, entonces se recuperan solo sus asignaciones sin arrastrar automáticamente el alcance anterior. 

CA-BC04-01-005 [FE-01, RN-020, RS-003, RN-SEG-001, RN-SEG-002]: Dado un Usuario sin el rol Administrador de APUNTASA y ALCANCES_ADMINISTRAR efectivo, cuando intenta confirmar una asignación, entonces se rechaza la modificación en servidor. Mensaje MSG-003 en la vista de la operación: «No tienes permiso para realizar esta acción.». 

CA-BC04-01-006 [FE-02]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y ningún destinatario seleccionado, cuando se intenta Guardar, entonces no se crea una asignación sin Usuario. Mensaje MSG-043 en la vista de la operación debajo del campo afectado: «Selecciona un Usuario existente.». 

CA-BC04-01-007 [FE-02, RN-018]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y Negocio, Sede o Tipo ausentes, cuando se intenta Guardar, entonces no se confirma una combinación incompleta. Mensaje MSG-044 en la vista de la operación debajo del campo afectado: «Selecciona Negocio, Sede y Tipo de Formulario.». 

CA-BC04-01-008 [FE-02]: Dado el Administrador con ALCANCES_ADMINISTRAR y una Sede que no pertenece al Negocio seleccionado, cuando solicita Guardar alcance, entonces se rechaza la combinación y se conserva la entrada sin confirmar la asignación. Mensaje MSG-072 en la vista de la operación: «Los elementos seleccionados no pertenecen a la misma estructura. Revisa la selección.». 

CA-BC04-01-009 [FE-03]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y Fecha Inicio vacía, cuando se intenta Guardar, entonces no se confirma la asignación sin Inicio. Mensaje MSG-073 en la vista de la operación: «Ingresa la Fecha Inicio del alcance.». 

CA-BC04-01-010 [FE-03]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y Fecha Fin anterior a Fecha Inicio, cuando se intenta Guardar, entonces se rechaza el período invertido. Mensaje MSG-045 en la vista de la operación debajo del campo afectado: «Fecha Fin no puede ser anterior a Fecha Inicio.». 

CA-BC04-01-011 [FE-04, RS-010]: Dado un período inclusivo que se solapa con otro del mismo Usuario, Negocio/Sede y Tipo, cuando se intenta confirmar, entonces se rechaza la asignación incompatible. Mensaje MSG-046 en la vista de la operación debajo del campo afectado: «Ya existe una vigencia que se superpone para esta combinación.».

<!-- pdf p.191 -->
CA-BC04-01-012 [FE-05]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y un Guardado de alcance sin resultado confirmado, cuando se recibe el fallo, entonces se conserva el contexto sin comunicar éxito y se verifica su situación antes de reintentar. Mensaje MSG-074 en la vista de la operación: «No se pudo confirmar el guardado del alcance. Se conservarán los datos para verificar su resultado.». 

CA-BC04-01-013 [5.0.6]: Dado el Administrador de APUNTASA con 

ALCANCES_ADMINISTRAR y Fecha Inicio informada, Fin vacío y ninguna superposición, cuando se confirma Guardar, entonces se conserva una asignación sin fecha de término cuyo Inicio es inclusivo por día completo en America/Lima. 

CA-BC04-01-014 [5.0.1]: Dado un Usuario con dos asignaciones de combinaciones diferentes, cuando consulta su alcance, entonces obtiene la unión de combinaciones completas sin cruces implícitos entre Negocios, Sedes y Tipos. 

CA-BC04-01-015 [RN-020]: Dado un Visualizador con permiso de consulta, cuando se amplían sus combinaciones de datos, entonces no obtiene permiso para Guardar Resultados. 

CA-BC04-01-016 [RN-020]: Dado un Usuario sin permiso para una vista, cuando se le asigna una combinación, entonces la asignación no habilita esa vista. 

CA-BC04-01-017 [5.0.1]: Dado el Administrador de APUNTASA sin asignaciones individuales, cuando consulta una combinación habilitada nueva o existente, entonces dispone de acceso integral sin crear una asignación por combinación. 

CA-BC04-01-018 [5.0.1]: Dado un Usuario que pierde el rol Administrador y conserva otro rol funcional, cuando se revalida su siguiente operación, entonces pierde el acceso integral y solo utiliza sus asignaciones individuales que continúen vigentes. 

CA-BC04-01-019 [5.0.1]: Dado un Usuario con una combinación retirada o vencida, cuando consulta datos históricos de esa combinación, entonces se deniega esa consulta desde la validación siguiente sin borrar los registros históricos. Mensaje MSG-020 en la vista de la operación: «La selección no está dentro de tu alcance vigente.». 

CA-BC04-01-020 [5.0.6]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y una asignación utilizada, cuando el Administrador registra su cierre o una corrección trazable, entonces se conservan identificación, período anterior, motivo, actor y fecha sin convertir operaciones pasadas rechazadas en autorizadas. 

CA-BC04-01-021 [FE-04, RS-010, 5.0.7]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y dos solicitudes simultáneas cuyos períodos se solaparían para el mismo Usuario, Negocio, Sede y Tipo, cuando ambas intentan confirmarse, entonces solo una asignación incompatible prospera; la otra conserva la entrada para corregirla y no altera la vigencia confirmada. Mensaje MSG-046 en la vista de la operación debajo del campo afectado: «Ya existe una vigencia que se superpone para esta combinación.». 

CA-BC04-01-022 [5.0.1]: Dado un Usuario con el rol Administrador de APUNTASA sin administración de Seguridad NOVA, cuando accede a sus opciones autorizadas, entonces su rol de APUNTASA no habilita funciones administrativas de Seguridad ni de otros módulos.

<!-- pdf p.192 -->
CA-BC04-01-023 [FA-02, 5.0.6]: Dado el Administrador de APUNTASA con ALCANCES_ADMINISTRAR y asignaciones históricas de un destinatario existente, cuando el Administrador consulta sus vigencias, entonces se conservan identificación y fechas históricas sin que la lectura reactive asignaciones vencidas. 

## Cobertura

|**Flujo o regla**|**Criterios**|
|---|---|
|FP-01 — Flujo principal|CA-BC04-01-001|
|SF-01 — Cancelar confirmación|CA-BC04-01-002|
|SF-02 — Modificar vigencia informada|CA-BC04-01-003|
|SF-03 — Consultar otro Usuario|CA-BC04-01-004|
|FA-01 — Cancelar confirmación|CA-BC04-01-002|
|FA-02 — Modificar vigencia informada|CA-BC04-01-003; CA-BC04-01-023|
|FA-03 — Consultar otro Usuario|CA-BC04-01-004|
|FE-01 — Autorización o alcance no<br>vigente|CA-BC04-01-005|
|FE-02 — Combinación incompleta o<br>incoherente|CA-BC04-01-006; CA-BC04-01-007; CA-BC04-01-008|
|FE-03 — Vigencia inválida|CA-BC04-01-009; CA-BC04-01-010|
|FE-04 — Vigencias superpuestas|CA-BC04-01-011; CA-BC04-01-021|
|FE-05 — Operación no confirmada|CA-BC04-01-012|
|5.0.1|CA-BC04-01-014; CA-BC04-01-017; CA-BC04-01-018; CA-<br>BC04-01-019; CA-BC04-01-022|
|5.0.6|CA-BC04-01-013; CA-BC04-01-020; CA-BC04-01-023|
|RN-018|CA-BC04-01-001; CA-BC04-01-007|
|RN-019|CA-BC04-01-001|
|RN-020|CA-BC04-01-005; CA-BC04-01-015; CA-BC04-01-016|
|RN-021|CA-BC04-01-001|
|RN-SEG-001|CA-BC04-01-005|
|RN-SEG-002|CA-BC04-01-005|
|RNF-009|CA-BC04-01-001|
|RS-003|CA-BC04-01-005|
|RS-010|CA-BC04-01-011; CA-BC04-01-021|

## 23. Referencias cruzadas

CU relacionados: CU-BC04-01. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama de Flujo: CU-BC04-01 — Gestionar Alcance de Datos 

|**Condición de rama**|**Desenlace**|
|---|---|
|Acceso no autorizado|Impedir la acción sin modificar datos.|
|Contexto fuera del ámbito|No entregar información ni confirmar cambios fuera de ámbito.|
|Destinatario|No crear cuenta local.|
|Combinación|Validar relación Negocio/Sede.|

<!-- pdf p.193 -->
|**Condición de rama**|**Desenlace**|
|---|---|
|Fecha|Mantener entradas para corregir.|
|Solapamiento|No confirmar asignaciones incompatibles.|
|Inicio utilizado|No reescribir autorización histórica.|
|Confirmación|Cancelar no modifica datos.|
|Guardado|No cambiar Roles ni capacidades.|
