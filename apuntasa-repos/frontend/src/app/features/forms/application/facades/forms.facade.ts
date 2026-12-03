import { Injectable, computed, inject, signal } from '@angular/core';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { FileDownloader } from '../../../../core/files/file-downloader';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { DEFAULT_PAGE_SIZE } from '../../../../shared/ui/pagination/pagination.component';
import type {
  FormFilterContext,
  FormFilters,
  FormStatus,
  FormSummary,
  StatusFilter,
} from '../../domain/models/form.model';
import { FORMS_MESSAGES as MSG, statusChangedMessage } from '../../domain/forms.messages';
import {
  ALL_CONTEXT,
  normalizeSelection,
  optionsFor,
  type FormContextKey,
} from '../../domain/rules/form-filter.rules';
import { ChangeFormStatusUseCase } from '../use-cases/change-form-status.use-case';
import { ExportFormsUseCase } from '../use-cases/export-forms.use-case';
import { LoadFormFilterContextsUseCase } from '../use-cases/load-form-filter-contexts.use-case';
import { SearchFormsUseCase } from '../use-cases/search-forms.use-case';

export type FormsState = 'loading' | 'error' | 'ready';
export type ResultState = 'loading' | 'error' | 'empty' | 'data';

const DEFAULT_FILTERS: FormFilters = { name: '', updatedBy: '', status: 'ALL', ...ALL_CONTEXT };

/**
 * Estado del inventario de Formularios (CU-BC02-01 FP-01, FA-04, FA-05). Al abrir carga el
 * inventario; Buscar aplica los filtros editados y fija el criterio vigente, que usan siempre
 * la paginación, la exportación y el refresco tras un cambio de estado.
 */
@Injectable()
export class FormsFacade {
  private readonly loadContexts = inject(LoadFormFilterContextsUseCase);
  private readonly searchForms = inject(SearchFormsUseCase);
  private readonly changeStatus = inject(ChangeFormStatusUseCase);
  private readonly exportForms = inject(ExportFormsUseCase);
  private readonly user = inject(CurrentUserStore);
  private readonly downloader = inject(FileDownloader);
  private readonly toast = inject(ToastService);
  private readonly confirm = inject(ConfirmService);

  private readonly _contexts = signal<readonly FormFilterContext[]>([]);
  private readonly _state = signal<FormsState>('loading');
  private readonly _filters = signal<FormFilters>(DEFAULT_FILTERS);
  private readonly _applied = signal<FormFilters | null>(null);
  private readonly _stale = signal(false);
  private readonly _rows = signal<readonly FormSummary[]>([]);
  private readonly _total = signal(0);
  private readonly _page = signal(1);
  private readonly _pageSize = signal(DEFAULT_PAGE_SIZE);
  private readonly _resultState = signal<ResultState>('loading');
  private readonly _message = signal<string | null>(null);
  private readonly _detail = signal<string | null>(null);
  private readonly _exporting = signal(false);
  private readonly _busyId = signal<string | null>(null);
  private requestId = 0;

  readonly state = this._state.asReadonly();
  readonly filters = this._filters.asReadonly();
  readonly stale = this._stale.asReadonly();
  readonly rows = this._rows.asReadonly();
  readonly total = this._total.asReadonly();
  readonly page = this._page.asReadonly();
  readonly pageSize = this._pageSize.asReadonly();
  readonly resultState = this._resultState.asReadonly();
  /** Aviso de error de consulta, exportación o cambio de estado (role=alert). */
  readonly message = this._message.asReadonly();
  /** Explicación adicional de un conflicto (por ejemplo, qué Formulario ya está activo). */
  readonly detail = this._detail.asReadonly();
  readonly exporting = this._exporting.asReadonly();
  readonly busyId = this._busyId.asReadonly();

  readonly options = computed(() => optionsFor(this._contexts(), this._filters()));
  readonly canAdminister = computed(() => this.user.can('FORMULARIOS_ADMINISTRAR'));
  readonly canExport = computed(() => this.user.can('FORMULARIOS_EXPORTAR'));
  readonly loading = computed(() => this._resultState() === 'loading');
  readonly canDownload = computed(
    () =>
      this.canExport() &&
      !!this._applied() &&
      !this._stale() &&
      this._total() > 0 &&
      this._resultState() === 'data' &&
      !this._exporting(),
  );

  /** Carga el catálogo de filtros y el inventario inicial (FP-01 paso 1). */
  async init(): Promise<void> {
    this._state.set('loading');
    try {
      this._contexts.set(await this.loadContexts.execute());
      this._state.set('ready');
    } catch {
      this._state.set('error');
      return;
    }
    await this.run(this._filters(), 1, this._pageSize());
  }

  setContext(key: FormContextKey, value: string): void {
    const next = normalizeSelection(this._contexts(), { ...this._filters(), [key]: value }, key);
    this._filters.update((f) => ({ ...f, ...next }));
    this.invalidate();
  }

  setText(key: 'name' | 'updatedBy', value: string): void {
    this._filters.update((f) => ({ ...f, [key]: value }));
    this.invalidate();
  }

  setStatusFilter(status: StatusFilter): void {
    this._filters.update((f) => ({ ...f, status }));
    this.invalidate();
  }

  /** Limpiar: restablece los filtros y vuelve a mostrar el inventario completo. */
  clear(): Promise<void> {
    this._filters.set(DEFAULT_FILTERS);
    return this.run(DEFAULT_FILTERS, 1, this._pageSize());
  }

  search(): Promise<void> {
    return this.run(this._filters(), 1, this._pageSize());
  }

  retry(): Promise<void> {
    const applied = this._applied() ?? this._filters();
    return this.run(applied, this._page(), this._pageSize());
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

  /** Inactivar pide confirmación; reactivar valida estructura, superposición y nombre. */
  async toggleStatus(form: FormSummary): Promise<void> {
    if (this._busyId() || !this.canAdminister()) return;
    const target: FormStatus = form.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    if (target === 'INACTIVE') {
      const accepted = await this.confirm.ask({
        title: 'Inactivar Formulario',
        message: `¿Inactivar «${form.name}»? Se impedirán nuevas capturas y la edición de sus Inspecciones. La definición y el histórico se conservan.`,
        confirmLabel: 'Inactivar',
        cancelLabel: 'Cancelar',
      });
      if (!accepted) return;
    }
    this._busyId.set(form.id);
    this.clearMessage();
    try {
      const result = await this.changeStatus.execute({
        id: form.id,
        status: target,
        canAdminister: this.canAdminister(),
      });
      if (result.status === 'OK') {
        this.toast.show(statusChangedMessage(result.form.name, target), 'success');
        const applied = this._applied();
        if (applied) await this.run(applied, this._page(), this._pageSize());
      } else {
        this._message.set(result.message);
        this._detail.set(result.status === 'REJECTED' ? result.detail : null);
      }
    } finally {
      this._busyId.set(null);
    }
  }

  async download(): Promise<void> {
    const applied = this._applied();
    if (!applied || this._exporting()) return;
    this._exporting.set(true);
    this.clearMessage();
    try {
      const result = await this.exportForms.execute({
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

  private async run(filters: FormFilters, page: number, pageSize: number): Promise<void> {
    const id = ++this.requestId;
    this.clearMessage();
    this._resultState.set('loading');
    const result = await this.searchForms.execute(filters, { page, pageSize });
    if (id !== this.requestId) return;
    if (result.status === 'ERROR') {
      this._message.set(result.message);
      this._resultState.set('error');
      return;
    }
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

  private clearMessage(): void {
    this._message.set(null);
    this._detail.set(null);
  }
}
