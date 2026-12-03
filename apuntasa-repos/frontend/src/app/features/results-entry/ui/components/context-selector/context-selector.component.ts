import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import {
  SelectFieldComponent,
  type SelectOption,
} from '../../../../../shared/ui/select-field/select-field.component';
import type { Option } from '../../../domain/models/results-entry.model';

const toOptions = (list: readonly Option[]): SelectOption[] =>
  list.map((o) => ({ value: o.id, label: o.label }));

/** Unidad de Negocio, Sede y filtro de Categoría. Solo muestra lo autorizado por alcance. */
@Component({
  selector: 'app-context-selector',
  imports: [SelectFieldComponent],
  template: `
    <section class="card context-card" aria-label="Contexto disponible">
      <div class="context-grid">
        <app-select-field
          label="Unidad de Negocio *"
          placeholder="Escoger"
          hint="Solo se muestran unidades habilitadas según los accesos del usuario."
          [options]="businessOptions()"
          [value]="businessId()"
          (valueChange)="business.emit($event)"
        />
        <app-select-field
          label="Sede *"
          placeholder="Escoger"
          hint="Solo se muestran sedes habilitadas para el usuario."
          [options]="siteOptions()"
          [value]="siteId()"
          [disabled]="!businessId()"
          (valueChange)="site.emit($event)"
        />
        <app-select-field
          label="Categoría de Proceso"
          hint="Al seleccionar una sede, se cargan automáticamente todas sus categorías. Use este campo solo si desea filtrar por una categoría específica."
          [options]="categoryOptions()"
          [value]="categoryFilter()"
          [disabled]="!siteId()"
          (valueChange)="category.emit($event)"
        />
      </div>
    </section>
  `,
  styles: `
    .context-card {
      padding: 18px;
    }
    .context-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(190px, 1fr));
      gap: 16px;
      align-items: start;
    }
    @media (max-width: 1000px) {
      .context-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 680px) {
      .context-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContextSelectorComponent {
  readonly businesses = input.required<readonly Option[]>();
  readonly sites = input.required<readonly Option[]>();
  readonly categories = input.required<readonly Option[]>();
  readonly businessId = input('');
  readonly siteId = input('');
  readonly categoryFilter = input('ALL');

  readonly business = output<string>();
  readonly site = output<string>();
  readonly category = output<string>();

  protected readonly businessOptions = computed(() => toOptions(this.businesses()));
  protected readonly siteOptions = computed(() => toOptions(this.sites()));
  protected readonly categoryOptions = computed<SelectOption[]>(() => [
    { value: 'ALL', label: 'Todas' },
    ...toOptions(this.categories()),
  ]);
}
