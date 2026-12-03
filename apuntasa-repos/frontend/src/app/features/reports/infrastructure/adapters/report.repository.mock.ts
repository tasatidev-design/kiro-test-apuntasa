import { Injectable, inject } from '@angular/core';
import { Clock } from '../../../../core/time/clock';
import { formatIsoDate } from '../../../../shared/util/format';
import {
  ALL,
  ReportError,
  type PageRequest,
  type ReportContext,
  type ReportFile,
  type ReportFilters,
  type ReportPage,
  type ReportRow,
} from '../../domain/models/report.model';
import { ReportRepositoryPort } from '../../domain/ports/report.repository.port';
import { isWithinScope } from '../../domain/rules/context-filter.rules';
import { describeFilters } from '../../domain/rules/filter-summary.rules';
import { buildReportWorkbook } from '../export/report-workbook';
import { buildMockRows, MOCK_CONTEXTS } from '../mock/reports.mock-data';

const LATENCY_MS = 250;
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Adaptador MOCK. Pagina y filtra como lo hará el servidor: `search` devuelve solo la página
 * pedida y el total; `exportAll` recorre todo el conjunto filtrado, no la página.
 */
@Injectable()
export class ReportRepositoryMock extends ReportRepositoryPort {
  private readonly clock = inject(Clock);
  private data: readonly ReportRow[] | null = null;

  override async getContexts(): Promise<ReportContext[]> {
    await wait(LATENCY_MS);
    return [...MOCK_CONTEXTS];
  }

  override async search(filters: ReportFilters, request: PageRequest): Promise<ReportPage> {
    await wait(LATENCY_MS);
    const all = this.matching(filters);
    const start = (request.page - 1) * request.pageSize;
    return { rows: all.slice(start, start + request.pageSize), total: all.length };
  }

  override async exportAll(filters: ReportFilters): Promise<ReportFile> {
    await wait(LATENCY_MS);
    const rows = this.matching(filters);
    const blob = await buildReportWorkbook({
      rows,
      filters: describeFilters(filters, MOCK_CONTEXTS),
      generatedAt: `${formatIsoDate(this.clock.today())} ${this.clock.currentTime()} (America/Lima)`,
    });
    return {
      blob,
      fileName: `NOVA_Descarga_Reportes_${filters.dateFrom}_${filters.dateTo}.xlsx`,
    };
  }

  private matching(filters: ReportFilters): ReportRow[] {
    const selection = {
      businessId: filters.businessId,
      siteId: filters.siteId,
      categoryId: filters.categoryId,
      processId: filters.processId,
      equipmentId: filters.equipmentId,
      formTypeId: filters.formTypeId,
    };
    // Una combinación fuera del alcance se rechaza; no equivale a «sin resultados».
    if (!isWithinScope(MOCK_CONTEXTS, selection)) throw new ReportError('OUT_OF_SCOPE');

    const allowed = MOCK_CONTEXTS.filter(
      (c) =>
        (selection.businessId === ALL || c.business.id === selection.businessId) &&
        (selection.siteId === ALL || c.site.id === selection.siteId) &&
        (selection.categoryId === ALL || c.category.id === selection.categoryId) &&
        (selection.processId === ALL || c.process.id === selection.processId) &&
        (selection.equipmentId === ALL || c.equipment.id === selection.equipmentId) &&
        (selection.formTypeId === ALL || c.formType.id === selection.formTypeId),
    );
    const keys = new Set(
      allowed.map((c) =>
        [c.business.label, c.site.label, c.process.label, c.equipment.label, c.formType.label].join(
          '|',
        ),
      ),
    );
    this.data ??= buildMockRows(this.clock.today());
    return this.data.filter(
      (r) =>
        r.date >= filters.dateFrom &&
        r.date <= filters.dateTo &&
        keys.has([r.business, r.site, r.process, r.equipment, r.formType].join('|')),
    );
  }
}
