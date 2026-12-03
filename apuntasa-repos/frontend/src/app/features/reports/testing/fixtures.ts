import {
  ReportError,
  type Option,
  type PageRequest,
  type ReportContext,
  type ReportFile,
  type ReportFilters,
  type ReportPage,
  type ReportRow,
} from '../domain/models/report.model';
import { ReportRepositoryPort } from '../domain/ports/report.repository.port';

const opt = (id: string, label: string): Option => ({ id, label });

export function aContext(overrides: Partial<ReportContext> = {}): ReportContext {
  return {
    business: opt('b1', 'HyAP'),
    site: opt('s1', 'Callao'),
    category: opt('c1', 'Harina'),
    process: opt('p1', 'Cocina - Prensa'),
    equipment: opt('e1', 'Cocina'),
    formType: opt('CTP', 'CTP'),
    ...overrides,
  };
}

/** Tres combinaciones: dos de HyAP (Callao y Chimbote) y una de Omega. */
export function someContexts(): ReportContext[] {
  return [
    aContext(),
    aContext({ formType: opt('CTQ', 'CTQ') }),
    aContext({
      site: opt('s2', 'Chimbote'),
      category: opt('c1', 'Harina'),
      process: opt('p2', 'Descarga'),
      equipment: opt('e2', 'Tolva 01'),
    }),
    {
      business: opt('b2', 'Omega'),
      site: opt('s3', 'Pucusana'),
      category: opt('c2', 'Omega'),
      process: opt('p3', 'Proceso Omega'),
      equipment: opt('e3', 'Equipo Omega 01'),
      formType: opt('CTQ', 'CTQ'),
    },
  ];
}

export function aRow(overrides: Partial<ReportRow> = {}): ReportRow {
  return {
    date: '2026-09-08',
    time: '12:00',
    business: 'HyAP',
    site: 'Callao',
    category: 'Harina',
    process: 'Cocina - Prensa',
    equipment: 'Cocina',
    formType: 'CTP',
    question: 'Temperatura',
    value: '82.5',
    unit: '°C',
    numeric: true,
    decimals: 1,
    ...overrides,
  };
}

export function rows(count: number): ReportRow[] {
  return Array.from({ length: count }, (_, i) =>
    aRow({ question: `Pregunta ${i + 1}`, value: String(i) }),
  );
}

export function defaultFilters(overrides: Partial<ReportFilters> = {}): ReportFilters {
  return {
    dateFrom: '2026-09-01',
    dateTo: '2026-09-08',
    businessId: 'ALL',
    siteId: 'ALL',
    categoryId: 'ALL',
    processId: 'ALL',
    equipmentId: 'ALL',
    formTypeId: 'ALL',
    ...overrides,
  };
}

/** Puerto falso en memoria: programable, con fallos y registro de llamadas. */
export class FakeReportRepository extends ReportRepositoryPort {
  contexts: ReportContext[] = someContexts();
  data: ReportRow[] = rows(60);
  failContexts = false;
  searchError: ReportError | null = null;
  exportError: ReportError | null = null;
  readonly searches: { filters: ReportFilters; request: PageRequest }[] = [];
  readonly exports: ReportFilters[] = [];
  /** Si se define, `search` espera a que se resuelva (para probar respuestas fuera de orden). */
  gate: Promise<void> | null = null;

  override getContexts(): Promise<ReportContext[]> {
    return this.failContexts
      ? Promise.reject(new Error('contexts'))
      : Promise.resolve(this.contexts);
  }

  override async search(filters: ReportFilters, request: PageRequest): Promise<ReportPage> {
    this.searches.push({ filters, request });
    const snapshot = this.data;
    if (this.gate) await this.gate;
    if (this.searchError) throw this.searchError;
    const start = (request.page - 1) * request.pageSize;
    return { rows: snapshot.slice(start, start + request.pageSize), total: snapshot.length };
  }

  override exportAll(filters: ReportFilters): Promise<ReportFile> {
    this.exports.push(filters);
    if (this.exportError) return Promise.reject(this.exportError);
    return Promise.resolve({ fileName: 'reporte.xlsx', blob: new Blob(['x']) });
  }
}
