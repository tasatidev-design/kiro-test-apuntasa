---
titulo: "CU-BC06-02 — Guardado local acciones por sincronizar"
tipo: caso-de-uso
bc: APU-BC06
cu: CU-BC06-02
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 167-173
---
# CU-BC06-02 — Guardado local acciones por sincronizar

## 5.6.1. CU-BC06-02 — Gestionar guardado local y acciones por sincronizar

|**Elemento**|**Definición**|
|---|---|
|1. Código único|CU-BC06-02|
|2. Nombre|Gestionar guardado local y acciones por sincronizar|
|3. BC responsable|APU-BC06 — Sincronización Offline|
|4. Objetivo|Permitir al Usuario reconocer qué registros quedaron guardados<br>localmente, seguir su envío automático o manual y distinguir los aplicados<br>de los rechazados que requieren revisión.|
|5. Actor principal|Administrador o Editor para registrar y modificar; Visualizador únicamente<br>para las consultas autorizadas.|
|6. Actores<br>secundarios|Seguridad NOVA; interfaz APUNTASA; APU-BC03 — Registro Resultados;<br>APU-BC04 — Alcance Datos|
|7. Vista o proceso|Ingreso de Resultados / indicador de conectividad y acciones por<br>sincronizar / lista de acciones / Sincronizar ahora.|
|8. Disparador|El Usuario accede a Ingreso de Resultados y solicita gestionar guardado<br>local y acciones por sincronizar.|
|9. Precondiciones|El Usuario está autenticado y dispone de la autorización requerida para la<br>acción. El contexto disponible respeta el alcance vigente y la efectividad de<br>la estructura.|
|10. Autorizaciones y<br>alcance|Capacidad específica indicada para el actor; alcance vigente por<br>Negocio/Sede y Tipo cuando la operación utiliza esos datos. No se<br>concede una capacidad mediante esta vista.|
|11. Entradas y datos<br>requeridos|Contexto, Fecha/Hora, valores y naturaleza de la captura válida<br>localmente. Acciones locales existentes con el mismo accion_id por<br>reintento. Conectividad y resultados recibidos de evaluación: APLICADA,<br>RECHAZADA o DUPLICADA con motivo cuando corresponde.|

<!-- pdf p.168 -->
## 12. Flujo principal

1. El Usuario se encuentra en captura con contexto y definición disponibles localmente. El sistema identifica si existe conexión. 

2. Sin conexión, el Usuario registra o modifica Respuestas de una Inspección. El sistema conserva la misma Fecha/Hora operativa y valida la captura disponible. 

3. El Usuario selecciona Guardar. El sistema conserva localmente la acción y sus datos con identidad de reintento y trazabilidad de Usuario y modificación. 

4. El sistema informa guardado en el dispositivo y Por sincronizar. No lo presenta como un guardado confirmado en el servidor. 

5. El Usuario consulta o modifica la información local disponible. El sistema mantiene separadas las Inspecciones por contexto y Hora; conserva la modificación más reciente de la misma Inspección. 

6. Al recuperar conexión, el sistema identifica cambios por enviar e inicia automáticamente su sincronización mediante CU-CD-05. 

7. El sistema muestra actividad de Sincronizando y conserva los cambios hasta obtener resultado de cada acción. 

8. Para acciones aplicadas, el sistema muestra Sincronizado. Se conserva Hora operativa original aunque la modificación y el envío ocurran después. 

9. Para acciones rechazadas por validación vigente, el sistema conserva su referencia y muestra Requiere revisión con motivo funcional disponible. 

10. Para acciones ya procesadas, el sistema informa esa situación y no ejecuta otra aplicación por repetir el envío. 

11. El sistema actualiza cantidad de cambios por sincronizar y registros que requieren revisión. El Usuario puede continuar operando según sus autorizaciones y la información disponible. 

## 13. Subflujos

SF-01. Sincronizar ahora 

SF-02. Falla temporal de sincronización 

SF-03. Modificar después de un guardado local 

## 14. Flujos alternos

## FA-01 Sincronizar ahora

Origen: paso 6. Condición: Hay conexión y cambios locales sin confirmar y el Usuario solicita reintentar. 

FA-01.1. El sistema habilita la acción de respaldo y utiliza la misma identidad de cada acción lógica. 

FA-01.2. Ejecuta CU-CD-05 sin crear nuevas Inspecciones por el mero reenvío. 

Resultado y retorno: Retorna al paso 7.

<!-- pdf p.169 -->
## FA-02 Falla temporal de sincronización

Origen: paso 7. Condición: No se completa un intento de envío. 

FA-02.1. El sistema conserva acción y datos sin declararlos sincronizados. 

FA-02.2. Mantiene su identidad y comunica que puede reintentarse con conexión. 

Resultado y retorno: Retorna al paso 6 por recuperación automática o reintento manual. 

## FA-03 Modificar después de un guardado local

Origen: paso 5. Condición: El Usuario realiza una modificación posterior de la misma Inspección. 

FA-03.1. El sistema recupera su información local y conserva Hora operativa original. 

FA-03.2. El Usuario cambia valores y guarda válidamente; el sistema conserva trazabilidad de la última modificación realizada. 

Resultado y retorno: Retorna al paso 3. 

## 15. Flujos de excepción

## FE-01 Captura local inválida

Origen: paso 3. Condición: Se incumple obligatoriedad, tipo, opción, precisión o rango evaluable. 

FE-01.1. El sistema muestra el error de captura y no declara guardado local correcto. Conserva entradas para corrección. 

FE-01.2. Retorna al campo afectado. 

## FE-02 Guardado local no completado

Origen: paso 3. Condición: No se confirma la conservación local de la acción y sus datos. 

FE-02.1. El sistema informa que los cambios no quedaron guardados localmente y no muestra Por sincronizar como si estuvieran conservados. 

FE-02.2. Permanece en captura para corregir o reintentar. 

## FE-03 Rechazo funcional

Origen: paso 9. Condición: La revalidación no permite aplicar una acción. 

FE-03.1. El sistema muestra el motivo y Requiere revisión; no elimina silenciosamente la referencia ni la declara aplicada. 

FE-03.2. Finaliza el intento para esa acción conservando su situación visible. 

## 16. Reglas de validación

Guardado local no equivale a sincronización confirmada. 

APLICADA, RECHAZADA y DUPLICADA son resultados distintos de los estados de presentación local. 

No se incorporan estados físicos adicionales. 

La última modificación realizada de la misma Inspección prevalece sin cambiar Hora operativa.

<!-- pdf p.170 -->
## 17. Mensajes y respuestas funcionales

|**Tipo y condición**|**Respuesta funcional**|**Continuación**|
|---|---|---|
|Información — Consulta<br>completada sin<br>coincidencias|Comunicar ausencia de datos para el<br>criterio y conservar las selecciones<br>aplicables.|Permitir ajustar el criterio o<br>volver a la vista anterior.|
|Éxito — Cambio<br>confirmado<br>correctamente|Informar el registro o actualización<br>completados y actualizar la información<br>visible del contexto.|Mantener el contexto y<br>permitir continuar con las<br>acciones autorizadas.|
|Error o bloqueo — Se<br>incumple<br>obligatoriedad, tipo,<br>opción, precisión o<br>rango evaluable.|El sistema muestra el error de captura y<br>no declara guardado local correcto.<br>Conserva entradas para corrección.|Retorna al campo<br>afectado.|
|Error o bloqueo — No<br>se confirma la<br>conservación local de la<br>acción y sus datos.|El sistema informa que los cambios no<br>quedaron guardados localmente y no<br>muestra Por sincronizar como si<br>estuvieran conservados.|Permanece en captura<br>para corregir o reintentar.|
|Error o bloqueo — La<br>revalidación no permite<br>aplicar una acción.|El sistema muestra el motivo y Requiere<br>revisión; no elimina silenciosamente la<br>referencia ni la declara aplicada.|Finaliza el intento para esa<br>acción conservando su<br>situación visible.|

## 18. Postcondiciones

Exitosa: Cada acción evaluada conserva un resultado distinguible y su relación con la Inspección cuando corresponde. La aplicación válida conserva última modificación realizada y Hora operativa; la repetición no ejecuta otra aplicación. 

No exitosa: No se muestra Sincronizado sin confirmación. Los cambios locales por confirmar y las referencias rechazadas se conservan con su situación visible; no se crea otra Inspección por reintentar. 

## 19. Entidades involucradas y operaciones

|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|h_acciones_sincronizaci<br>on · BC06|Consultar resultado /<br>registrar solo cuando la<br>acción es recibida y<br>evaluada|Identificar acciones procesadas y su<br>resultado; antes de llegar al servidor la<br>acción por sincronizar no crea una fila en<br>esta entidad.|
|h_inspecciones · BC03|Consultar confirmación;<br>registrar/modificar<br>mediante CU-CD-05<br>cuando corresponda|Relacionar la acción con la Inspección<br>aplicada, sin declarar confirmación por el<br>solo guardado local.|
|h_respuestas · BC03|Consultar confirmación;<br>registrar/modificar<br>mediante CU-CD-05<br>cuando corresponda|Relacionar los valores realmente aplicados<br>al control.|
|config_formularios_sede<br>s · BC02|Consultar / validar|Mantener el contexto concreto de la<br>intención.|
|ms_preguntas · BC02|Consultar / validar|Aplicar las condiciones locales disponibles<br>sin inventar otra variable.|
|config_preguntas_numeri<br>cas · BC02|Consultar / validar|Utilizar rangos generales disponibles.|

<!-- pdf p.171 -->
|**Entidad y propietario**|**Operación funcional**|**Participación**|
|---|---|---|
|config_preguntas_sedes<br>· BC02|Consultar / validar|Utilizar visibilidad y Especificación<br>particular disponibles.|

## 20. Salidas

Situación local de los cambios y resultado de cada acción procesada. 

Última modificación aplicada a la misma Inspección con Hora operativa y trazabilidad conservadas; motivo funcional cuando la acción es rechazada. 

## 21. Reglas de negocio relacionadas

|**ID**|**Aplicación**|
|---|---|
|RN-010|Una Inspección es única por Formulario/Sede + Fecha/Hora.|
|RN-030|La sincronización revalida y confirma la aplicación; en la misma Inspección<br>prevalece la última modificación realizada, conservando Hora operativa e<br>idempotencia.|

## 22. Criterios de aceptación

CA-01. Dado Inspección de 15:00 actualizada online a las 16:00, cuando se modifica offline a las 17:00 y se sincroniza, entonces prevalecen los datos de las 17:00 y la Hora operativa sigue siendo 15:00. 

CA-02. Dado cambios locales válidos sin conexión, cuando se guarda, entonces se informa guardado local sin presentarlo como sincronizado. 

CA-03. Dado conexión recuperada, cuando existen acciones locales, entonces se inicia sincronización sin depender solo de un botón. 

CA-04. Dado un envío temporalmente fallido, cuando se reintenta, entonces se conserva la identidad de la acción y no se duplica la Inspección. 

CA-05. Dado una acción rechazada, cuando se recibe el resultado, entonces se conserva su referencia y se muestra motivo de revisión. 

## 23. Referencias cruzadas

CU relacionados: CU-BC03-01, CU-CD-05. Propiedad de entidades: Capítulo 3. Coordinación transversal: Capítulo 4. Reglas consolidadas: Capítulo 7. 

Diagrama asociado: CU-BC06-02.puml, carpeta Capitulo_5.

<!-- pdf p.172 -->

![Diagrama/mockup — pág. 172](../../../assets/p172.png)


<!-- pdf p.173 -->
## Diagrama de flujo: CU-BC06-02 — Gestionar guardado local y acciones por sincronizar
