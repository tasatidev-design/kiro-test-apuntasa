# Gestión de Formularios: diseño (parte 1)

```
features/forms/
├── index.ts, forms.routes.ts              # un contexto de DI para '', 'nuevo', ':id' y ':id/editar'
├── domain/
│   ├── forms.messages.ts                  # literales MSG-* y textos propios
│   ├── models/form.model.ts               # FormSummary, FormDetail, QuestionDefinition, StatusChangeResult, FormError
│   ├── ports/form.repository.port.ts      # getFilterContexts, search (página), getDetail, changeStatus, exportAll
│   └── rules/                             # puras, sin Angular
│       ├── form-filter.rules.ts           # filtros dependientes, búsqueda por texto y por Sede
│       ├── form-activation.rules.ts       # RN-045, RN-038 y nombre duplicado
│       ├── question-labels.rules.ts       # tipos, formato, rangos y particularidades por Sede
│       └── filter-summary.rules.ts        # filtros en texto para la hoja Contexto
├── application/
│   ├── use-cases/                         # search, get-detail, change-status, export, load-contexts
│   └── facades/                           # forms.facade (inventario) y form-detail.facade (Ver)
├── infrastructure/
│   ├── adapters/form.repository.mock.ts   # MOCK: filtra, ordena, pagina y valida la reactivación
│   ├── mock/forms.mock-data.ts            # catálogo del demo + 6 Formularios del demo + ~40 generados
│   ├── export/forms-workbook.ts           # hoja «Formularios» + hoja «Contexto»
│   └── providers.ts
├── testing/fixtures.ts
└── ui/
    ├── pages/                             # forms (inventario), form-detail (Ver), form-editor (marcador)
    └── components/                        # forms-filters, forms-table
```

- **Un Formulario, varias Sedes.** El inventario muestra una fila por Formulario con todas sus Sedes (RN-006). El filtro de Sede coincide con cualquiera de ellas.
- **Reactivación.** `validateActivation` es una regla pura reutilizada por el adaptador mock; con backend la aplica el servidor. El orden es estructura, superposición por Sede y nombre. El caso de uso traduce cada resultado al literal del catálogo.
- **Criterio vigente.** Igual que Reportes: Buscar fija el criterio; paginar, refrescar tras un cambio de estado y exportar usan ese criterio.
- **Datos de muestra.** Incluyen un Formulario inactivo para cada resultado de la reactivación: OK, superposición, nombre duplicado y estructura inválida. Un spec comprueba que los ACTIVOS no se superponen entre sí.
- **Permisos.** `permissionGuard('FORMULARIOS_CONSULTAR')` en la ruta y capacidades FORMULARIOS_ADMINISTRAR y FORMULARIOS_EXPORTAR en la facade. Solo el Administrador las tiene.
- **Compartido nuevo:** `core/files/xlsx-writer` (movido desde Reportes), `shared/util/facets` (filtros dependientes genéricos), `permissionGuard` y `ForbiddenComponent`.
- **Mock → backend:** reemplazar `FormRepositoryMock` en `providers.ts`. El servidor debe revalidar permiso en cada llamada, aplicar RN-038/RN-045 al activar y auditar cada cambio.
