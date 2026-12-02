---
titulo: "5.0.2 Fecha/hora, identidad y precisión de captura"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 99-100
---
# 5.0.2 Fecha/hora, identidad y precisión de captura

## 5.0.2. Fecha hora identidad y precisión de captura

La zona operativa es America/Lima. Hoy y la vigencia por día se determinan con referencia del servidor en esa zona. fecha_hora_inspeccion representa la Fecha/Hora local de la medición; las marcas de edición y recepción se conservan como instantes técnicos UTC y no sustituyen la hora de medición. Las fechas de auditoría se conservan en UTC y se presentan al Usuario en America/Lima, sin cambiar el instante almacenado. 

La identidad de Inspección es Formulario/Sede + Fecha/Hora operativa normalizada al minuto. Segundos y fracciones se almacenan en cero. 08:00 y 08:03 son Inspecciones distintas; no se agrupan por una frecuencia horaria. Navegar, cambiar Fecha/Hora y preparar Nueva Inspección no crean filas. Un Guardado válido crea o actualiza exactamente la Inspección seleccionada. 

La grilla ofrece las 24 horas redondas del día y las horas intermedias incorporadas por el Usuario. La cantidad visible se elige entre 4, 6, 8, 12 y 24, con 12 por defecto. Las horas se ordenan cronológicamente; las flechas recorren ese conjunto y se deshabilitan en sus extremos. Al abrir el día actual se presenta el bloque que contiene la hora actual; para un

<!-- pdf p.100 -->
día anterior se inicia en 00:00. Si se vuelve desde Resumen, se conserva la hora elegida. El número de horas visibles controla solo la presentación de la grilla. 

El registro y la corrección se habilitan exclusivamente en el día operativo de RN-041; una sincronización tardía conserva la captura original y no habilita su edición. 

Las Preguntas numéricas admiten como máximo dos cifras decimales, usando punto. El formato Entero admite cero decimales; el formato Decimal admite cero, una o dos. No se redondea una entrada con precisión excesiva para aceptarla. decimales expresa el máximo por Pregunta y toma valores 0, 1 o 2; 0 corresponde a Entero y 1 o 2 a Decimal. La presentación gráfica usa un decimal y las exportaciones conservan el valor registrado sin redondearlo a la presentación gráfica.
