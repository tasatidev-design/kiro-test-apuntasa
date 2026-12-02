import { Injectable, computed, inject, signal } from '@angular/core';
import { CONTROL_CHARTS_MESSAGES as MSG } from '../../domain/control-charts.messages';
import type {
  ChartFilters,
  NumericVariable,
  OperationalCatalog,
} from '../../domain/models/control-chart.model';
import { buildChartModel, type ChartModel } from '../../domain/rules/chart-model.rules';
import {
  contextLabel,
  normalizeFilters,
  optionsFor,
} from '../../domain/rules/filter-cascade.rules';
import { validatePeriod } from '../../domain/rules/period.rules';
import { GetChartDetailUseCase } from '../use-cases/get-chart-detail.use-case';
import { GetChartVariablesUseCase } from '../use-cases/get-chart-variables.use-case';
import { GetOperationalCatalogUseCase } from '../use-cases/get-operational-catalog.use-case';

export type ViewStatus = 'loading' | 'error' | 'empty' | 'data';
export type DetailState =
  | { readonly status: 'closed' }
  | { readonly status: 'loading'; readonly variableId: string; readonly name: string }
  | { readonly status: 'error'; readonly variableId: string; readonly name: string }
  | { readonly status: 'ready'; readonly chart: ChartModel };

const NO_FILTERS: ChartFilters = {
  businessId: '',
  siteId: '',
  categoryId: '',
  processId: '',
  equipmentId: '',
  formTypeId: '',
  dateFrom: '',
  dateTo: '',
};

/**
 * Estado de la pantalla Gráficos de Control. La consulta solo ocurre al "Generar gráficos"
 * (CU-BC03-04 FP-01); cambiar un filtro no consulta. Protege contra respuestas fuera de orden.
 */
@Injectable()
export class ControlChartsFacade {
  private readonly getCatalog = inject(GetOperationalCatalogUseCase);
  private readonly getVariables = inject(GetChartVariablesUseCase);
  private readonly getDetail = inject(GetChartDetailUseCase);

  private readonly _catalog = signal<OperationalCatalog | null>(null);
  private readonly _filters = signal<ChartFilters>(NO_FILTERS);
  private readonly _applied = signal<ChartFilters | null>(null);
  private readonly _variables = signal<readonly NumericVariable[]>([]);
  private readonly _status = signal<ViewStatus>('loading');
  private readonly _validationError = signal<string | null>(null);
  private readonly _detail = signal<DetailState>({ status: 'closed' });
  private queryId = 0;
  private detailId = 0;

  readonly filters = this._filters.asReadonly();
  readonly status = this._status.asReadonly();
  readonly validationError = this._validationError.asReadonly();
  readonly detail = this._detail.asReadonly();
  readonly errorMessage = MSG.queryFailed;

  readonly options = computed(() => {
    const catalog = this._catalog();
    return catalog ? optionsFor(catalog, this._filters()) : null;
  });

  readonly charts = computed<readonly ChartModel[]>(() =>
    this._variables().map((variable) => buildChartModel(variable)),
  );

  /** Contexto y período de la última consulta; los chips reflejan lo que se está mostrando. */
  readonly appliedContext = computed(() => {
    const catalog = this._catalog();
    const applied = this._applied();
    return catalog && applied ? contextLabel(catalog, applied) : '';
  });
  readonly appliedPeriod = computed(() => this._applied());

  /** Carga el catálogo, fija los filtros por defecto y genera los gráficos iniciales. */
  async init(): Promise<void> {
    try {
      const catalog = await this.getCatalog.execute();
      this._catalog.set(catalog);
      this._filters.set(this.defaultFilters(catalog));
    } catch {
      this._status.set('error');
      return;
    }
    await this.generate();
  }

  setFilter<K extends keyof ChartFilters>(key: K, value: ChartFilters[K]): void {
    const catalog = this._catalog();
    if (!catalog) return;
    const next = { ...this._filters(), [key]: value };
    this._filters.set(normalizeFilters(catalog, next));
    this._validationError.set(null);
  }

  reset(): void {
    const catalog = this._catalog();
    if (!catalog) return;
    this._filters.set(this.defaultFilters(catalog));
    this._validationError.set(null);
  }

  async generate(): Promise<void> {
    const filters = this._filters();
    if (validatePeriod(filters.dateFrom, filters.dateTo) === 'inverted') {
      this._validationError.set(MSG.invertedPeriod);
      return;
    }
    this._validationError.set(null);

    const id = ++this.queryId;
    this._status.set('loading');
    try {
      const variables = await this.getVariables.execute(filters);
      if (id !== this.queryId) return;
      this._applied.set(filters);
      this._variables.set(variables);
      const hasData = variables.some((v) => v.observations.length > 0);
      this._status.set(hasData ? 'data' : 'empty');
    } catch {
      if (id !== this.queryId) return;
      this._status.set('error');
    }
  }

  async openDetail(variableId: string): Promise<void> {
    const applied = this._applied();
    const chart = this.charts().find((c) => c.id === variableId);
    if (!applied || !chart) return;

    const id = ++this.detailId;
    this._detail.set({ status: 'loading', variableId, name: chart.name });
    try {
      const variable = await this.getDetail.execute(applied, variableId);
      if (id !== this.detailId) return;
      this._detail.set({ status: 'ready', chart: buildChartModel(variable) });
    } catch {
      if (id !== this.detailId) return;
      this._detail.set({ status: 'error', variableId, name: chart.name });
    }
  }

  closeDetail(): void {
    this.detailId++;
    this._detail.set({ status: 'closed' });
  }

  private defaultFilters(catalog: OperationalCatalog): ChartFilters {
    return normalizeFilters(catalog, {
      ...NO_FILTERS,
      dateFrom: catalog.defaultPeriod.from,
      dateTo: catalog.defaultPeriod.to,
    });
  }
}
