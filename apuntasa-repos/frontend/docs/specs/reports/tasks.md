# Descarga de Reportes: tareas

- [x] Dominio: modelos, mensajes, puerto y reglas (período, filtros dependientes, hojas, resumen, tarjetas)
- [x] Aplicación: casos de uso de consulta y exportación y facade con criterio vigente
- [x] Infraestructura: adaptador mock con paginación en servidor y exportación XLSX completa
- [x] XLSX real: partes OOXML, estilos numéricos, hoja Contexto y partición por hoja
- [x] UI: filtros, resultados (tabla y tarjetas), paginación y panel móvil
- [x] Compartido: paginación, descargador de archivos, Viewport, errores bajo el campo en fechas
- [x] Pruebas de RP-001 a RP-019
- [x] Verificación visual (1440 y 390 px) y del archivo descargado con openpyxl
- [ ] RP-020 y RP-021 en el servidor: valores vigentes, Sedes retiradas, auditoría y revalidación de permisos
- [ ] Exportación como tarea con progreso para conjuntos extensos (hoy el mock responde en una sola llamada)
- [ ] Validar con el equipo funcional los textos propios de `requirements.md`
- [ ] Adaptador HTTP y tipos generados desde el OpenAPI del backend
