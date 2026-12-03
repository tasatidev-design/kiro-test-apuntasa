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
      <select
        [id]="id"
        [disabled]="disabled()"
        [attr.aria-describedby]="hint() ? id + '-hint' : null"
        (change)="onChange($event)"
      >
        @if (placeholder(); as text) {
          <option value="" [selected]="!value()">{{ text }}</option>
        }
        @for (option of options(); track option.value) {
          <option [value]="option.value" [selected]="option.value === value()">
            {{ option.label }}
          </option>
        }
      </select>
      @if (hint(); as text) {
        <p class="field-hint" [id]="id + '-hint'">{{ text }}</p>
      }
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
  /** Si se informa, agrega una primera opción vacía con este texto (p. ej. «Escoger»). */
  readonly placeholder = input<string | null>(null);
  /** Texto de ayuda bajo el control. */
  readonly hint = input<string | null>(null);

  protected readonly id = `select-field-${nextId++}`;
  protected readonly hasOptions = computed(() => this.options().length > 0);

  protected onChange(event: Event): void {
    this.value.set((event.target as HTMLSelectElement).value);
  }
}
