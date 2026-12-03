# Gestión de Servicios: tareas

- [x] Dominio: modelos, mensajes, puerto y reglas (estructura, borrador, cambios, catálogo, auditoría)
- [x] Aplicación: casos de uso y facades de estructura, catálogo y auditoría
- [x] Infraestructura: adaptador mock con revalidación todo o nada, idempotencia y auditoría de cada guardado
- [x] Compartido: selector múltiple (`app-multi-select-field`)
- [x] UI: contenedor con pestañas, estructura de cuatro niveles con edición por lotes, catálogo con filtros múltiples y auditoría con detalle
- [x] Rutas hijas con `unsavedChangesGuard` y `canMatch` por permiso de auditoría
- [x] Pruebas de SV-001 a SV-013, CT-001 a CT-007 y AU-001 a AU-006
- [x] Verificación visual (1440 y 390 px) y flujo de edición, guardado, auditoría y catálogo de extremo a extremo
- [ ] Servidor: revalidación de permisos, concurrencia entre administradores, identidad real del actor y auditoría persistente (AU-007)
- [ ] Sedes: la incorporación o retiro de Sedes del contexto la solicita el Owner a TI; no tiene pantalla en esta vista (5.0.3)
- [ ] Validar con el equipo funcional los textos propios de `requirements.md`
- [ ] Validar con el equipo funcional si la auditoría debe ofrecer exportación (CU-BC05-02 sección 20)
- [ ] Adaptador HTTP y tipos generados desde el OpenAPI del backend
