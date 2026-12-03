import { Injectable, inject } from '@angular/core';
import type { ReportFile, ReportFilters } from '../../domain/models/report.model';
import { ReportRepositoryPort } from '../../domain/ports/report.repository.port';
import { REPORTS_MESSAGES as MSG } from '../../domain/reports.messages';
import { messageForError } from './search-report.use-case';

export interface ExportReportInput {
  /** Criterio de la última búsqueda, no los filtros que se estén editando. */
  readonly filters: ReportFilters;
  /** Total de coincidencias de esa búsqueda. */
  readonly total: number;
  readonly canExport: boolean;
}

export type ExportReportResult =
  | { readonly status: 'BLOCKED'; readonly message: string }
  | { readonly status: 'OK'; readonly file: ReportFile }
  | { readonly status: 'ERROR'; readonly message: string };

/**
 * Descarga de Excel. Exporta todas las coincidencias del criterio, no solo la página visible.
 * Sin permiso o sin resultados no se genera ningún archivo (CA-CD-06-004/005); una falla no
 * entrega un archivo incompleto (CA-CD-06-009).
 */
@Injectable()
export class ExportReportUseCase {
  private readonly repository = inject(ReportRepositoryPort);

  async execute(input: ExportReportInput): Promise<ExportReportResult> {
    if (!input.canExport) return { status: 'BLOCKED', message: MSG.noPermission };
    if (input.total <= 0) return { status: 'BLOCKED', message: MSG.noResults };
    try {
      return { status: 'OK', file: await this.repository.exportAll(input.filters) };
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.exportFailed) };
    }
  }
}
