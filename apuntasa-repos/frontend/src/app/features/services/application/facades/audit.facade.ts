import { Injectable, computed, inject, signal } from '@angular/core';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { DEFAULT_PAGE_SIZE } from '../../../../shared/ui/pagination/pagination.component';
import type { AuditEntry, AuditFilters } from '../../domain/models/services.model';
import { EMPTY_AUDIT_FILTERS } from '../../domain/rules/audit.rules';
import { SearchAuditUseCase } from '../use-cases/search-audit.use-case';

export type AuditResultState = 'loading' | 'error' | 'empty' | 'data';

/**
 * Auditoría de Cambios (CU-BC05-02): consulta de solo lectura. Buscar aplica los filtros
 * editados; paginar usa el criterio ya aplicado. Abrir el detalle no modifica evidencia.
 */
@Injectable()
export class AuditFacade {
  private readonly searchAudit = inject(SearchAuditUseCase);
  private readonly user = inject(CurrentUserStore);

  private readonly _filters = signal<AuditFilters>(EMPTY_AUDIT_FILTERS);
  private readonly _applied = signal<AuditFilters | null>(null);
  private readonly _entries = signal<readonly AuditEntry[]>([]);
  private readonly _total = signal(0);
  private readonly _page = signal(1);
  private readonly _pageSize = signal(DEFAULT_PAGE_SIZE);
  private readonly _resultState = signal<AuditResultState>('loading');
  private readonly _message = signal<string | null>(null);
  private readonly _dateError = signal<string | null>(null);
  private readonly _detail = signal<AuditEntry | null>(null);
  private requestId = 0;

  readonly filters = this._filters.asReadonly();
  readonly entries = this._entries.asReadonly();
  readonly total = this._total.asReadonly();
  readonly page = this._page.asReadonly();
  readonly pageSize = this._pageSize.asReadonly();
  readonly resultState = this._resultState.asReadonly();
  readonly message = this._message.asReadonly();
  readonly dateError = this._dateError.asReadonly();
  readonly detail = this._detail.asReadonly();
  readonly canAudit = computed(() => this.user.can('AUDITORIA_CONSULTAR'));

  init(): Promise<void> {
    return this.run(this._filters(), 1, this._pageSize());
  }

  setFilter<K extends keyof AuditFilters>(key: K, value: AuditFilters[K]): void {
    this._filters.update((f) => ({ ...f, [key]: value }));
    this._dateError.set(null);
  }

  search(): Promise<void> {
    return this.run(this._filters(), 1, this._pageSize());
  }

  clear(): Promise<void> {
    this._filters.set(EMPTY_AUDIT_FILTERS);
    return this.run(EMPTY_AUDIT_FILTERS, 1, this._pageSize());
  }

  retry(): Promise<void> {
    return this.run(this._applied() ?? this._filters(), this._page(), this._pageSize());
  }

  changePage(page: number): Promise<void> {
    return this.run(this._applied() ?? this._filters(), page, this._pageSize());
  }

  changePageSize(size: number): Promise<void> {
    this._pageSize.set(size);
    return this.run(this._applied() ?? this._filters(), 1, size);
  }

  openDetail(entry: AuditEntry): void {
    this._detail.set(entry);
  }

  closeDetail(): void {
    this._detail.set(null);
  }

  private async run(filters: AuditFilters, page: number, pageSize: number): Promise<void> {
    const id = ++this.requestId;
    this._message.set(null);
    this._dateError.set(null);
    this._resultState.set('loading');
    const result = await this.searchAudit.execute(filters, { page, pageSize }, this.canAudit());
    if (id !== this.requestId) return;
    if (result.status === 'INVALID') {
      this._dateError.set(result.message);
      this._resultState.set(this._applied() ? (this._total() === 0 ? 'empty' : 'data') : 'empty');
      return;
    }
    if (result.status !== 'OK') {
      this._message.set(result.message);
      this._resultState.set('error');
      return;
    }
    this._applied.set(filters);
    this._page.set(page);
    this._entries.set(result.page.entries);
    this._total.set(result.page.total);
    this._resultState.set(result.page.total === 0 ? 'empty' : 'data');
  }
}
