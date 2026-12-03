import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { DateFieldComponent } from '../../../../../shared/ui/date-field/date-field.component';
import {
  SelectFieldComponent,
  type SelectOption,
} from '../../../../../shared/ui/select-field/select-field.component';
import {
  ALL,
  type ContextKey,
  type Option,
  type ReportFilters,
} from '../../../domain/models/report.model';
import type { ContextOptions } from '../../../domain/rules/context-filter.rules';
import type { PeriodErrors } from '../../../application/use-cases/search-report.use-case';

export interface ContextChange {
  readonly key: ContextKey;
  readonly value: string;
}

export interface DateChange {
  readonly key: 'dateFrom' | 'dateTo';
  readonly value: string;
}

const withAll = (list: readonly Option[], label: string): SelectOption[] => [
  { value: ALL, label },
  ...list.map((o) => ({ value: o.id, label: o.label })),
];

/**
 * Filtros de consulta y acciones de Reportes. En pantallas menores a 900 px funciona como panel
 * inferior que se abre desde «Filtros». Presentacional.
 */
@Component({
  selector: 'app-report-filters',
  imports: [SelectFieldComponent, DateFieldComponent],
  templateUrl: './report-filters.component.html',
  styleUrl: './report-filters.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportFiltersComponent {
  readonly filters = input.required<ReportFilters>();
  readonly options = input.required<ContextOptions>();
  readonly periodErrors = input<PeriodErrors>({});
  readonly canUpdate = input(false);
  readonly canDownload = input(false);
  /** Mientras se consulta, Buscar queda deshabilitado para no duplicar la solicitud. */
  readonly busy = input(false);
  readonly exporting = input(false);
  readonly sheetOpen = input(false);

  readonly contextChange = output<ContextChange>();
  readonly dateChange = output<DateChange>();
  readonly search = output();
  readonly clear = output();
  readonly refresh = output();
  readonly download = output();
  readonly closeSheet = output();

  protected readonly businesses = computed(() => withAll(this.options().businesses, 'Todos'));
  protected readonly sites = computed(() => withAll(this.options().sites, 'Todas'));
  protected readonly categories = computed(() => withAll(this.options().categories, 'Todas'));
  protected readonly processes = computed(() => withAll(this.options().processes, 'Todos'));
  protected readonly equipment = computed(() => withAll(this.options().equipment, 'Todos'));
  protected readonly formTypes = computed(() => withAll(this.options().formTypes, 'Todos'));
  protected readonly fromError = computed(() => this.periodErrors().dateFrom?.message ?? null);
  protected readonly toError = computed(() => this.periodErrors().dateTo?.message ?? null);

  protected context(key: ContextKey, value: string): void {
    this.contextChange.emit({ key, value });
  }

  protected date(key: 'dateFrom' | 'dateTo', value: string): void {
    this.dateChange.emit({ key, value });
  }
}
