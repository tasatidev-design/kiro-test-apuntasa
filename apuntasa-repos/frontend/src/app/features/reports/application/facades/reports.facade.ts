import { Injectable, computed, inject, signal } from '@angular/core';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { FileDownloader } from '../../../../core/files/file-downloader';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { Clock } from '../../../../core/time/clock';
import { DEFAULT_PAGE_SIZE } from '../../../../shared/ui/pagination/pagination.component';
import {
  type ContextKey,
  type ReportContext,
  type ReportFilters,
  type ReportRow,
} from '../../domain/models/report.model';
import { REPORTS_MESSAGES as MSG } from '../../domain/reports.messages';
import {
  ALL_CONTEXT,
  normalizeSelection,
  optionsFor,
} from '../../domain/rules/context-filter.rules';
import { addDays } from '../../domain/rules/report-period.rules';
import { ExportReportUseCase } from '../use-cases/export-report.use-case';
import { LoadReportContextsUseCase } from '../use-cases/load-report-contexts.use-case';
import { SearchReportUseCase, type PeriodErrors } from '../use-cases/search-report.use-case';

export type ReportsState = 'loading' | 'error' | 'no-scope' | 'ready';
export type ResultState = 'idle' | 'loading' | 'error' | 'empty' | 'data';

/** Días hacia atrás del período inicial (hoy y los 7 días previos). */
const DEFAULT_RANGE_DAYS = 7;

/**
 * Estado de Descarga de Reportes (CU-BC03-03, CU-CD-06). Buscar consulta con los filtros
 * editados; paginar, actualizar y descargar usan siempre el criterio de la última búsqueda.
 * Cambiar un filtro invalida la descarga hasta volver a buscar.
 */
@Injectable()
export class ReportsFacade {
  private readonly loadContexts = inject(LoadReportContextsUseCase);
  private readonly searchReport = inject(SearchReportUseCase);
  private readonly exportReport = inject(ExportReportUseCase);
  private readonly clock = inject(Clock);
  private readonly user = inject(CurrentUserStore);
  private readonly downloader = inject(FileDownloader);
  private readonly toast = inject(ToastService);

  private readonly _contexts = signal<readonly ReportContext[]>([]);
  private readonly _state = signal<ReportsState>('loading');
  private readonly _filters = signal<ReportFilters>(this.defaultFilters());
  private readonly _periodErrors = signal<PeriodErrors>({});
  private readonly _applied = signal<ReportFilters | null>(null);
  private readonly _stale = signal(false);
  private readonly _rows = signal<readonly ReportRow[]>([]);
  private readonly _total = signal(0);
  private readonly _page = signal(1);
  private readonly _pageSize = signal(DEFAULT_PAGE_SIZE);
  private readonly _resultState = signal<ResultState>('idle');
  private readonly _message = signal<string | null>(null);
  private readonly _exporting = signal(false);
  private requestId = 0;

  readonly state = this._state.asReadonly();
  readonly filters = this._filters.asReadonly();
  readonly periodErrors = this._periodErrors.asReadonly();
  readonly stale = this._stale.asReadonly();
  readonly rows = this._rows.asReadonly();
  readonly total = this._total.asReadonly();
  readonly page = this._page.asReadonly();
  readonly pageSize = this._pageSize.asReadonly();
  readonly resultState = this._resultState.asReadonly();
  /** Mensaje de error de la consulta o de la descarga (role=alert). */
  readonly message = this._message.asReadonly();
  readonly exporting = this._exporting.asReadonly();
  readonly noScopeMessage = MSG.noScopeAssigned;

  readonly options = computed(() => optionsFor(this._contexts(), this._filters()));
  readonly canUpdate = computed(() => this.user.can('REPORTES_ACTUALIZAR'));
  readonly canExport = computed(() => this.user.can('REPORTES_EXPORTAR'));
  readonly loading = computed(() => this._resultState() === 'loading');
  /** Descargar: con permiso, búsqueda vigente con resultados y sin otra descarga en curso. */
  readonly canDownload = computed(
    () =>
      this.canExport() &&
      !!this._applied() &&
      !this._stale() &&
      this._total() > 0 &&
      this._resultState() === 'data' &&
      !this._exporting(),
  );

  async init(): Promise<void> {
    this._state.set('loading');
    try {
      const contexts = await this.loadContexts.execute();
      this._contexts.set(contexts);
      this._state.set(contexts.length === 0 && !this.user.isAdministrator() ? 'no-scope' : 'ready');
    } catch {
      this._state.set('error');
    }
  }

  setContext(key: ContextKey, value: string): void {
    const next = normalizeSelection(this._contexts(), { ...this._filters(), [key]: value }, key);
    this._filters.update((f) => ({ ...f, ...next }));
    this.invalidate();
  }

  setDate(key: 'dateFrom' | 'dateTo', value: string): void {
    this._filters.update((f) => ({ ...f, [key]: value }));
    this._periodErrors.set({});
    this.invalidate();
  }

  clear(): void {
    this.requestId++;
    this._filters.set(this.defaultFilters());
    this._periodErrors.set({});
    this._applied.set(null);
    this._stale.set(false);
    this._rows.set([]);
    this._total.set(0);
    this._page.set(1);
    this._message.set(null);
    this._resultState.set('idle');
  }

  /** Buscar: consulta con los filtros editados y vuelve a la primera página. */
  search(): Promise<void> {
    return this.run(this._filters(), 1, this._pageSize());
  }

  /** Actualizar registros: repite la consulta del criterio vigente (no de los filtros editados). */
  async refresh(): Promise<void> {
    const applied = this._applied();
    if (!this.canUpdate() || !applied) return;
    await this.run(applied, this._page(), this._pageSize());
  }

  /** Reintenta lo último que se pidió con el mismo criterio (o busca si aún no hay ninguno). */
  retry(): Promise<void> {
    const applied = this._applied();
    return applied ? this.run(applied, this._page(), this._pageSize()) : this.search();
  }

  async changePage(page: number): Promise<void> {
    const applied = this._applied();
    if (applied) await this.run(applied, page, this._pageSize());
  }

  async changePageSize(size: number): Promise<void> {
    const applied = this._applied();
    this._pageSize.set(size);
    if (applied) await this.run(applied, 1, size);
  }

  async download(): Promise<void> {
    const applied = this._applied();
    if (!applied || this._exporting()) return;
    this._exporting.set(true);
    this._message.set(null);
    try {
      const result = await this.exportReport.execute({
        filters: applied,
        total: this._total(),
        canExport: this.canExport(),
      });
      if (result.status === 'OK') {
        this.downloader.save(result.file.blob, result.file.fileName);
        this.toast.show(MSG.fileReady, 'success');
      } else {
        this._message.set(result.message);
      }
    } finally {
      this._exporting.set(false);
    }
  }

  // ---------- internos ----------

  private async run(filters: ReportFilters, page: number, pageSize: number): Promise<void> {
    const id = ++this.requestId;
    this._message.set(null);
    this._resultState.set('loading');
    const result = await this.searchReport.execute(filters, { page, pageSize });
    if (id !== this.requestId) return;

    if (result.status === 'INVALID') {
      this._periodErrors.set(result.errors);
      this._resultState.set(this._applied() ? 'data' : 'idle');
      return;
    }
    if (result.status === 'ERROR') {
      // Se conservan filtros y criterio anterior para reintentar; no se simula un conjunto vacío.
      this._message.set(result.message);
      this._resultState.set('error');
      return;
    }
    this._periodErrors.set({});
    this._applied.set(filters);
    this._stale.set(false);
    this._page.set(page);
    this._rows.set(result.page.rows);
    this._total.set(result.page.total);
    this._resultState.set(result.page.total === 0 ? 'empty' : 'data');
  }

  private invalidate(): void {
    if (this._applied()) this._stale.set(true);
  }

  private defaultFilters(): ReportFilters {
    const today = this.clock.today();
    return { dateFrom: addDays(today, -DEFAULT_RANGE_DAYS), dateTo: today, ...ALL_CONTEXT };
  }
}
