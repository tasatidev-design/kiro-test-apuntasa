import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

/**
 * Estado de conexión y capturas por sincronizar (fig. 9.16). La sincronización es automática al
 * recuperar la conexión. «Simular sin conexión» existe solo mientras no haya backend.
 */
@Component({
  selector: 'app-connection-bar',
  template: `
    <div class="bar" role="group" aria-label="Estado de conexión">
      <label class="toggle">
        <input type="checkbox" [checked]="simulatedOffline()" (change)="onToggle($event)" />
        Simular sin conexión
      </label>
      <button type="button" class="pending" (click)="showPending.emit()">
        Pendientes: {{ pendingCount() }}
      </button>
      <span class="status" role="status" [class.offline]="!online()">{{ statusText() }}</span>
    </div>
  `,
  styles: `
    .bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 9px;
      margin: 12px 0 0;
      padding: 11px 12px;
      border: 1px solid #d6e4ef;
      border-radius: 8px;
      background: #f2f6fb;
      font-size: 11px;
    }
    .toggle {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 700;
    }
    .pending {
      padding: 8px 10px;
      border: 1px solid #b9cede;
      border-radius: 5px;
      background: #fff;
      color: var(--primary-container);
      font-size: 11px;
      font-weight: 700;
    }
    .status {
      color: #536a7f;
    }
    .status.offline {
      color: #8a5a00;
      font-weight: 700;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConnectionBarComponent {
  readonly online = input.required<boolean>();
  readonly simulatedOffline = input(false);
  readonly pendingCount = input(0);
  readonly syncing = input(false);

  readonly simulate = output<boolean>();
  readonly showPending = output();

  protected onToggle(event: Event): void {
    this.simulate.emit((event.target as HTMLInputElement).checked);
  }

  protected readonly statusText = computed(() => {
    if (this.syncing()) return 'Sincronizando capturas…';
    if (!this.online())
      return 'Sin conexión: las capturas quedan en este dispositivo y se sincronizan al volver la conexión.';
    return 'En línea. Modo DEMO local: sin backend conectado.';
  });
}
