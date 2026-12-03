# Ingreso de Resultados: tareas

- [x] Dominio: modelos, mensajes, puerto y reglas (día operativo, horas, validación, plan de guardado, resumen, alcance)
- [x] Aplicación: caso de uso de guardado, lecturas, facades de captura, resumen y sincronización
- [x] Infraestructura: adaptador mock con persistencia local y escenarios (inactivo, ambiguo, sin Formulario)
- [x] UI: contexto, procesos, captura por hora, Nueva Inspección, Resumen, pendientes, responsive
- [x] Compartido: modal, confirmación, toast, reloj de Lima, conexión, guardia de cambios sin guardar
- [x] Pruebas de IR-001 a IR-022
- [x] Verificación visual contra el demo y las figuras 9.4 a 9.7 (1440 y 390 px)
- [ ] IR-023 y servidor: auditoría BC05, revalidación de permisos/alcance, atomicidad del guardado
- [ ] Sincronización completa (CU-BC06-02 / CU-CD-05): estados "Requiere revisión", reenvío vinculado, descarte con motivo, conflictos de versión (MSG-050/051/052), sesión vencida (MSG-076)
- [ ] MSG-003 y MSG-020 desde el servidor (hoy solo hay control por rol en la UI)
- [ ] Validar con el equipo funcional los textos propios listados en `requirements.md`
- [ ] Adaptador HTTP y tipos generados desde el OpenAPI del backend
- [ ] Selector de rol para demostración (hoy solo por código)
