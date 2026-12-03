import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

let nextId = 0;

/** Campo de fecha (valor ISO `yyyy-mm-dd`) con mensaje de error opcional. Uso: `[(value)]="…"`. */
@Component({
  selector: 'app-date-field',
  template: `
    <div class="field">
      <label [for]="id">{{ label() }}</label>
      <input
        [id]="id"
        type="date"
        [value]="value()"
        [attr.aria-invalid]="hasError() ? 'true' : null"
        [attr.aria-describedby]="error() ? id + '-error' : null"
        (change)="onChange($event)"
      />
      @if (error(); as message) {
        <p class="field-error" [id]="id + '-error'" role="alert">{{ message }}</p>
      }
    </div>
  `,
  styleUrl: '../field.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateFieldComponent {
  readonly label = input.required<string>();
  readonly value = model<string>('');
  /** Marca el campo como inválido sin texto (el mensaje lo muestra otro componente). */
  readonly invalid = input(false);
  /** Mensaje de error bajo el campo; implica estado inválido. */
  readonly error = input<string | null>(null);

  protected readonly id = `date-field-${nextId++}`;
  protected readonly hasError = computed(() => this.invalid() || !!this.error());

  protected onChange(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
