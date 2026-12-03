import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  template: `
    <div class="toast-region" aria-live="polite" aria-atomic="true">
      @if (toast.current(); as t) {
        <div
          class="toast"
          [class]="'toast toast-' + t.kind"
          [attr.role]="t.kind === 'error' ? 'alert' : 'status'"
        >
          <span>{{ t.text }}</span>
          <button
            type="button"
            class="toast-close"
            aria-label="Cerrar aviso"
            (click)="toast.dismiss()"
          >
            ×
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    .toast-region {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      z-index: 300;
      width: min(560px, calc(100vw - 32px));
      pointer-events: none;
    }
    .toast {
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 6px;
      color: #fff;
      font-size: 13px;
      font-weight: 600;
      background: var(--nova-deep);
      box-shadow: 0 10px 30px rgba(0, 30, 59, 0.28);
    }
    .toast-success {
      background: #3f6b1c;
    }
    .toast-error {
      background: #8d2d2d;
    }
    .toast-close {
      border: 0;
      background: transparent;
      color: inherit;
      font-size: 20px;
      line-height: 1;
      padding: 0 4px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  protected readonly toast = inject(ToastService);
}
