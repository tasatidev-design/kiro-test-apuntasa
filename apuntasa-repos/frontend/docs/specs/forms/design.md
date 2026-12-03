# Gestión de Formularios: diseño

```
features/forms/
├── index.ts, forms.routes.ts              # un contexto de DI para '', 'nuevo', ':id' y ':id/editar'
├── domain/
│   ├── forms.messages.ts                  # literales MSG-* y textos propios
│   ├── models/form.model.ts               # FormSummary, FormDetail, QuestionDefinition, FormDefinitionInput, SaveFormResult, FormError
│   ├── models/form-draft.model.ts         # FormDraft, QuestionDraft, FormErrors (edición)
│   ├── ports/form.repository.port.ts      # …, getEditorCatalog, saveForm (idempotente), findSavedByOperation
│   └── rules/                             # puras, sin Angular
│       ├── form-filter.rules.ts           # filtros dependientes, búsqueda por texto y por Sede
│       ├── form-activation.rules.ts       # RN-045, RN-038 y nombre duplicado
│       ├── question-labels.rules.ts       # tipos, formato, rangos y particularidades por Sede
│       ├── filter-summary.rules.ts        # filtros en texto para la hoja Contexto
│       ├── form-draft.rules.ts            # edición inmutable del borrador y conversión a/desde el puerto
│       ├── form-draft.validation.ts       # validación completa (MSG-011 a 014, 055, 069, 080)
│       ├── form-locks.rules.ts            # bloqueos con Resultados y Equipo (MSG-010, 064, 065, 082)
│       └── equipment-cascade.rules.ts     # cadena Negocio → Equipo del editor
├── application/
│   ├── use-cases/                         # search, get-detail, change-status, export, load-contexts, load-form-editor, save-form
│   └── facades/                           # forms.facade (inventario), form-editor.facade (alta, edición y consulta)
├── infrastructure/
│   ├── adapters/form.repository.mock.ts   # MOCK: filtra, ordena, pagina y valida la reactivación
│   ├── mock/forms.mock-data.ts            # catálogo del demo + 6 Formularios del demo + ~40 generados
│   ├── export/forms-workbook.ts           # hoja «Formularios» + hoja «Contexto»
│   └── providers.ts
├── testing/fixtures.ts
└── ui/
    ├── pages/                             # forms (inventario), form-editor (alta, edición y Ver)
    └── components/                        # forms-filters, forms-table, form-definition-fields, question-card, site-config
```

- **Un Formulario, varias Sedes.** El inventario muestra una fila por Formulario con todas sus Sedes (RN-006). El filtro de Sede coincide con cualquiera de ellas.
- **Reactivación.** `validateActivation` es una regla pura reutilizada por el adaptador mock; con backend la aplica el servidor. El orden es estructura, superposición por Sede y nombre. El caso de uso traduce cada resultado al literal del catálogo.
- **Criterio vigente.** Igual que Reportes: Buscar fija el criterio; paginar, refrescar tras un cambio de estado y exportar usan ese criterio.
- **Datos de muestra.** Incluyen un Formulario inactivo para cada resultado de la reactivación: OK, superposición, nombre duplicado y estructura inválida. Un spec comprueba que los ACTIVOS no se superponen entre sí.
- **Permisos.** `permissionGuard('FORMULARIOS_CONSULTAR')` en la ruta y capacidades FORMULARIOS_ADMINISTRAR y FORMULARIOS_EXPORTAR en la facade. Solo el Administrador las tiene.
- **Compartido nuevo:** `core/files/xlsx-writer` (movido desde Reportes), `shared/util/facets` (filtros dependientes genéricos), `permissionGuard` y `ForbiddenComponent`.
- **Mock → backend:** reemplazar `FormRepositoryMock` en `providers.ts`. El servidor debe revalidar permiso en cada llamada, aplicar RN-038/RN-045 al activar y auditar cada cambio.

## Editor (parte 2)

- **Borrador separado de lo guardado.** `FormEditorFacade` edita un `FormDraft`; guardar lo convierte en `FormDefinitionInput`. Descartar la edición no toca datos y «quitar una particularidad» solo se aplica al guardar (CA-040 a 042). `dirty` compara una instantánea del borrador.
- **Operaciones puras.** Agregar, mover, duplicar, cambiar tipo, opciones y particularidades por Sede son funciones inmutables en `form-draft.rules.ts`; la facade solo coordina, limpia errores y llama a los casos de uso.
- **Validación en dos niveles.** `validateDraft` bloquea en pantalla (campo por campo, claves en `errorKeys`). El servidor repite todo y además decide lo que depende del conjunto: superposición, nombre duplicado, estructura y bloqueos con Resultados (`findLockViolation`, compartida con el adaptador mock).
- **Bloqueos con Resultados.** La pantalla deshabilita los campos bloqueados y muestra MSG-010; si un cliente alterado los enviara, el servidor devuelve `LOCKED`, `RESPONSES` o `EQUIPMENT_LOCKED`. `hasResponses` por Pregunta y opción distingue «no se elimina» (MSG-064/065) de «no cambia su significado» (MSG-010).
- **Guardado idempotente (FE-06).** Cada borrador lleva un `operationId`. Una falla sin respuesta se trata como incierta (MSG-066): se conserva la edición y el reintento primero consulta `findSavedByOperation`; solo repite si no se aplicó, con la misma identidad.
- **Orden posicional.** Preguntas y opciones se ordenan por su posición (subir y bajar), por lo que MSG-067 y MSG-068 no pueden ocurrir en la pantalla; el servidor debe validarlos igualmente.
- **Código Variable.** No existe en el modelo de pantalla. Las Preguntas guardadas se reenvían con su ID, de modo que el servidor conserva el código externo asociado.
- **Rutas.** `nuevo` y `:id/editar` comparten el mismo componente y el `unsavedChangesGuard`; el parámetro `id` llega por `withComponentInputBinding`.
- **Compartido nuevo:** `error` en `app-select-field` y estilo `aria-invalid` para `select`.
- **Ver es el editor en modo consulta.** La ruta `/formularios/:id` carga el mismo componente con `data: { mode: 'view' }`, que llega como `input` por `withComponentInputBinding`. Los controles de datos y Preguntas se deshabilitan con un `<fieldset disabled>`; `question-card` y `site-config` reciben `readOnly` para ocultar las acciones de edición (subir, bajar, duplicar, eliminar, agregar opción, definir y quitar particularidad). Las pestañas por Sede quedan activas. Se reutiliza así la misma presentación que Editar (como el demo) y no hay dos pantallas que mantener alineadas.
