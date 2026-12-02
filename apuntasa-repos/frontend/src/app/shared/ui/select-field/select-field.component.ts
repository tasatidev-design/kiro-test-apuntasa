import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
}

let nextId = 0;

/** Campo de selección única con etiqueta asociada. Uso: `[(value)]="…"`. */
@Component({
  selector: 'app-select-field',
  template: `
    <div class="field">
      <label [for]="id">{{ label() }}</label>
      <select [id]="id" [disabled]="disabled()" (change)="onChange($event)">
        @for (option of options(); track option.value) {
          <option [value]="option.value" [selected]="option.value === value()">
            {{ option.label }}
          </option>
        }
      </select>
    </div>
  `,
  styleUrl: '../field.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectFieldComponent {
  readonly label = input.required<string>();
  readonly options = input.required<readonly SelectOption[]>();
  readonly value = model<string>('');
  readonly disabled = input(false);

  protected readonly id = `select-field-${nextId++}`;
  protected readonly hasOptions = computed(() => this.options().length > 0);

  protected onChange(event: Event): void {
    this.value.set((event.target as HTMLSelectElement).value);
  }
}
