# Configurar Accesos: tareas

- [x] Dominio: modelos, mensajes, puerto y reglas (vigencias, superposición, combinación, cambios)
- [x] Aplicación: casos de uso y facade con selección de Usuario, resumen, modificación y guardado confirmado
- [x] Infraestructura: adaptador mock con revalidación todo o nada, idempotencia y datos vigentes, vencidos y futuros
- [x] UI: búsqueda de Usuario, formulario «Alcance de información», resumen con estados y diálogos de confirmación y de vigencia
- [x] Ruta con `unsavedChangesGuard` y aviso al cerrar la ventana
- [x] Pruebas de AC-001 a AC-016
- [x] Verificación visual y flujo de superposición, alta de varios Tipos y guardado de extremo a extremo
- [ ] AC-017 en el servidor: revalidación de permisos, concurrencia entre administradores y auditoría con anterior/nuevo, motivo, actor y fecha
- [ ] Servidor: resolución del alcance en cada operación de datos y retiro de combinaciones (MSG-020)
- [ ] Búsqueda de Usuarios paginada si Seguridad NOVA devuelve muchos resultados
- [ ] Validar con el equipo funcional los textos propios de `requirements.md`
- [ ] Adaptador HTTP y tipos generados desde el OpenAPI del backend
