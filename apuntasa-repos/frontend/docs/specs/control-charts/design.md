# Gráficos de Control: diseño

```
features/control-charts/
├── index.ts                       # API pública: CONTROL_CHARTS_ROUTES
├── control-charts.routes.ts       # ruta '' con providers
├── domain/
│   ├── control-charts.messages.ts # literales MSG-003/020/031/033/036/037/038/039/060
│   ├── models/control-chart.model.ts
│   ├── ports/control-chart.repository.port.ts   # getCatalog, getVariables, getVariableDetail
│   └── rules/                     # puras, sin Angular
│       ├── control-stats.rules.ts     # mean, sampleStdDev, summarizeSeries, limitVisiblePoints
│       ├── chart-model.rules.ts       # ChartModel (presentación) y avisos
│       ├── filter-cascade.rules.ts    # optionsFor, normalizeFilters, contextLabel
│       └── period.rules.ts
├── application/
│   ├── use-cases/                 # get-operational-catalog, get-chart-variables, get-chart-detail
│   └── facades/control-charts.facade.ts   # signals: filters, status, charts, detail
├── infrastructure/
│   ├── adapters/control-chart.repository.mock.ts   # MOCK (latencia 200 ms)
│   ├── mock/control-charts.mock-data.ts            # datos del demo
│   └── providers.ts               # CONTROL_CHARTS_PROVIDERS
├── testing/fixtures.ts            # builders y FakeControlChartRepository
└── ui/
    ├── pages/control-charts/      # contenedor delgado
    └── components/                # chart-filters, chart-card, control-chart-plot (SVG), chart-detail-dialog, metric-list
```

- **Estados:** `loading | error | empty | data` en la facade. `requestId` descarta respuestas fuera de orden (consulta y detalle).
- **Contexto aplicado:** los chips y el subtítulo del detalle muestran el contexto de la última consulta, no los filtros en edición.
- **Gráfico:** SVG calculado por `buildPlotGeometry` (función pura). El ancho se mide con `ResizeObserver`. Etiquetas de valor hasta 24 puntos; más puntos conservan el tooltip `<title>`.
- **Detalle:** `<dialog>` nativo con `showModal()` (foco atrapado, Escape, fondo). Degrada a atributo `open` donde no existe `showModal`.
- **Mock → backend:** reemplazar `ControlChartRepositoryMock` por un adaptador HTTP en `providers.ts`. El backend debe aplicar permisos y alcance (RS-003); la UI no los sustituye.
- **Compartido nuevo:** `app-select-field`, `app-date-field`, `app-alert-message`, `shared/util/{format,paginate}.ts` y las primitivas CSS (`.card`, `.btn`, `.chip`, `.data-table`, `.note`) en `src/styles.css`.
