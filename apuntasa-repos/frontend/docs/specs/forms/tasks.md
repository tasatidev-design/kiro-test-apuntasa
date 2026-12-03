# Gestión de Formularios: tareas

## Parte 1: inventario, consulta y estado

- [x] Permisos por rol, menú filtrado, guard de ruta y `/sin-acceso`
- [x] Compartido: `xlsx-writer` en `core/files` y filtros dependientes genéricos (`facets`)
- [x] Dominio: modelos, mensajes, puerto y reglas (filtros, activación, etiquetas, resumen)
- [x] Aplicación: casos de uso y facades de inventario y detalle
- [x] Infraestructura: adaptador mock con paginación en servidor, reglas de reactivación y exportación XLSX
- [x] UI: filtros, tabla y tarjetas, paginación, detalle de solo lectura y marcador del editor
- [x] Pruebas de FM-001 a FM-016
- [x] Verificación visual (1440 y 390 px)
- [ ] Validar con el equipo funcional los textos propios de `requirements.md`
- [ ] FM-017 en el servidor: revalidación de permisos y auditoría (BC05)
- [ ] Adaptador HTTP y tipos generados desde el OpenAPI del backend

## Parte 2: editor de alta y edición (pendiente)

- [ ] Datos del Formulario: Nombre, Negocio, Categoría, Proceso, Equipo, Tipo y Sedes de aplicación
- [ ] Constructor de Preguntas: Numérico, Texto, Opción Múltiple y Título/División
- [ ] Rango de Valor (RN-007), Especificación, Unidad y formato decimal
- [ ] Configuración por Sede: ocultar Pregunta y Especificación propia
- [ ] Bloqueos de FA-01.3 con Resultados registrados (MSG-010) y confirmación FA-03 (MSG-077)
- [ ] Validaciones MSG-011 a 014, 055, 064, 065 y 067 a 069
- [ ] Salida con cambios sin guardar (`unsavedChangesGuard`)
