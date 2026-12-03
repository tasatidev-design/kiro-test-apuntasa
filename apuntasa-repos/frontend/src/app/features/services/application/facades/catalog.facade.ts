import { Injectable, computed, inject, signal } from '@angular/core';
import { DEFAULT_PAGE_SIZE } from '../../../../shared/ui/pagination/pagination.component';
import type {
  CatalogFilters,
  CatalogOptions,
  CatalogRow,
} from '../../domain/models/services.model';
import { EMPTY_CATALOG_FILTERS, hasCatalogFilters } from '../../domain/rules/catalog.rules';
import { LoadCatalogOptionsUseCase, SearchCatalogUseCase } from '../use-cases/catalog-use-cases';

export type CatalogFilterKey = keyof CatalogFilters;
export type CatalogState = 'loading' | 'error' | 'ready';
export type CatalogResultState = 'loading' | 'error' | 'empty' | 'data';

/**
 * Catálogo Consolidado (CU-BC01-08): relaciones existentes con filtros de selección múltiple.
 * Cada cambio de filtro consulta de nuevo; solo lee la configuración confirmada.
 */
@Injectable()
export class CatalogFacade {
  private readonly loadOptions = inject(LoadCatalogOptionsUseCase);
  private readonly searchCatalog = inject(SearchCatalogUseCase);

  private readonly _state = signal<CatalogState>('loading');
  private readonly _options = signal<CatalogOptions | null>(null);
  private readonly _filters = signal<CatalogFilters>(EMPTY_CATALOG_FILTERS);
  private readonly _rows = signal<readonly CatalogRow[]>([]);
  private readonly _total = signal(0);
  private readonly _page = signal(1);
  private readonly _pageSize = signal(DEFAULT_PAGE_SIZE);
  private readonly _resultState = signal<CatalogResultState>('loading');
  private readonly _message = signal<string | null>(null);
  private requestId = 0;

  readonly state = this._state.asReadonly();
  readonly options = this._options.asReadonly();
  readonly filters = this._filters.asReadonly();
  readonly rows = this._rows.asReadonly();
  readonly total = this._total.asReadonly();
  readonly page = this._page.asReadonly();
  readonly pageSize = this._pageSize.asReadonly();
  readonly resultState = this._resultState.asReadonly();
  readonly message = this._message.asReadonly();
  readonly hasFilters = computed(() => hasCatalogFilters(this._filters()));

  async init(): Promise<void> {
    this._state.set('loading');
    const result = await this.loadOptions.execute();
    if (result.status === 'ERROR') {
      this._message.set(result.message);
      this._state.set('error');
      return;
    }
    this._options.set(result.options);
    this._state.set('ready');
    await this.run(this._filters(), 1, this._pageSize());
  }

  /** Reemplaza los valores seleccionados de un filtro y consulta de nuevo. */
  setFilter(key: CatalogFilterKey, ids: readonly string[]): Promise<void> {
    const next = { ...this._filters(), [key]: ids };
    this._filters.set(next);
    return this.run(next, 1, this._pageSize());
  }

  /** Limpiar filtros elimina las cinco selecciones y vuelve al conjunto completo. */
  clear(): Promise<void> {
    this._filters.set(EMPTY_CATALOG_FILTERS);
    return this.run(EMPTY_CATALOG_FILTERS, 1, this._pageSize());
  }

  /** Reintenta con los filtros conservados (MSG-008). */
  retry(): Promise<void> {
    return this.run(this._filters(), this._page(), this._pageSize());
  }

  changePage(page: number): Promise<void> {
    return this.run(this._filters(), page, this._pageSize());
  }

  changePageSize(size: number): Promise<void> {
    this._pageSize.set(size);
    return this.run(this._filters(), 1, size);
  }

  private async run(filters: CatalogFilters, page: number, pageSize: number): Promise<void> {
    const id = ++this.requestId;
    this._message.set(null);
    this._resultState.set('loading');
    const result = await this.searchCatalog.execute(filters, { page, pageSize });
    if (id !== this.requestId) return;
    if (result.status === 'ERROR') {
      this._message.set(result.message);
      this._resultState.set('error');
      return;
    }
    this._page.set(page);
    this._rows.set(result.page.rows);
    this._total.set(result.page.total);
    this._resultState.set(result.page.total === 0 ? 'empty' : 'data');
  }
}
