import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import {
  SelectFieldComponent,
  type SelectOption,
} from '../../../../../shared/ui/select-field/select-field.component';
import { ALL, type FacetOption } from '../../../../../shared/util/facets';
import type { FormFilters, StatusFilter } from '../../../domain/models/form.model';
import type { FormContextKey, FormContextOptions } from '../../../domain/rules/form-filter.rules';

export interface ContextChange {
  readonly key: FormContextKey;
  readonly value: string;
}
export interface TextChange {
  readonly key: 'name' | 'updatedBy';
  readonly value: string;
}

const withAll = (list: readonly FacetOption[], label: string): SelectOption[] => [
  { value: ALL, label },
  ...list.map((o) => ({ value: o.id, label: o.label })),
];

const STATUS_OPTIONS: readonly SelectOption[] = [
  { value: 'ALL', label: 'Todos' },
  { value: 'ACTIVE', label: 'Activo' },
  { value: 'INACTIVE', label: 'Inactivo' },
];

/**
 * Filtros del inventario de Formularios. En pantallas menores a 900 px funciona como panel
 * inferior que se abre desde «Filtros». Presentacional.
 */
@Component({
  selector: 'app-forms-filters',
  imports: [SelectFieldComponent],
  templateUrl: './forms-filters.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './forms-filters.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormsFiltersComponent {
  readonly filters = input.required<FormFilters>();
  readonly options = input.required<FormContextOptions>();
  /** Mientras se consulta, Buscar queda deshabilitado para no duplicar la solicitud. */
  readonly busy = input(false);
  readonly sheetOpen = input(false);
  readonly contextChange = output<ContextChange>();
  readonly textChange = output<TextChange>();
  readonly statusChange = output<StatusFilter>();
  readonly search = output();
  readonly clear = output();
  readonly closeSheet = output();

  protected readonly businesses = computed(() => withAll(this.options().businesses, 'Todos'));
  protected readonly sites = computed(() => withAll(this.options().sites, 'Todas'));
  protected readonly categories = computed(() => withAll(this.options().categories, 'Todas'));
  protected readonly processes = computed(() => withAll(this.options().processes, 'Todos'));
  protected readonly equipment = computed(() => withAll(this.options().equipment, 'Todos'));
  protected readonly formTypes = computed(() => withAll(this.options().formTypes, 'Todos'));
  protected readonly statuses = STATUS_OPTIONS;

  protected context(key: FormContextKey, value: string): void {
    this.contextChange.emit({ key, value });
  }
  protected text(key: 'name' | 'updatedBy', event: Event): void {
    this.textChange.emit({ key, value: (event.target as HTMLInputElement).value });
  }
  protected status(value: string): void {
    this.statusChange.emit(value as StatusFilter);
  }
}
