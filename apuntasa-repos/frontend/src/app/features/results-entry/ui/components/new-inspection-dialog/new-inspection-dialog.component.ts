import { ChangeDetectionStrategy, Component, effect, input, output, signal } from '@angular/core';
import { ModalComponent } from '../../../../../shared/ui/modal/modal.component';
import { formatIsoDate } from '../../../../../shared/util/format';

/**
 * Nueva Inspección (fig. 9.6): fecha operativa (solo lectura) y Hora real con minutos. Crear
 * prepara la captura; la persistencia solo ocurre tras Guardar válidamente.
 */
@Component({
  selector: 'app-new-inspection-dialog',
  imports: [ModalComponent],
  template: `
    <app-modal title="Nueva Inspección" [open]="open()" (closed)="cancelled.emit()">
      <div class="field">
        <span class="label" id="ni-date-label">Fecha</span>
        <div class="readonly" aria-labelledby="ni-date-label">{{ dateText() }}</div>
      </div>
      <div class="field">
        <label class="label" for="ni-time">Hora *</label>
        <input
          id="ni-time"
          type="time"
          [value]="time()"
          [attr.aria-invalid]="error() ? 'true' : null"
          [attr.aria-describedby]="error() ? 'ni-error' : null"
          (input)="onTime($event)"
        />
        @if (error(); as message) {
          <p class="error" id="ni-error" role="alert">{{ message }}</p>
        }
      </div>
      <div actions>
        <button class="btn btn-secondary" type="button" (click)="cancelled.emit()">Cancelar</button>
        <button class="btn btn-primary" type="button" (click)="created.emit(time())">
          Crear Inspección
        </button>
      </div>
    </app-modal>
  `,
  styles: `
    .field {
      margin-bottom: 16px;
    }
    .label {
      display: block;
      margin-bottom: 7px;
      font-size: 12px;
      font-weight: 600;
      color: var(--primary-container);
    }
    .readonly,
    input {
      width: 100%;
      min-height: 42px;
      padding: 0 12px;
      display: flex;
      align-items: center;
      border: 1px solid var(--nova-border);
      border-radius: 4px;
      font-size: 14px;
    }
    .readonly {
      background: #f3f3f8;
      color: var(--nova-muted);
    }
    input[aria-invalid='true'] {
      border: 2px solid var(--error);
    }
    .error {
      margin: 6px 0 0;
      font-size: 12px;
      color: var(--error);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewInspectionDialogComponent {
  readonly open = input.required<boolean>();
  /** Fecha operativa ISO. */
  readonly date = input.required<string>();
  /** Hora sugerida al abrir (hora actual de Lima). */
  readonly defaultTime = input('');
  readonly error = input<string | null>(null);

  readonly created = output<string>();
  readonly cancelled = output();

  protected readonly time = signal('');

  constructor() {
    effect(() => {
      if (this.open()) this.time.set(this.defaultTime());
    });
  }

  protected onTime(event: Event): void {
    this.time.set((event.target as HTMLInputElement).value);
  }

  protected dateText(): string {
    return formatIsoDate(this.date());
  }
}
