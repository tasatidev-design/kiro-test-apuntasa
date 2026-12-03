# Ingreso de Resultados: diseño

```
features/results-entry/
├── index.ts, results-entry.routes.ts      # providers de la ruta + canDeactivate (cambios sin guardar)
├── domain/
│   ├── results-entry.messages.ts          # literales MSG-* y los textos propios
│   ├── models/results-entry.model.ts
│   ├── ports/results-entry.repository.port.ts
│   └── rules/                             # puras, sin Angular
│       ├── operational-day.rules.ts       # dayStatus (RN-041) y editability
│       ├── hours.rules.ts                 # grilla de horas, ancla y bloque visible
│       ├── answer-validation.rules.ts     # validateAnswer / validateForm, límites efectivos
│       ├── save-plan.rules.ts             # borrador, dirty y plan de guardado
│       ├── summary.rules.ts               # matriz Pregunta × Hora
│       └── access.rules.ts
├── application/
│   ├── use-cases/                         # save-inspection (reglas de guardado) + lecturas finas
│   └── facades/                           # results-entry, day-summary, offline-sync
├── infrastructure/
│   ├── adapters/results-entry.repository.mock.ts   # MOCK con localStorage
│   ├── mock/results-entry.mock-data.ts
│   └── providers.ts
├── testing/fixtures.ts                    # builders y FakeResultsEntryRepository
└── ui/
    ├── pages/results-entry/               # contenedor delgado
    └── components/                        # context-selector, process-grid, capture-toolbar,
                                           # equipment-selector, form-type-bar, connection-bar,
                                           # hour-strip, answer-form/answer-field,
                                           # new-inspection-dialog, day-summary-dialog,
                                           # pending-captures-dialog
```

- **Dónde está la regla.** `SaveInspectionUseCase` ordena los controles: escritura permitida → validación → al menos una Respuesta → confirmación (en línea) o guardado local. La UI solo refleja el resultado.
- **Dos pantallas en una página.** Contexto y captura son estados de la misma ruta (`screen`), como en el demo, con la flecha "volver" en la cabecera. Salir de la vista con cambios sin guardar pasa por `unsavedChangesGuard` y `beforeunload`.
- **Borrador.** `draft` guarda lo escrito; `dirty` compara contra la Inspección recuperada. Los errores solo se muestran en campos tocados o tras intentar guardar. Un `focusRequest` lleva el foco al primer campo inválido.
- **Respuestas fuera de orden.** Un contador de petición descarta respuestas antiguas al cambiar Equipo, Tipo o Fecha rápidamente.
- **Offline.** `ConnectionStore.online` decide entre `saveInspection` y `saveLocal`. `OfflineSyncFacade` sincroniza al volver la conexión y avisa a la pantalla para recargar el día. `simulatedOffline` existe solo en la fase mock.
- **Roles.** `CurrentUserStore.can()` oculta acciones; el backend debe revalidar (RS-003). `setRole()` es solo para pruebas y demostración.
- **Compartido nuevo:** `app-modal` (sobre `<dialog>`), `ConfirmService` + `<app-confirm-host>`, `ToastService`, `Clock` (America/Lima), `ConnectionStore`, `unsavedChangesGuard`, y `app-page-header` con botón volver y etiqueta de contexto.
- **Mock → backend:** reemplazar `ResultsEntryRepositoryMock` en `providers.ts`. El servidor debe aplicar permiso, alcance, día operativo, Formulario activo y unicidad Formulario/Sede + Fecha/Hora en cada escritura.
