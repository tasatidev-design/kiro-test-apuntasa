import { Provider } from '@angular/core';
import { ReportsFacade } from '../application/facades/reports.facade';
import { ExportReportUseCase } from '../application/use-cases/export-report.use-case';
import { LoadReportContextsUseCase } from '../application/use-cases/load-report-contexts.use-case';
import { SearchReportUseCase } from '../application/use-cases/search-report.use-case';
import { ReportRepositoryPort } from '../domain/ports/report.repository.port';
import { ReportRepositoryMock } from './adapters/report.repository.mock';

/** Composition root de la feature. Cambiar el adaptador mock por el HTTP al existir el backend. */
export const REPORTS_PROVIDERS: Provider[] = [
  { provide: ReportRepositoryPort, useClass: ReportRepositoryMock },
  LoadReportContextsUseCase,
  SearchReportUseCase,
  ExportReportUseCase,
  ReportsFacade,
];
