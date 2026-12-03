# Descarga de Reportes: diseño

```
features/reports/
├── index.ts, reports.routes.ts            # providers de la ruta
├── domain/
│   ├── reports.messages.ts                # literales MSG-* y textos propios
│   ├── report-columns.ts                  # 11 columnas, mismo orden en pantalla y archivo
│   ├── models/report.model.ts             # ReportContext, ReportFilters, ReportRow, ReportError…
│   ├── ports/report.repository.port.ts    # getContexts, search (página), exportAll (todo)
│   └── rules/                             # puras, sin Angular
│       ├── report-period.rules.ts         # fechas, Desde ≤ Hasta y 12 meses
│       ├── context-filter.rules.ts        # opciones válidas y filtro prioritario
│       ├── export-sheets.rules.ts         # partición en hojas de 1.048.575 filas
│       ├── filter-summary.rules.ts        # filtros en texto para el archivo
│       └── row-groups.rules.ts            # tarjetas por Inspección (vista compacta)
├── application/
│   ├── use-cases/                         # search-report, export-report, load-report-contexts
│   └── facades/reports.facade.ts          # signals: filtros, criterio vigente, página, estado
├── infrastructure/
│   ├── adapters/report.repository.mock.ts # MOCK: pagina y filtra como el servidor
│   ├── mock/reports.mock-data.ts          # ~2.000 filas deterministas en 30 días
│   ├── export/xlsx-writer.ts              # OOXML mínimo con fflate (carga diferida)
│   ├── export/report-workbook.ts          # hojas de datos + hoja «Contexto»
│   └── providers.ts
├── testing/fixtures.ts
└── ui/
    ├── pages/reports/                     # contenedor delgado
    └── components/                        # report-filters, report-results
```

- **Criterio vigente vs. filtros editados.** Buscar usa los filtros en edición y los fija como criterio vigente. Paginar, actualizar y descargar usan siempre ese criterio; por eso editar un filtro solo marca los resultados como desactualizados (`stale`) y bloquea la descarga.
- **Falla ≠ vacío.** `SearchReportUseCase` devuelve `OK | INVALID | ERROR`; el estado `error` nunca se muestra como «sin resultados».
- **Exportación.** `ExportReportUseCase` valida permiso y existencia de resultados; el puerto devuelve el archivo del criterio completo. En el mock el XLSX se arma en el navegador; con backend lo prepara el servidor (tarea con progreso para conjuntos extensos).
- **XLSX.** Cadenas en línea (no se evalúan como fórmulas), números reales con `numFmt` 0 / 0.0 / 0.00, cabecera con estilo y panel congelado. Se partió en `xlsx-writer` (formato) y `report-workbook` (reparto de hojas y contexto). `fflate` se importa dinámicamente.
- **Responsive.** `Viewport` decide tabla o tarjetas sin duplicar el DOM. Los filtros siguen el mismo panel inferior que Gráficos de Control; «Descargar Excel» queda también en la cabecera de resultados en pantalla compacta.
- **Compartido nuevo:** `app-pagination`, `FileDownloader`, `Viewport`, utilidades `page-numbers`, `app-date-field` con mensaje de error y las capacidades REPORTES_ACTUALIZAR / REPORTES_EXPORTAR en `CurrentUserStore`.
- **Mock → backend:** reemplazar `ReportRepositoryMock` en `providers.ts`. El servidor debe aplicar permiso y alcance en cada llamada, incluida la descarga directa, y registrar la descarga.
