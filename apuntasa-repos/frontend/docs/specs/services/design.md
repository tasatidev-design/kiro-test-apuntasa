# Gestión de Servicios: diseño

```
features/services/
├── index.ts, services.routes.ts            # ruta madre con providers; hijas estructura, catalogo, auditoria
├── domain/
│   ├── services.messages.ts                # literales MSG-* y textos propios
│   ├── form-types.ts                       # catálogo transversal de Tipos (solo consulta)
│   ├── models/services.model.ts            # StructureNode, StructureChangeSet, CatalogRow, AuditEntry…
│   ├── ports/services.repository.port.ts   # getStructure, saveStructure (idempotente), catálogo y auditoría
│   └── rules/                              # puras, sin Angular
│       ├── structure.rules.ts              # árbol, efectividad, validación de nombre y padre, RN-028
│       ├── structure-draft.rules.ts        # agregar, renombrar, cambiar estado y diff contra lo confirmado
│       ├── structure-changes.rules.ts      # applyChangeSet: revalidación del servidor, todo o nada
│       ├── catalog.rules.ts                # filas, filtros múltiples y etiquetas sin ambigüedad
│       └── audit.rules.ts                  # filtros, fechas y evidencia de un guardado
├── application/
│   ├── use-cases/                          # load-structure, save-structure, catálogo, search-audit
│   └── facades/                            # structure.facade, catalog.facade, audit.facade
├── infrastructure/
│   ├── adapters/services.repository.mock.ts   # MOCK: aplica applyChangeSet y audita cada guardado
│   ├── mock/services.mock-data.ts             # catálogo del demo + Congelado, inactivos y auditoría previa
│   └── providers.ts
├── testing/fixtures.ts
└── ui/
    ├── pages/                              # services (pestañas), structure, catalog, audit
    └── components/                         # structure-column
```

- **Edición por lotes.** `StructureFacade` mantiene `baseline` (lo confirmado) y `working` (lo que se edita). `diffStructure` calcula altas, renombrados y cambios de estado; eso es lo que viaja en «Guardar configuración». Descartar vuelve a `baseline` sin llamar al servidor. Los elementos nuevos llevan identidad provisional (`new:n`) y el servidor devuelve la definitiva.
- **Una sola regla de validación.** `structure.rules` valida al editar (feedback inmediato) y `applyChangeSet` la repite sobre el estado final como lo hará el servidor. Comprueba contra el resultado final, de modo que inactivar de abajo hacia arriba o reactivar padre e hijo en una misma edición es válido.
- **Todo o nada.** Si hay una sola violación no se confirma nada y cada elemento recibe su motivo, que la pantalla muestra bajo ese elemento.
- **Guardado idempotente (FE-04).** Cada edición lleva un `operationId` y se renueva tras guardar o descartar. Una falla sin respuesta es incierta (MSG-006): se conserva la edición y el reintento primero consulta `findStructureOperation`.
- **Efectividad.** `effectiveStatus` distingue `INACTIVE` (estado propio) de `NOT_EFFECTIVE` (activo bajo un padre inactivo). El Catálogo y la estructura lo muestran distinto.
- **Catálogo.** Una fila por cadena hasta su último elemento; en Equipo se repite por Tipo de Formulario existente. Los filtros aplican `OR` dentro de un filtro y `AND` entre filtros. Las etiquetas repetidas («Equipo 01») se distinguen con sus ancestros. Consulta solo lo confirmado (no la edición en curso).
- **Auditoría.** Cada guardado confirmado crea una operación con un evento por campo cambiado (`buildAuditEntry`), visible en la pestaña Auditoría. El actor es provisional.
- **Pestañas como rutas.** `unsavedChangesGuard` en `estructura` cubre el cambio de pestaña; `beforeunload` cubre el cierre de la ventana. La pestaña Auditoría exige `AUDITORIA_CONSULTAR` (`canMatch`).
- **Compartido nuevo:** `app-multi-select-field` (selección múltiple accesible).
- **Mock → backend:** reemplazar `ServicesRepositoryMock` en `providers.ts`. El servidor debe revalidar permiso y reglas en cada llamada, resolver concurrencia y auditar con la identidad real.
