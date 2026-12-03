import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { Option } from '../../../domain/models/results-entry.model';

@Component({
  selector: 'app-equipment-selector',
  template: `
    <h2 class="section-title">EQUIPO</h2>
    <div class="chips" role="group" aria-label="Equipo">
      @for (item of options(); track item.id) {
        <button
          type="button"
          class="eq-chip"
          [class.active]="item.id === selected()"
          [attr.aria-pressed]="item.id === selected()"
          (click)="select.emit(item.id)"
        >
          {{ item.label }}
        </button>
      }
    </div>
  `,
  styles: `
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin: 0 0 16px;
    }
    .eq-chip {
      padding: 10px 22px;
      border: 1px solid var(--nova-green);
      border-radius: 4px;
      background: #fff;
      color: #5f8432;
      font-size: 12px;
    }
    .eq-chip.active {
      background: var(--nova-green);
      color: #fff;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EquipmentSelectorComponent {
  readonly options = input.required<readonly Option[]>();
  readonly selected = input('');
  readonly select = output<string>();
}
