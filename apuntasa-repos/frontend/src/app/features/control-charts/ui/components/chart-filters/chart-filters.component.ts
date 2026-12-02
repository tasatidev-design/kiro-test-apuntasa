import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { DateFieldComponent } from '../../../../../shared/ui/date-field/date-field.component';
import {
  SelectFieldComponent,
  type SelectOption,
} from '../../../../../shared/ui/select-field/select-field.component';
import type { ChartFilters, ContextOption } from '../../../domain/models/control-chart.model';
import type { FilterOptions } from '../../../domain/rules/filter-cascade.rules';

export interface FilterChange {
  readonly key: keyof ChartFilters;
  readonly value: string;
}

const toOptions = (list: readonly ContextOption[]): SelectOption[] =>
  list.map((o) => ({ value: o.id, label: o.label }));

/**
 * Filtros de selección única. En pantallas menores a 900 px funciona como panel inferior
 * que se abre desde el botón "Filtros" de la cabecera. Presentacional.
 */
@Component({
  selector: 'app-chart-filters',
  imports: [SelectFieldComponent, DateFieldComponent],
  templateUrl: './chart-filters.component.html',
  styleUrl: './chart-filters.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartFiltersComponent {
  readonly filters = input.required<ChartFilters>();
  readonly options = input.required<FilterOptions>();
  readonly periodError = input<string | null>(null);
  readonly sheetOpen = input(false);

  readonly filterChange = output<FilterChange>();
  readonly generate = output();
  readonly reset = output();
  readonly closeSheet = output();

  protected readonly businesses = computed(() => toOptions(this.options().businesses));
  protected readonly sites = computed(() => toOptions(this.options().sites));
  protected readonly categories = computed(() => toOptions(this.options().categories));
  protected readonly processes = computed(() => toOptions(this.options().processes));
  protected readonly equipment = computed(() => toOptions(this.options().equipment));
  protected readonly formTypes = computed(() => toOptions(this.options().formTypes));

  protected change(key: keyof ChartFilters, value: string): void {
    this.filterChange.emit({ key, value });
  }
}
