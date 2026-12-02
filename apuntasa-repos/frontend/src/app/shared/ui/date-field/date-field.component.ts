import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

let nextId = 0;

/** Campo de fecha (valor ISO `yyyy-mm-dd`). Uso: `[(value)]="…"`. */
@Component({
  selector: 'app-date-field',
  template: `
    <div class="field">
      <label [for]="id">{{ label() }}</label>
      <input
        [id]="id"
        type="date"
        [value]="value()"
        [attr.aria-invalid]="invalid() ? 'true' : null"
        (change)="onChange($event)"
      />
    </div>
  `,
  styleUrl: '../field.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateFieldComponent {
  readonly label = input.required<string>();
  readonly value = model<string>('');
  readonly invalid = input(false);

  protected readonly id = `date-field-${nextId++}`;

  protected onChange(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
