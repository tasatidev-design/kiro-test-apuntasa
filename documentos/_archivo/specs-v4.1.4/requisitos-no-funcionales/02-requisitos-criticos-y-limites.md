---
titulo: "8.3 Requisitos críticos y 8.4 condiciones de operación"
tipo: rnf
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 278-282
---
# 8.3 Requisitos críticos y 8.4 condiciones de operación

## 8.3. Requisitos críticos

Se consideran críticos los controles cuya ausencia compromete autorización, integridad, sincronización, trazabilidad o descarga de información. Esta identificación no asigna niveles numéricos de severidad ni sustituye la obligatoriedad de los restantes RNF.

<!-- pdf p.279 -->
## 8.3.1. Autorización efectiva

Requisitos: RNF-004; RNF-009. 

Condición crítica: Una operación protegida no se autoriza únicamente porque su control sea visible o exista alcance. 

Criterio de aceptación: La solicitud sin capacidad o fuera de alcance no consulta ni modifica el dato protegido. 

Reglas relacionadas: RN-020; RN-021; RS-003. 

## 8.3.2. Integridad del Guardado

Requisitos: RNF-003. 

Condición crítica: Una Inspección no se confirma parcialmente con respecto a sus Respuestas. 

Criterio de aceptación: La falla no comunica éxito ni conserva una nueva Inspección parcialmente confirmada. 

Reglas relacionadas: RN-010; RN-024; RS-001. 

## 8.3.3. Idempotencia offline

Requisitos: RNF-006. 

Condición crítica: La repetición de la misma acción no repite efectos funcionales. 

Criterio de aceptación: El reenvío se identifica como DUPLICADA sin nueva aplicación. 

Reglas relacionadas: RN-030; RS-012. 

## 8.3.4. Consistencia de sincronización

Requisitos: RNF-007; RNF-004. 

Condición crítica: La última modificación realizada prevalece después de la revalidación y conserva Hora operativa. 

Criterio de aceptación: Una modificación posterior offline no se sustituye por una anterior por razón del orden de recepción. 

Reglas relacionadas: RN-030; RS-008; RS-012. 

## 8.3.5. Auditoría funcional

Requisitos: RNF-005; RNF-012. 

Condición crítica: El cambio relevante es reconstruible y no se confunde con un error técnico. 

Criterio de aceptación: Se identifica actor, acción y objeto afectados; el logging técnico permanece separado. 

Reglas relacionadas: RS-011.

<!-- pdf p.280 -->
## 8.3.6. Exportación autorizada

Requisitos: RNF-010. 

Condición crítica: El archivo corresponde al conjunto filtrado autorizado y conserva la precisión registrada. 

Criterio de aceptación: La descarga no incorpora datos fuera de alcance ni se limita indebidamente a la página visible de Formularios. 

Reglas relacionadas: RN-020; RN-029; RN-DEC-004. 

## 8.4. Condiciones de operación y límites de parametrización

Las condiciones siguientes delimitan lo exigido funcionalmente y permiten comprobar la calidad sin convertir valores técnicos no establecidos en compromisos del módulo. No se fija una cifra de tiempo de respuesta, volumetría, concurrencia, disponibilidad o SLA. Los valores de capacidad e infraestructura no se deducen del prototipo, de la cantidad de tablas ni de ejemplos de cálculo. 

## 8.4.1. Disponibilidad y continuidad offline

La pérdida de conexión no se presenta como confirmación de una operación en servidor. El Usuario puede registrar, consultar y modificar la información disponible localmente y distinguir el Guardado local de la sincronización confirmada. La recuperación de conectividad activa la sincronización automática y permite el reintento manual previsto. Esta continuidad funcional no establece un porcentaje de disponibilidad del servicio ni tiempos de recuperación de infraestructura. 

Una acción que no puede aplicarse conserva un resultado diferenciable de una acción aplicada o duplicada. Una falla temporal no convierte por sí sola los datos locales en sincronizados ni autoriza a cambiar la identidad de una acción durante el reintento. La representación de estados locales debe mantener esa distinción sin ampliar el modelo físico. 

## 8.4.2. Rendimiento y volumen de información

RNF-011 exige paginación de Reportes para evitar la carga innecesaria de todos los registros en la vista. Esa exigencia no determina tamaño de página, número de Usuarios simultáneos, volumen máximo de datos ni tiempo límite de descarga. El resultado exportado debe corresponder a los filtros y al alcance aunque la consulta se presente por páginas. 

La verificación de desempeño conserva el conjunto funcional consultado, los filtros y la diferencia entre presentación paginada y exportación. No se aceptan alteraciones de precisión, eliminación de datos del período o ampliación de alcance como forma de reducir la carga. 

## 8.4.3. Conservación y observabilidad

El histórico conserva la capacidad de interpretar las Inspecciones y los cambios funcionales relevantes. RNF-008 no establece un plazo de purga, una política de archivo, ni un esquema de respaldo o recuperación. La eliminación física de Preguntas u opciones con Respuestas no es un mecanismo de reducción de histórico. 

RNF-012 exige registrar los errores técnicos mediante logging independiente. La Auditoría se reserva para cambios funcionales relevantes. No se impone una herramienta de

<!-- pdf p.281 -->
monitoreo, retención de logs o formato de infraestructura que no forme parte de las definiciones vigentes. 

## 8.4.4. Verificación integral de calidad

La revisión de la solución debe cubrir conjuntamente autorización, integridad, recuperación de información, precisión de exportación, interpretación histórica y sincronización. Las comprobaciones se realizan sin sustituir los Resultados operativos por datos de Auditoría ni presentar una operación local como confirmada en servidor. La definición de los RNF se mantiene independiente de una tecnología específica de implementación.

<!-- pdf p.282 -->
## 8.4.5. Correspondencia funcional de requisitos

|**Requisito**|**Capítulo de comportamiento**|**Reglas vinculadas**|
|---|---|---|
|RNF-001|CU-BC02-01; CU-BC03-01; CU-BC03-03; CU-<br>BC03-04; CU-BC04-01; CU-BC05-02|RN-011 a RN-017|
|RNF-002|CU-BC03-01; CU-BC03-02; CU-BC03-03; CU-<br>BC03-04; CU-BC02-01|RN-017; RN-DEC-002; RN-<br>VAL-002|
|RNF-003|CU-CD-03; CU-CD-04; CU-CD-05; CU-BC03-01|RN-010; RN-024; RS-001|
|RNF-004|CU-BC04-01; CU-CD-03; CU-CD-04; CU-CD-05;<br>CU-CD-06; CU-CD-07|RN-020; RN-021; RS-003|
|RNF-005|CU-BC05-02; CU-CD-03; CU-CD-04; CU-CD-05|RS-011|
|RNF-006|CU-CD-05; CU-BC06-02|RN-030; RS-012|
|RNF-007|CU-CD-05; CU-BC06-02; CU-CD-04|RN-030; RS-008; RS-012|
|RNF-008|CU-BC02-01; CU-BC03-03; CU-BC03-02; CU-<br>BC05-02|RN-028|
|RNF-009|CU-BC04-01; Capítulos 2, 3 y 6|RN-018 a RN-021|
|RNF-010|CU-CD-06; CU-BC03-03; CU-BC02-01|RN-020; RN-029; RN-DEC-004|
|RNF-011|CU-CD-06; CU-BC03-03|RN-029|
|RNF-012|CU-CD-03; CU-CD-04; CU-CD-05; CU-BC05-02|RS-011|
