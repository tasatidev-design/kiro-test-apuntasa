---
titulo: "9. Mockups y wireframes"
tipo: ui
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 318-341
---
# 9. Mockups y wireframes

## 9. MOCKUPS Y WIREFRAMES

Este capítulo presenta la representación visual de NOVA APUNTASA mediante wireframes de sus vistas operativas, configuraciones y estados de interacción. Las figuras permiten identificar dónde se selecciona el contexto, se captura información, se consultan Resultados y se administran las definiciones y alcances del módulo. 

Las ilustraciones representan el comportamiento definido en los Capítulos 4 y 5. Las reglas maestras corresponden al Capítulo 7 y las condiciones de calidad al Capítulo 8. Cada ficha relaciona una figura real con los Casos de Uso y reglas que la sustentan, sin repetir sus flujos completos. 

Los textos entre corchetes representan datos variables del contexto y de la captura. Los mensajes de validación son los literales establecidos en cada Caso de Uso. Las acciones visibles corresponden a la matriz de roles y a la capacidad y alcance efectivos del Usuario. 

## 9.1. Inventario de vistas y representaciones

|**Figur**<br>**a**|**Vista o representación**|**BC responsable**|
|---|---|---|
|9.1|Navegación general y contexto|Transversal|
|9.2|Gráficos de Control|APU-BC03 — Registro<br>Resultados|
|9.3|Detalle de Gráfico de Control|APU-BC03 — Registro<br>Resultados|
|9.4|Ingreso de Resultados y selección de<br>contexto|APU-BC03 — Registro<br>Resultados|
|9.5|Ingreso de Resultados y captura por Hora|APU-BC03 — Registro<br>Resultados|
|9.6|Nueva Inspección|APU-BC03 — Registro<br>Resultados|
|9.7|Resumen de Datos del Día|APU-BC03 — Registro<br>Resultados|
|9.8|Descarga de Reportes|APU-BC03 — Registro<br>Resultados|
|9.9|Gestión de Formularios e inventario|APU-BC02 — Gestión<br>Formularios|
|9.10|Edición de Formulario y Preguntas|APU-BC02 — Gestión<br>Formularios|
|9.11|Configurar Formulario por Planta/Sede|APU-BC02 — Gestión<br>Formularios|
|9.12|Gestión de Servicios y Estructura Operativa|APU-BC01 — Estructura<br>Operativa|

<!-- pdf p.319 -->
|**Figur**<br>**a**|**Vista o representación**|**BC responsable**|
|---|---|---|
|9.13|Catálogo Consolidado|APU-BC01 — Estructura<br>Operativa|
|9.14|Auditoría de Cambios|APU-BC05 — Auditoría Funcional|
|9.15|Configurar Accesos y alcance de datos|APU-BC04 — Alcance Datos|
|9.16|Captura offline y estado de sincronización|APU-BC06 — Sincronización<br>Offline|
|9.17|Validación y confirmación de descarte|APU-BC03 — Registro<br>Resultados|
|9.18|Presentación responsive de captura|Transversal|

La navegación principal contiene Gráficos de Control, Ingreso de Resultados, Descarga de Reportes, Gestión de Formularios, Gestión de Servicios y Configurar Accesos. Nueva Inspección y Resumen pertenecen a la experiencia de captura. El Catálogo Consolidado y la Auditoría de Cambios se sitúan en Gestión de Servicios. La sincronización acompaña al registro y no se presenta como una administración independiente de estados físicos. 

## 9.2. Mockups y Wireframes por vista

Las fichas siguientes identifican el propósito y las partes relevantes de cada representación. El actor funcional es el Usuario con capacidad autorizada y alcance vigente aplicable. La matriz de 9.4 reúne la correspondencia entre las figuras, los CU y sus reglas. 

## 9.2.1. Navegación general y contexto

## BC responsable: Transversal

**Casos de Uso:** CU-BC03-01, CU-BC03-03, CU-BC03-04, CU-BC02-01, CU-BC01-08, CUBC04-01 

**Finalidad:** Identificar la ubicación de cada vista dentro del módulo y el contexto utilizado por la operación.

<!-- pdf p.320 -->
**Figura 9.1. Navegación general y contexto** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Menú de seis vistas principales, título de la vista y contexto operativo. 

**Estados relevantes:** Vista autorizada visible y seleccionada; opciones no autorizadas ausentes. 

**Notas funcionales:** El menú no administra identidad ni capacidades. La secuencia visible de filtros no convierte Sede en padre de Categoría. 

**Reglas y requisitos relacionados:** RN-001, RN-002, RN-020, RN-SEG-001, RNF-009. 

## 9.2.2. Gráficos de Control

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-CD-07, CU-BC03-04 

**Finalidad:** Presentar los Resultados numéricos del período y los indicadores de cada Pregunta del contexto seleccionado.
![Diagrama/mockup — pág. 320](../assets/p320.png)


<!-- pdf p.321 -->
**Figura 9.2. Gráficos de Control** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Filtros de selección única, período, Generar gráficos, tarjeta por Pregunta numérica y Ver detalle. 

**Estados relevantes:** Sin registros: estado sin datos. Con un registro: valor y promedio. Con muestra suficiente: desviación y segmentos. 

**Notas funcionales:** Cada serie corresponde a una Pregunta numérica; no se mezclan Sedes o Equipos. Las líneas representan posiciones esquemáticas de los segmentos, sin valores operativos. 

**Reglas y requisitos relacionados:** RN-029, RN-GRF-001, RN-GRF-002, RN-GRF-003, RN-GRF-004, RN-GRF-005, RN-GRF-006. 

## 9.2.3. Detalle de Gráfico de Control

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-BC03-04 

**Finalidad:** Relacionar los indicadores y la serie visual con los valores que componen la gráfica.
![Diagrama/mockup — pág. 321](../assets/p321.png)


<!-- pdf p.322 -->
**Figura 9.3. Detalle de Gráfico de Control** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Detalle de la Pregunta, contexto, métricas, gráfica, tabla Fecha/Hora/Valor y navegación del detalle. 

**Estados relevantes:** El detalle conserva los filtros; los indicadores se muestran solo cuando el conjunto permite calcularlos. 

**Notas funcionales:** El formato gráfico utiliza un decimal y no modifica el valor registrado. No se asigna diagnóstico automático al cruce de segmentos ni una cifra ficticia al CV no calculable. 

**Reglas y requisitos relacionados:** RN-029, RN-DEC-003, RN-DEC-004, RN-GRF-006. 

## 9.2.4. Ingreso de Resultados y selección de contexto

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-BC03-01 

**Finalidad:** Seleccionar el contexto operativo autorizado antes de acceder a la captura.
![Diagrama/mockup — pág. 322](../assets/p322.png)


<!-- pdf p.323 -->
**Figura 9.4. Ingreso de Resultados y selección de contexto** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Negocio, Sede, filtro de Categoría y tarjetas de Procesos disponibles. 

**Estados relevantes:** Sin contexto seleccionado, no se presentan datos de captura. La disponibilidad se restringe por alcance y estructura efectiva. 

**Notas funcionales:** La Sede es dimensión de aplicación del Negocio; el Proceso conserva su pertenencia a Categoría. La selección no crea Inspecciones. 

**Reglas y requisitos relacionados:** RN-001, RN-002, RN-011, RN-020, RS-002. 

## 9.2.5. Ingreso de Resultados y captura por Hora

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-CD-03, CU-CD-04, CU-BC03-01 

**Finalidad:** Registrar o recuperar los valores de una Inspección sin trasladarlos a otras Fechas u Horas.
![Diagrama/mockup — pág. 323](../assets/p323.png)


<!-- pdf p.324 -->
## Figura 9.5. Ingreso de Resultados y captura por Hora

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Fecha, Equipo, Tipo de Formulario, Horas, Preguntas efectivas, Guardar, Resumen y Nueva Inspección. 

**Estados relevantes:** Hora sin registro: campos vacíos. Hora guardada: sus propios valores. Validación incumplida: campo identificado y Guardado impedido. 

**Notas funcionales:** HH:MM representa una Hora real variable y admite minutos. La captura resuelve el Formulario concreto por Tipo; navegar no crea registros y Guardar solo confirma datos válidos. 

**Reglas y requisitos relacionados:** RN-010, RN-011, RN-012, RN-013, RN-014, RN-017, RN-022, RN-025, RN-026, RN-027, RN-038, RN-040. 

## 9.2.6. Nueva Inspección

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-BC03-01 

**Finalidad:** Preparar una Hora de captura dentro del contexto vigente.
![Diagrama/mockup — pág. 324](../assets/p324.png)


<!-- pdf p.325 -->
**Figura 9.6. Nueva Inspección** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Fecha operativa, Hora, Cancelar y Crear Inspección. 

**Estados relevantes:** Hora nueva: captura sin valores. Hora existente: recuperación de la Inspección correspondiente. Fecha futura: operación impedida. 

**Notas funcionales:** Crear Inspección prepara la captura; la persistencia solo ocurre tras Guardar válidamente. La estructura del Formulario no se duplica ni se copian Respuestas. 

**Reglas y requisitos relacionados:** RN-010, RN-015, RS-001, RS-002, RS-008. 

## 9.2.7. Resumen de Datos del Día

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-BC03-02, CU-CD-04 

**Finalidad:** Comparar las Respuestas por Hora real y recuperar una Inspección para su edición.
![Diagrama/mockup — pág. 325](../assets/p325.png)


<!-- pdf p.326 -->
## Figura 9.7. Resumen de Datos del Día

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Selector de Tipo, Fecha, matriz Pregunta/Hora, Editar y Cerrar. 

**Estados relevantes:** Con registros: columnas por Horas reales. Sin registros: estado vacío sin columnas de Horas ficticias. 

**Notas funcionales:** Editar retorna a la Inspección de esa Fecha/Hora; no crea otra. La consulta del histórico no habilita edición cuando el Formulario está actualmente INACTIVO. 

**Reglas y requisitos relacionados:** RN-013, RN-014, RN-016, RN-028, RN-040. 

## 9.2.8. Descarga de Reportes

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-CD-06, CU-BC03-03 

**Finalidad:** Consultar y exportar Resultados dentro de los filtros y del alcance autorizado.
![Diagrama/mockup — pág. 326](../assets/p326.png)


<!-- pdf p.327 -->
## Figura 9.8. Descarga de Reportes

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Período, filtros operativos, Buscar, Actualizar registros, Descargar Excel, tabla y paginación. 

**Estados relevantes:** Consulta con coincidencias o sin resultados; la navegación por páginas conserva filtros y alcance. 

**Notas funcionales:** Atributo identifica la Pregunta y Valor su Respuesta. La exportación conserva la precisión registrada y no amplía el alcance del Usuario. 

**Reglas y requisitos relacionados:** RN-020, RN-029, RNF-010, RNF-011. 

## 9.2.9. Gestión de Formularios e inventario

**BC responsable:** APU-BC02 — Gestión Formularios 

**Casos de Uso:** CU-BC02-01 

**Finalidad:** Consultar las definiciones y acceder a su administración o aplicación territorial.
![Diagrama/mockup — pág. 327](../assets/p327.png)


<!-- pdf p.328 -->
**Figura 9.9. Gestión de Formularios e inventario** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Filtros, Actualizado por, inventario, Nuevo Formulario, Ver, Editar, Configurar sedes y Exportar Formularios. 

**Estados relevantes:** Con coincidencias: inventario filtrado. Sin coincidencias: exportación deshabilitada con filtros conservados. 

**Notas funcionales:** El Nombre identifica la definición administrada; no sustituye la selección por Tipo en captura. La exportación incluye todas las coincidencias y no solo la página visible. 

**Reglas y requisitos relacionados:** RN-005, RN-006, RN-031, RN-035, RN-038, RNF-010. 

## 9.2.10. Edición de Formulario y Preguntas

**BC responsable:** APU-BC02 — Gestión Formularios 

**Casos de Uso:** CU-BC02-01 

**Finalidad:** Definir el Formulario del Equipo y sus Preguntas, configuración general y opciones. 

|**Área**|**Control**|**Condición**|
|---|---|---|
|Definición|Nombre, Equipo, Tipo, Sedes|Obligatorios y coherentes; una aplicación activa por<br>contexto.|
![Diagrama/mockup — pág. 328](../assets/p328.png)


<!-- pdf p.329 -->
|**Área**|**Control**|**Condición**|
|---|---|---|
|Pregunta|Enunciado y Tipo; Código Variable<br>sin control visible|Referencia externa opcional, sin exposición visual y<br>globalmente única cuando se informa; Título/División<br>conserva NULL.|
|Numérica|Formato, decimales, Unidad|decimales 0/1/2; Entero=0; Unidad general obligatoria.|
|Límites|Valor y Especificación general|Valor obligatorio; Especificación opcional como par<br>completo contenido en Valor. Límites inclusivos.|
|Sede|Unidad, Especificación, Visibilidad|Unidad general única; particularidad solo de<br>Especificación y visibilidad. Ocultar conserva datos.|
|Acciones|Añadir, Duplicar Pregunta, Finalizar,<br>Cancelar|Duplicar genera un ID interno propio y deja Código<br>Variable vacío; no copia ni genera una referencia<br>externa. Guardar valida toda la definición.<br>No se admite clonación de Formularios completos ni<br>importación masiva desde Excel para crear<br>Formularios. La única duplicación permitida es la de<br>Preguntas dentro de un Formulario; la carga inicial<br>controlada no forma parte de la interfaz funcional.|

## Figura 9.10. Edición de Formulario y Preguntas

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes: Nombre, Equipo, Tipo, Sedes de aplicación, naturaleza y título de Pregunta, obligatoriedad, Unidad y rangos generales. Los identificadores internos se generan automáticamente; Código Variable no es un control visible.** 

**Estados relevantes:** Edición de definición, configuración según naturaleza y validaciones de datos requeridos o límites inconsistentes. 

**Notas funcionales: El ID interno de Pregunta es automático y distinto del código externo. codigo_variable es opcional, no visible y completable mediante SQL autorizado; Título/División conserva NULL. La configuración visible se adapta a la naturaleza de cada Pregunta.** 

**Reglas y requisitos relacionados:** RN-005, RN-007, RN-008, RN-025, RN-031, RN-032, RS-006. 

## 9.2.11. Configurar Formulario por Planta/Sede

**BC responsable:** APU-BC02 — Gestión Formularios 

**Casos de Uso:** CU-BC02-01 

**Finalidad:** Particularizar la aplicación del Formulario en las Sedes agregadas explícitamente.

<!-- pdf p.330 -->
**Figura 9.11. Configurar Formulario por Planta/Sede** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes: Sede aplicada, visibilidad de Pregunta y Especificación particular. La Unidad general se presenta sin edición por Sede.** 

**Estados relevantes: sin particularidad se usa Especificación general; con particularidad se usa Especificación de la Sede. Unidad general en ambos casos. Pregunta oculta sin obligatoriedad futura en esa Sede.** 

**Notas funcionales:** El ocultamiento por Sede se conserva como configuración vigente y es distinto de los controles anteriores retirados. La Sede no redefine el Rango de Valor general. 

**Reglas y requisitos relacionados:** RN-006, RN-007, RN-008, RN-009, RN-025, RN-027, RN-038. 

## 9.2.12. Gestión de Servicios y Estructura Operativa

**BC responsable:** APU-BC01 — Estructura Operativa 

**Casos de Uso:** CU-BC01-01, CU-BC01-04, CU-BC01-05, CU-BC01-06 

**Finalidad:** Administrar elementos de la jerarquía conservando sus identidades y estados.
![Diagrama/mockup — pág. 330](../assets/p330.png)


<!-- pdf p.331 -->
**Figura 9.12. Gestión de Servicios y Estructura Operativa** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Pestañas de Estructura, Catálogo y Auditoría; selección jerárquica; Agregar, Editar y Guardar configuración según autorización. 

**Estados relevantes:** Elemento ACTIVO o INACTIVO y descendientes efectivos o no efectivos por el estado del padre. 

**Notas funcionales:** La jerarquía visible es Negocio, Categoría, Proceso y Equipo. Tipo de Formulario se representa separado como catálogo transversal. La edición conserva ID y no habilita eliminación física. 

**Reglas y requisitos relacionados:** RN-001, RN-002, RN-004, RN-028, RN-036, RN-SEG001. 

## 9.2.13. Catálogo Consolidado

**BC responsable:** APU-BC01 — Estructura Operativa 

**Casos de Uso:** CU-BC01-08 

**Finalidad:** Consultar las relaciones operativas y los Tipos aplicables sin modificar su estructura.
![Diagrama/mockup — pág. 331](../assets/p331.png)


<!-- pdf p.332 -->
## Figura 9.13. Catálogo Consolidado

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

## Controles relevantes: Filtros de selección múltiple de Negocio, Categoría, Proceso, Equipo y Tipo de Formulario; Limpiar filtros; tabla de relaciones y estado.

**Estados relevantes:** Catálogo con coincidencias o estado sin datos. 

**Notas funcionales:** La asociación visible con Tipo procede de Formularios y aplicaciones existentes; no crea una relación estructural Proceso → Tipo. El filtro no configura alcance ni cambia estados. 

**Reglas y requisitos relacionados:** RN-001, RN-004, RN-028, RN-036, RN-037. 

## 9.2.14. Auditoría de Cambios

**BC responsable:** APU-BC05 — Auditoría Funcional 

**Casos de Uso:** CU-BC05-02 

**Finalidad:** Reconocer las operaciones funcionales auditadas sobre los maestros.
![Diagrama/mockup — pág. 332](../assets/p332.png)


<!-- pdf p.333 -->
**Figura 9.14. Auditoría de Cambios** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes: Filtros de Fecha Desde, Fecha Hasta, entidad, identificador de objeto y actor; resultados paginados con Fecha/Hora, Usuario, Acción realizada y Detalle; detalle de valores anteriores y nuevos dentro de Gestión de Servicios.** 

**Estados relevantes:** Vista autorizada con eventos o sin eventos; no se presenta a Usuarios sin capacidad de consulta. 

**Notas funcionales:** Acción realizada identifica la operación y reemplaza la columna Permiso. La consulta de Auditoría no registra navegación ordinaria como cambio ni sustituye los datos operativos. 

**Reglas y requisitos relacionados:** RS-011, RNF-004, RNF-005, RNF-012. 

## 9.2.15. Configurar Accesos y alcance de datos

**BC responsable:** APU-BC04 — Alcance Datos 

**Casos de Uso:** CU-BC04-01 

**Finalidad:** Asignar y revisar el alcance de datos de un Usuario que ya existe en Seguridad NOVA.
![Diagrama/mockup — pág. 333](../assets/p333.png)


<!-- pdf p.334 -->
## Figura 9.15. Configurar Accesos y alcance de datos

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Búsqueda de Usuario, Negocio, Planta/Sede, Tipo de Formulario, Fecha Inicio, Fecha Fin opcional y resumen de configuración. 

**Estados relevantes:** Sin Usuario seleccionado: configuración no habilitada. Alcance definido con vigencia válida o validación de superposición. 

**Notas funcionales:** Se admite alcance en varias Sedes sin administrar Roles, Perfiles, Permisos o cuentas locales. La confirmación revisa únicamente el alcance de información y conserva las vigencias históricas. 

**Reglas y requisitos relacionados:** RN-018, RN-019, RN-020, RN-021, RS-010, RNF-009. 

## 9.2.16. Captura offline y estado de sincronización

**BC responsable:** APU-BC06 — Sincronización Offline 

**Casos de Uso:** CU-CD-05, CU-BC06-02 

**Finalidad:** Distinguir la información guardada localmente de la información confirmada al sincronizar.
![Diagrama/mockup — pág. 334](../assets/p334.png)


<!-- pdf p.335 -->
|**Situación local**|**Información visible**|**Acción disponible**|
|---|---|---|
|Por sincronizar|Guardado local confirmado, sin resultado<br>servidor|Se sincroniza automáticamente al<br>recuperar conexión.|
|Sincronizando|Acción original y actividad de envío|Conservar datos y esperar confirmación.|
|Sincronizado|Resultado original, Inspección y versión|Consultar si la versión sigue vigente.|
|Requiere revisión|Motivo y contenido rechazado|Corregir y reenviar vinculada o confirmar<br>descarte con motivo.|
|Tiempo no verificable|Captura conservada sin prioridad<br>acreditada|Renovar conexión y revisar antes de<br>emitir nueva acción.|

## Figura 9.16. Captura offline y estado de sincronización

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes: Indicador de conexión y estado local de acciones; la sincronización es automática.** 

**Estados relevantes: Por sincronizar, Sincronizando, Sincronizado o Requiere revisión; resultados del servidor APLICADA, RECHAZADA o DUPLICADA.** 

**Notas funcionales: Las filas ilustran estados alternativos y no registros simultáneos de una misma acción. La última modificación realizada prevalece conservando Hora operativa; el estado local no agrega estados físicos al modelo de datos.** 

**Reglas y requisitos relacionados:** RN-030, RS-008, RS-012, RNF-003, RNF-006, RNF007. 

## 9.2.17. Validación y confirmación de descarte

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-BC03-01, CU-CD-03, CU-CD-04 

**Finalidad:** Representar las respuestas de interfaz ante una captura inválida o un intento de abandonar cambios sin guardar.

<!-- pdf p.336 -->
**Figura 9.17. Validación y confirmación de descarte** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Campo afectado, área de error bajo el campo, acción de Guardado impedida y confirmación de descarte. 

**Estados relevantes:** Dato inválido corregible, cambios sin guardar o retorno a captura conservada. 

**Notas funcionales: los datos de contexto son variables. El error de campo muestra el mensaje del Caso de Uso, bloquea Guardar y conserva las demás entradas. Confirmar descarte elimina únicamente cambios no guardados y vuelve al contexto seleccionado.** 

**Reglas y requisitos relacionados:** RN-023, RN-026, RN-027, RN-DEC-001, RN-DEC-002, RN-VAL-001, RN-VAL-002, RNF-001. 

## 9.2.18. Presentación responsive de captura

**BC responsable:** Transversal 

**Casos de Uso:** CU-BC03-01 

**Finalidad:** Mantener utilizables los controles y la información en una presentación compacta.
![Diagrama/mockup — pág. 336](../assets/p336.png)


<!-- pdf p.337 -->
**Figura 9.18. Presentación responsive de captura** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Acceso al menú, contexto, Hora, Pregunta, Respuesta y Guardar en disposición vertical. 

**Estados relevantes:** La misma operación conserva datos, validaciones y autorización al adaptarse la presentación. 

**Notas funcionales:** La figura representa una disposición compacta, sin fijar un ancho mínimo o breakpoint técnico. La adaptación no cambia precisión, alcance ni identidad de la Inspección. 

**Reglas y requisitos relacionados:** RNF-001, RNF-002, RNF-004. 

## 9.3. Representación de condiciones transversales

## 9.3.1. Autorización y contexto operativo

Las vistas y acciones no autorizadas permanecen ocultas. El menú de la Figura 9.1 representa el inventario de navegación y no afirma que todos los Usuarios puedan acceder a todas las opciones. Seguridad NOVA determina las capacidades; APUNTASA limita el conjunto de datos disponible mediante el alcance vigente y la estructura efectiva. 

El contexto presentado en filtros, tarjetas o encabezados conserva la identidad del Negocio, de la Sede de aplicación y del Equipo. La secuencia visible Negocio, Sede, Categoría, Proceso y Equipo facilita la selección sin modificar la jerarquía estructural Negocio → Categoría → Proceso → Equipo. Las relaciones funcionales se mantienen conforme al Capítulo 3 y a RN-001, RN-002 y RN-020.
![Diagrama/mockup — pág. 337](../assets/p337.png)


<!-- pdf p.338 -->
## 9.3.2. Captura e independencia entre Fechas y Horas

Las Figuras 9.5, 9.6 y 9.7 distinguen la Hora seleccionada, las Horas con información registrada y la preparación de una nueva captura. Los marcadores HH:MM representan Horas reales, no posiciones artificiales Hora01/Hora02. Seleccionar una Hora recupera sus valores o presenta una captura vacía; no arrastra Respuestas desde otra Fecha/Hora. 

Las Figuras 9.5 y 9.11 distinguen captura, configuración general y particularidad por Sede. Obligatoriedad, precisión y Valor incumplidos bloquean; Especificación incumplida advierte sin bloquear. Por Sede solo se particularizan Especificación y visibilidad; Valor y Unidad permanecen generales. 

## 9.3.3. Estados vacíos y respuestas de interfaz

Las condiciones siguientes describen la intención de la respuesta visual. No constituyen un catálogo de textos literales ni agregan validaciones a las reglas del Capítulo 7. El objetivo es conservar el contexto, identificar la condición que impide continuar y diferenciar la captura local de una operación confirmada. 

|**Condición**|**Ubicación visual**|**Respuesta representada**|**Referencia**|
|---|---|---|---|
|Sin Formulario<br>aplicable|Ingreso de<br>Resultados;<br>Figura 9.5|Área de captura vacía; registro<br>de Resultados no disponible.|RN-FOR-001;<br>RS-013|
|Formulario<br>ambiguo|Ingreso de<br>Resultados;<br>Figura 9.5|Condición de configuración<br>identificable; no se elige uno<br>arbitrariamente ni se crea<br>Inspección.|RN-038; RN-<br>039|
|Dato requerido<br>ausente o<br>inválido|Campo de<br>captura; Figura<br>9.17|Campo identificado y error<br>asociado; datos disponibles<br>para corrección y Guardado<br>impedido.|RN-023; RN-<br>VAL-001; RN-<br>DEC-002|
|Rango<br>incumplido|Campo numérico;<br>Figura 9.17|Error bajo el campo y operación<br>no confirmada hasta corregir el<br>valor.|RN-026; RN-<br>027; RN-VAL-<br>002|
|Cambios sin<br>guardar|Salida de captura;<br>Figura 9.17|Confirmación antes del<br>descarte, con posibilidad de<br>conservar la captura.|Capítulo 7,<br>sección 7.2.3|
|Resumen sin<br>Inspecciones|Resumen; Figura<br>9.7|Estado sin datos, sin inventar<br>columnas de Horas registradas.|RN-011; RN-<br>016|
|Gráfica sin<br>registros|Gráficos; Figura<br>9.2|Estado sin datos; no se<br>representan Horas sin<br>observaciones.|RN-GRF-005;<br>Capítulo 7,<br>sección 7.3.5|
|Gráfica con un<br>registro|Gráficos; Figuras<br>9.2 y 9.3|Valor y promedio visibles, sin<br>desviación muestral ni<br>segmentos.|Capítulo 7,<br>sección 7.3.5|

<!-- pdf p.339 -->
|**Condición**|**Ubicación visual**|**Respuesta representada**|**Referencia**|
|---|---|---|---|
|Inventario sin<br>coincidencias|Formularios;<br>Figura 9.9|Inventario sin resultados, filtros<br>conservados y exportación<br>deshabilitada.|CU-BC02-01|
|Guardado<br>correcto|Captura; Figura<br>9.5|Confirmación funcional;<br>contexto conservado y datos<br>disponibles para recuperación y<br>Resumen.|RS-001; RNF-<br>003|
|Guardado local|Captura offline;<br>Figura 9.16|Indicación diferenciada de la<br>sincronización confirmada.|RN-030; RNF-<br>007|
|Acción<br>sincronizada o<br>no aplicable|Estado offline;<br>Figura 9.16|Resultado distinguible de<br>aplicación, duplicidad o rechazo;<br>no se presenta como aplicada<br>una operación rechazada.|RS-012; RNF-<br>006; RNF-007|

## 9.3.4. Presentación responsive

La Figura 9.18 representa la reorganización compacta de la captura. Contexto, Hora, Pregunta, Respuesta, mensajes y acciones conservan su significado al cambiar la disposición. La interfaz debe mantener acceso a las acciones autorizadas y permitir identificar el campo al que corresponde una validación, conforme a RNF-001 y RNF-002. 

La presentación compacta no define un tamaño mínimo de pantalla ni una cantidad fija de columnas para todas las vistas. Las tablas de consulta y configuración mantienen la identificación de sus datos y acciones al adaptarse. La validación de autorización y la integridad del Guardado permanecen exigibles con independencia del tamaño de la vista. 

## 9.3.5. Lectura de indicadores y estados offline

Los segmentos estadísticos de las Figuras 9.2 y 9.3 son referencias de la distribución de Resultados y no errores de captura. Su interpretación corresponde al Usuario. Las validaciones de captura de la Figura 9.17 tienen una finalidad diferente y aplican los límites configurados antes de confirmar el Guardado. 

En la Figura 9.16, los estados locales explican el avance o la necesidad de revisión de la acción. No se confunden con el dominio físico del resultado de sincronización. El indicador de conexión tampoco modifica la Fecha/Hora operativa de la Inspección ni la prevalencia de la última modificación realizada. 

## 9.4. Matriz de trazabilidad visual

|**Figur**|**Caso de Uso relacionado**|**Reglas o requisitos**|**Sección**|
|---|---|---|---|
|**a**|||**visual**|
|9.1|CU-BC03-01, CU-BC03-03,|RN-001, RN-002, RN-020, RN-SEG-|9.2.1|
||CU-BC03-04, CU-BC02-01,|001, RNF-009||
||CU-BC01-08, CU-BC04-01|||

<!-- pdf p.340 -->
|**Figur**<br>**a**|**Caso de Uso relacionado**|**Reglas o requisitos**|**Sección**<br>**visual**|
|---|---|---|---|
|9.2|CU-CD-07, CU-BC03-04|RN-029, RN-GRF-001, RN-GRF-002,<br>RN-GRF-003, RN-GRF-004, RN-<br>GRF-005, RN-GRF-006|9.2.2|
|9.3|CU-BC03-04|RN-029, RN-DEC-003, RN-DEC-004,<br>RN-GRF-006|9.2.3|
|9.4|CU-BC03-01|RN-001, RN-002, RN-011, RN-020,<br>RS-002|9.2.4|
|9.5|CU-CD-03, CU-CD-04, CU-<br>BC03-01|RN-010, RN-011, RN-012, RN-013,<br>RN-014, RN-017, RN-022, RN-025,<br>RN-026, RN-027, RN-038, RN-040|9.2.5|
|9.6|CU-BC03-01|RN-010, RN-015, RS-001, RS-002,<br>RS-008|9.2.6|
|9.7|CU-BC03-02, CU-CD-04|RN-013, RN-014, RN-016, RN-028,<br>RN-040|9.2.7|
|9.8|CU-CD-06, CU-BC03-03|RN-020, RN-029, RNF-010, RNF-011|9.2.8|
|9.9|CU-BC02-01|RN-005, RN-006, RN-031, RN-035,<br>RN-038, RNF-010|9.2.9|
|9.10|CU-BC02-01|RN-005, RN-007, RN-008, RN-025,<br>RN-031, RN-032, RS-006|9.2.10|
|9.11|CU-BC02-01|RN-006, RN-007, RN-008, RN-009,<br>RN-025, RN-027, RN-038|9.2.11|
|9.12|CU-BC01-01, CU-BC01-04,<br>CU-BC01-05, CU-BC01-06|RN-001, RN-002, RN-004, RN-028,<br>RN-036, RN-SEG-001|9.2.12|
|9.13|CU-BC01-08|RN-001, RN-004, RN-028, RN-036,<br>RN-037|9.2.13|
|9.14|CU-BC05-02|RS-011, RNF-004, RNF-005, RNF-<br>012|9.2.14|
|9.15|CU-BC04-01|RN-018, RN-019, RN-020, RN-021,<br>RS-010, RNF-009|9.2.15|
|9.16|CU-CD-05, CU-BC06-02|RN-030, RS-008, RS-012, RNF-003,<br>RNF-006, RNF-007|9.2.16|
|9.17|CU-BC03-01, CU-CD-03, CU-<br>CD-04|RN-023, RN-026, RN-027, RN-DEC-<br>001, RN-DEC-002, RN-VAL-001, RN-<br>VAL-002, RNF-001|9.2.17|
|9.18|CU-BC03-01|RNF-001, RNF-002, RNF-004|9.2.18|

<!-- pdf p.341 -->
La relación con un CU identifica el objetivo funcional representado y no crea una nueva operación. Las decisiones, validaciones y excepciones completas se desarrollan en los Capítulos 4 y 5; las referencias RN, RS y RNF conservan sus definiciones maestras en los Capítulos 7 y 8.
