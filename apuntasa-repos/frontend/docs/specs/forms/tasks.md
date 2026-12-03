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

## Parte 2: editor de alta y edición

- [x] Dominio: borrador, edición inmutable, validación completa, bloqueos con Resultados y cadena de Equipo
- [x] Puerto y mock: catálogo del editor, guardado idempotente y reglas del servidor (superposición, nombre, estructura, bloqueos)
- [x] Aplicación: casos de uso de carga y guardado, y facade con descarte, guardado incierto y confirmaciones
- [x] UI: datos del Formulario, tarjetas de Pregunta (cuatro tipos, opciones, rangos) y configuración por Sede
- [x] Rutas `nuevo` y `:id/editar` con `unsavedChangesGuard`
- [x] «Ver» como el editor en modo consulta (reemplaza la página de detalle de la parte 1)
- [x] Pruebas de ED-001 a ED-019 y del modo consulta
- [x] Verificación visual (1440 y 390 px) y flujo de alta de extremo a extremo
- [ ] ED-020 en el servidor: concurrencia de activaciones, auditoría con anterior/nuevo, reutilizar la aplicación de una Sede reincorporada y límites originales de las Respuestas (RN-042)
- [ ] Inactivar una Pregunta u opción con Respuestas (hoy solo se informa MSG-064 y MSG-065)
- [ ] Validar con el equipo funcional si «Configurar sedes» debe seguir también como acción del inventario (Fig. 9.9)
- [ ] Validar con el equipo funcional el mínimo de opciones de una Opción múltiple
