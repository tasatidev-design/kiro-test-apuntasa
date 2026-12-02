import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export type AlertKind = 'error' | 'info' | 'warning';

/** Mensaje de estado. Los errores se anuncian con `role="alert"`; opcionalmente ofrece "Reintentar". */
@Component({
  selector: 'app-alert-message',
  template: `
    <div
      class="alert"
      [class]="'alert alert-' + kind()"
      [attr.role]="kind() === 'error' ? 'alert' : 'status'"
    >
      <span class="alert-text">{{ message() }}</span>
      @if (retryable()) {
        <button class="btn btn-secondary" type="button" (click)="retry.emit()">Reintentar</button>
      }
    </div>
  `,
  styles: `
    .alert {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 5px;
      border: 1px solid;
      font-size: 12px;
      line-height: 1.45;
    }
    .alert-error {
      background: #fff0ee;
      border-color: #f0c5c0;
      color: #8d2d2d;
    }
    .alert-info {
      background: #f5f8fb;
      border-color: #dbe4ec;
      color: var(--nova-muted);
    }
    .alert-warning {
      background: #fff3d6;
      border-color: #ecd699;
      color: #7a5600;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertMessageComponent {
  readonly message = input.required<string>();
  readonly kind = input<AlertKind>('info');
  readonly retryable = input(false);
  readonly retry = output();
}
