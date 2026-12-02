---
titulo: "9. Mockups y wireframes"
tipo: ui
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 282-305
---
# 9. Mockups y wireframes

## 9. MOCKUPS Y WIREFRAMES

Este capítulo presenta la representación visual de NOVA APUNTASA mediante wireframes de sus vistas operativas, configuraciones y estados de interacción. Las figuras permiten identificar dónde se selecciona el contexto, se captura información, se consultan Resultados y se administran las definiciones y alcances del módulo. 

Las ilustraciones representan el comportamiento definido en los Capítulos 4 y 5. Las reglas maestras corresponden al Capítulo 7 y las condiciones de calidad al Capítulo 8. Cada ficha relaciona una figura real con los Casos de Uso y reglas que la sustentan, sin repetir sus flujos completos. 

Los textos entre corchetes son marcadores de datos variables o de áreas de interfaz; no representan registros cargados ni mensajes literales aprobados. La distribución de las figuras permite reconocer controles y estados, sin convertir ejemplos de disposición en nuevas funciones o permisos. La visualización de cada opción está condicionada a la autorización correspondiente. 

## 9.1. Inventario de vistas y representaciones

|**Figur**<br>**a**|**Vista o representación**|**BC responsable**|
|---|---|---|
|9.1|Navegación general y contexto|Transversal|
|9.2|Gráficos de Control|APU-BC03 — Registro<br>Resultados|
|9.3|Detalle de Gráfico de Control|APU-BC03 — Registro<br>Resultados|

<!-- pdf p.283 -->
|**Figur**<br>**a**|**Vista o representación**|**BC responsa**|**ble**|
|---|---|---|---|
|9.4|Ingreso de Resultados y selección de<br>contexto|APU-BC03 —<br>Resultados|Registro|
|9.5|Ingreso de Resultados y captura por Hora|APU-BC03 —<br>Resultados|Registro|
|9.6|Nueva Inspección|APU-BC03 —<br>Resultados|Registro|
|9.7|Resumen de Datos del Día|APU-BC03 —<br>Resultados|Registro|
|9.8|Descarga de Reportes|APU-BC03 —<br>Resultados|Registro|
|9.9|Gestión de Formularios e inventario|APU-BC02 —<br>Formularios|Gestión|
|9.10|Edición de Formulario y Preguntas|APU-BC02 —<br>Formularios|Gestión|
|9.11|Configurar Formulario por Planta/Sede|APU-BC02 —<br>Formularios|Gestión|
|9.12|Gestión de Servicios y Estructura Maestra|APU-BC01 —<br>Operativa|Estructura|
|9.13|Catálogo Consolidado|APU-BC01 —<br>Operativa|Estructura|
|9.14|Auditoría de Cambios|APU-BC05 —|Auditoría Funcional|
|9.15|Configurar Accesos y alcance de datos|APU-BC04 —|Alcance Datos|
|9.16|Captura offline y estado de sincronización|APU-BC06 —<br>Offline|Sincronización|
|9.17|Validación y confirmación de descarte|APU-BC03 —<br>Resultados|Registro|
|9.18|Presentación responsive de captura|Transversal||

La navegación principal contiene Gráficos de Control, Ingreso de Resultados, Descarga de Reportes, Gestión de Formularios, Gestión de Servicios y Configurar Accesos. Nueva Inspección y Resumen pertenecen a la experiencia de captura. El Catálogo Consolidado y la Auditoría de Cambios se sitúan en Gestión de Servicios. La sincronización acompaña al registro y no se presenta como una administración independiente de estados físicos.

<!-- pdf p.284 -->
## 9.2. Mockups y Wireframes por vista

Las fichas siguientes identifican el propósito y las partes relevantes de cada representación. El actor funcional es el Usuario con capacidad autorizada y alcance vigente aplicable. La matriz de 9.4 reúne la correspondencia entre las figuras, los CU y sus reglas. 

## 9.2.1. Navegación general y contexto

**BC responsable:** Transversal 

**Casos de Uso:** CU-BC03-01, CU-BC03-03, CU-BC03-04, CU-BC02-01, CU-BC01-08, CUBC04-01 

**Finalidad:** Identificar la ubicación de cada vista dentro del módulo y el contexto utilizado por la operación. 

**Figura 9.1. Navegación general y contexto** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Menú de seis vistas principales, título de la vista y contexto operativo. 

**Estados relevantes:** Vista autorizada visible y seleccionada; opciones no autorizadas ausentes. 

**Notas funcionales:** El menú no administra identidad ni capacidades. La secuencia visible de filtros no convierte Sede en padre de Categoría. 

**Reglas y requisitos relacionados:** RN-001, RN-002, RN-020, RN-SEG-001, RNF-009. 

## 9.2.2. Gráficos de Control

**BC responsable:** APU-BC03 — Registro Resultados
![Diagrama/mockup — pág. 284](../assets/p284.png)


<!-- pdf p.285 -->
**Casos de Uso:** CU-CD-07, CU-BC03-04 

**Finalidad:** Presentar los Resultados numéricos del período y los indicadores de cada Pregunta del contexto seleccionado. 

**Figura 9.2. Gráficos de Control** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Filtros de selección única, período, Generar gráficos, tarjeta por Pregunta numérica y Ver detalle. 

**Estados relevantes:** Sin registros: estado sin datos. Con un registro: valor y promedio. Con muestra suficiente: desviación y segmentos. 

**Notas funcionales:** Cada serie corresponde a una Pregunta numérica; no se mezclan Sedes o Equipos. Las líneas representan posiciones esquemáticas de los segmentos, sin valores operativos. 

**Reglas y requisitos relacionados:** RN-029, RN-GRF-001, RN-GRF-002, RN-GRF-003, RN-GRF-004, RN-GRF-005, RN-GRF-006. 

## 9.2.3. Detalle de Gráfico de Control

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-BC03-04
![Diagrama/mockup — pág. 285](../assets/p285.png)


<!-- pdf p.286 -->
**Finalidad:** Relacionar los indicadores y la serie visual con los valores que componen la gráfica. 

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
![Diagrama/mockup — pág. 286](../assets/p286.png)


<!-- pdf p.287 -->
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
![Diagrama/mockup — pág. 287](../assets/p287.png)


<!-- pdf p.288 -->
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
![Diagrama/mockup — pág. 288](../assets/p288.png)


<!-- pdf p.289 -->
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
![Diagrama/mockup — pág. 289](../assets/p289.png)


<!-- pdf p.290 -->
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
![Diagrama/mockup — pág. 290](../assets/p290.png)


<!-- pdf p.291 -->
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
![Diagrama/mockup — pág. 291](../assets/p291.png)


<!-- pdf p.292 -->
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
![Diagrama/mockup — pág. 292](../assets/p292.png)


<!-- pdf p.293 -->
**Figura 9.10. Edición de Formulario y Preguntas** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes: Nombre, codigo_formulario opcional, Equipo, Tipo, Sedes de aplicación, naturaleza y título de Pregunta, codigo_variable, obligatoriedad, Unidad y rangos generales.** 

**Estados relevantes:** Edición de definición, configuración según naturaleza y validaciones de datos requeridos o límites inconsistentes. 

**Notas funcionales: El ID interno de Pregunta es automático e independiente del código de negocio. codigo_variable es obligatorio para Preguntas que generan Respuesta y NULL para Título/División. La configuración visible se adapta a la naturaleza de cada Pregunta.** 

**Reglas y requisitos relacionados:** RN-005, RN-007, RN-008, RN-025, RN-031, RN-032, RS-006. 

## 9.2.11. Configurar Formulario por Planta/Sede

**BC responsable:** APU-BC02 — Gestión Formularios 

**Casos de Uso:** CU-BC02-01 

**Finalidad:** Particularizar la aplicación del Formulario en las Sedes agregadas explícitamente.
![Diagrama/mockup — pág. 293](../assets/p293.png)


<!-- pdf p.294 -->
## Figura 9.11. Configurar Formulario por Planta/Sede

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Selección de Sede aplicada, visibilidad de Pregunta, Unidad específica y Especificación específica. 

**Estados relevantes:** Sin particularidad: configuración general efectiva. Con particularidad: Unidad y Especificación específicas. Pregunta oculta: sin obligatoriedad en esa Sede. 

**Notas funcionales:** El ocultamiento por Sede se conserva como configuración vigente y es distinto de los controles anteriores retirados. La Sede no redefine el Rango de Valor general. 

**Reglas y requisitos relacionados:** RN-006, RN-007, RN-008, RN-009, RN-025, RN-027, RN-038. 

## 9.2.12. Gestión de Servicios y Estructura Maestra

**BC responsable:** APU-BC01 — Estructura Operativa 

**Casos de Uso:** CU-BC01-01, CU-BC01-04, CU-BC01-05, CU-BC01-06 

**Finalidad:** Administrar elementos de la jerarquía conservando sus identidades y estados.
![Diagrama/mockup — pág. 294](../assets/p294.png)


<!-- pdf p.295 -->
**Figura 9.12. Gestión de Servicios y Estructura Maestra** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Pestañas de Estructura, Catálogo y Auditoría; selección jerárquica; Agregar, Editar y Guardar configuración según autorización. 

**Estados relevantes:** Elemento ACTIVO o INACTIVO y descendientes efectivos o no efectivos por el estado del padre. 

**Notas funcionales:** La jerarquía visible es Negocio, Categoría, Proceso y Equipo. Tipo de Formulario se representa separado como catálogo transversal. La edición conserva ID y no habilita eliminación física. 

**Reglas y requisitos relacionados:** RN-001, RN-002, RN-004, RN-028, RN-036, RN-SEG001. 

## 9.2.13. Catálogo Consolidado

**BC responsable:** APU-BC01 — Estructura Operativa 

**Casos de Uso:** CU-BC01-08 

**Finalidad:** Consultar las relaciones operativas y los Tipos aplicables sin modificar su estructura.
![Diagrama/mockup — pág. 295](../assets/p295.png)


<!-- pdf p.296 -->
**Figura 9.13. Catálogo Consolidado** 

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Filtros de Negocio, Categoría, Proceso, Equipo y Tipo; tabla de relaciones y estado. 

**Estados relevantes:** Catálogo con coincidencias o estado sin datos. 

**Notas funcionales:** La asociación visible con Tipo procede de Formularios y aplicaciones existentes; no crea una relación estructural Proceso → Tipo. El filtro no configura alcance ni cambia estados. 

**Reglas y requisitos relacionados:** RN-001, RN-004, RN-028, RN-036, RN-037. 

**9.2.14. Auditoría de Cambios** 

**BC responsable:** APU-BC05 — Auditoría Funcional 

**Casos de Uso:** CU-BC05-02 

**Finalidad:** Reconocer las operaciones funcionales auditadas sobre los maestros.
![Diagrama/mockup — pág. 296](../assets/p296.png)


<!-- pdf p.297 -->
## Figura 9.14. Auditoría de Cambios

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Fecha/Hora, Usuario, Acción realizada y Detalle dentro de Gestión de Servicios. 

**Estados relevantes:** Vista autorizada con eventos o sin eventos; no se presenta a Usuarios sin capacidad de consulta. 

**Notas funcionales:** Acción realizada identifica la operación y reemplaza la columna Permiso. La consulta de Auditoría no registra navegación ordinaria como cambio ni sustituye los datos operativos. 

**Reglas y requisitos relacionados:** RS-011, RNF-004, RNF-005, RNF-012. 

## 9.2.15. Configurar Accesos y alcance de datos

**BC responsable:** APU-BC04 — Alcance Datos 

**Casos de Uso:** CU-BC04-01 

**Finalidad:** Asignar y revisar el alcance de datos de un Usuario que ya existe en Seguridad NOVA.
![Diagrama/mockup — pág. 297](../assets/p297.png)


<!-- pdf p.298 -->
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
![Diagrama/mockup — pág. 298](../assets/p298.png)


<!-- pdf p.299 -->
## Figura 9.16. Captura offline y estado de sincronización

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Indicador de conexión, estado local de acciones y Sincronizar ahora como respaldo del procesamiento automático. 

**Estados relevantes: Por sincronizar, Sincronizando, Sincronizado o Requiere revisión; resultados del servidor APLICADA, RECHAZADA o DUPLICADA.** 

**Notas funcionales:** Las filas ilustran estados alternativos y no registros simultáneos de una misma acción. La última modificación realizada prevalece conservando Hora operativa; el estado local no agrega estados físicos al MER. 

**Reglas y requisitos relacionados:** RN-030, RS-008, RS-012, RNF-003, RNF-006, RNF007. 

## 9.2.17. Validación y confirmación de descarte

**BC responsable:** APU-BC03 — Registro Resultados 

**Casos de Uso:** CU-BC03-01, CU-CD-03, CU-CD-04 

**Finalidad:** Representar las respuestas de interfaz ante una captura inválida o un intento de abandonar cambios sin guardar.
![Diagrama/mockup — pág. 299](../assets/p299.png)


<!-- pdf p.300 -->
## Figura 9.17. Validación y confirmación de descarte

**Actor:** Usuario con capacidad funcional autorizada y alcance vigente aplicable. 

**Controles relevantes:** Campo afectado, área de error bajo el campo, acción de Guardado impedida y confirmación de descarte. 

**Estados relevantes:** Dato inválido corregible, cambios sin guardar o retorno a captura conservada. 

**Notas funcionales:** Las leyendas entre corchetes describen áreas de la respuesta y no son textos literales de mensajes. El wireframe no agrega un mensaje aprobado ni determina un mecanismo visual único para impedir Guardado. 

**Reglas y requisitos relacionados:** RN-023, RN-026, RN-027, RN-DEC-001, RN-DEC-002, RN-VAL-001, RN-VAL-002, RNF-001. 

## 9.2.18. Presentación responsive de captura

**BC responsable:** Transversal 

**Casos de Uso:** CU-BC03-01 

**Finalidad:** Mantener utilizables los controles y la información en una presentación compacta.
![Diagrama/mockup — pág. 300](../assets/p300.png)


<!-- pdf p.301 -->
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
![Diagrama/mockup — pág. 301](../assets/p301.png)


<!-- pdf p.302 -->
## 9.3.2. Captura e independencia entre Fechas y Horas

Las Figuras 9.5, 9.6 y 9.7 distinguen la Hora seleccionada, las Horas con información registrada y la preparación de una nueva captura. Los marcadores HH:MM representan Horas reales, no posiciones artificiales Hora01/Hora02. Seleccionar una Hora recupera sus valores o presenta una captura vacía; no arrastra Respuestas desde otra Fecha/Hora. 

Las Figuras 9.5 y 9.11 separan la captura de la configuración general y particular por Sede. En la captura, los errores de obligatoriedad, precisión y ambos rangos efectivos se asocian al campo correspondiente. En configuración por Sede se muestran las particularidades de Unidad, Especificación y visibilidad sin trasladar allí el Rango de Valor general. 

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

<!-- pdf p.303 -->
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

|**Figur**<br>**a**|**Caso de Uso relacionado**|**Reglas o requisitos**|**Sección**<br>**visual**|
|---|---|---|---|
|9.1|CU-BC03-01, CU-BC03-03,|RN-001, RN-002, RN-020, RN-SEG-|9.2.1|
||CU-BC03-04, CU-BC02-01,|001, RNF-009||
||CU-BC01-08, CU-BC04-01|||

<!-- pdf p.304 -->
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

<!-- pdf p.305 -->
La relación con un CU identifica el objetivo funcional representado y no crea una nueva operación. Las decisiones, validaciones y excepciones completas se desarrollan en los Capítulos 4 y 5; las referencias RN, RS y RNF conservan sus definiciones maestras en los Capítulos 7 y 8.
