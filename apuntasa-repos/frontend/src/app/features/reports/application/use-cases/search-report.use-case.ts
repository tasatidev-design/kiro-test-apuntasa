import { Injectable, inject } from '@angular/core';
import {
  ReportError,
  type PageRequest,
  type ReportFilters,
  type ReportPage,
} from '../../domain/models/report.model';
import { ReportRepositoryPort } from '../../domain/ports/report.repository.port';
import { validateReportPeriod } from '../../domain/rules/report-period.rules';
import { REPORTS_MESSAGES as MSG } from '../../domain/reports.messages';

export type PeriodErrors = ReturnType<typeof validateReportPeriod>;

export type SearchReportResult =
  | { readonly status: 'INVALID'; readonly errors: PeriodErrors }
  | { readonly status: 'OK'; readonly page: ReportPage }
  | { readonly status: 'ERROR'; readonly message: string };

/** Mensaje funcional de una falla de consulta o exportación. */
export function messageForError(error: unknown, fallback: string): string {
  if (error instanceof ReportError) {
    if (error.kind === 'FORBIDDEN') return MSG.noPermission;
    if (error.kind === 'OUT_OF_SCOPE') return MSG.outOfScope;
  }
  return fallback;
}

/**
 * Consulta de Reportes (CU-BC03-03). Valida el período antes de consultar y distingue una falla
 * de un conjunto vacío: un fallo nunca se presenta como «sin resultados» (8.4.2).
 */
@Injectable()
export class SearchReportUseCase {
  private readonly repository = inject(ReportRepositoryPort);

  async execute(filters: ReportFilters, request: PageRequest): Promise<SearchReportResult> {
    const errors = validateReportPeriod(filters.dateFrom, filters.dateTo);
    if (Object.keys(errors).length > 0) return { status: 'INVALID', errors };
    try {
      return { status: 'OK', page: await this.repository.search(filters, request) };
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.queryFailed) };
    }
  }
}
