---
titulo: "5.0 Condiciones transversales de operación (introducción)"
tipo: transversal
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 96-96
---
# 5.0 Condiciones transversales de operación (introducción)

## 5. ESPECIFICACIÓN FUNCIONAL

Este capítulo especifica los objetivos funcionales del Usuario por Bounded Context. Cada CU agrupa acciones relacionadas y describe su secuencia, variantes, validaciones, información afectada y criterios verificables. Las coordinaciones de extremo a extremo se remiten al Capítulo 4. 

## 5.0. Condiciones transversales de operación

Las vistas y acciones no autorizadas permanecen ocultas. La autorización se verifica también al ejecutar la operación; el Administrador tiene acceso integral y, para los demás Usuarios, el alcance vigente delimita Negocio, Sede y Tipo de Formulario. Ninguna asignación de alcance crea permisos en Seguridad NOVA. 

|**Vista o acción**|**Administrad**<br>**or**|**Editor**|**Visualizador**|
|---|---|---|---|
|Gráficos y filtros; Ingreso en consulta; Resumen<br>del Día|Sí|Sí|Sí|
|Registrar, Nueva Inspección y editar una Hora|Sí|Sí|No|
|Consultar y descargar Reportes|Sí|Sí|Sí|
|Actualizar registros de la consulta de Reportes|Sí|Sí|No|
|Gestión de Formularios y sus acciones|Sí|No|No|
|Gestión de Servicios y Configurar Accesos|Sí|No|No|

La jerarquía lógica es Negocio → Categoría de Proceso → Proceso → Equipo. Planta/Sede es una dimensión de aplicación relacionada con Negocio. Los selectores consumen relaciones existentes y no crean combinaciones por concatenar nombres o separar denominaciones con barras. 

En este ámbito se aplican Valor obligatorio, Especificación opcional y Unidad general común; RN-007, RN-008, RN-026 y RN-027 y la sección 7.3.4 precisan límites, contención, bloqueo y advertencia. 

El Guardado y activación del Formulario cumplen RN-045; el retiro y la reincorporación de aplicaciones por Sede cumplen RN-051. 

La aplicación por Sede mantiene el ciclo de vida y la conservación de identidad definidos en RN-051, sin cambiar el estado global del Formulario por retirar una aplicación. 

La Hora operativa y el día de registro se rigen por RN-010 y RN-041. La captura conserva hasta dos decimales según la Pregunta; Gráficos presentan uno y Reportes conservan la precisión registrada, conforme a 7.3.4 y 7.3.5. 

Los seis atributos, su orden, nulabilidad y significado de autorización se definen en el Capítulo 6 y se detallan por entidad en 6.2. Su registro y consulta se aplican mediante BC05 y los criterios de este ámbito.
