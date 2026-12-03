import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ModalComponent } from '../../../../../shared/ui/modal/modal.component';
import { formatIsoDate } from '../../../../../shared/util/format';
import type { PendingCapture, SyncState } from '../../../domain/models/results-entry.model';

export const SYNC_STATE_LABELS: Readonly<Record<SyncState, string>> = {
  SYNCED: 'Sincronizado',
  PENDING: 'Por sincronizar',
  SYNCING: 'Sincronizando',
  NEEDS_REVIEW: 'Requiere revisión',
};

@Component({
  selector: 'app-pending-captures-dialog',
  imports: [ModalComponent],
  template: `
    <app-modal
      title="Capturas guardadas en este dispositivo"
      [open]="open()"
      (closed)="closed.emit()"
    >
      @if (captures().length === 0) {
        <p class="empty">No hay acciones locales pendientes en este dispositivo.</p>
      } @else {
        <ul class="list">
          @for (item of captures(); track item.id) {
            <li>
              <span class="what"
                >{{ dateText(item.date) }} · {{ item.time }} · {{ item.label }}</span
              >
              <span class="state" [class.review]="item.state === 'NEEDS_REVIEW'">
                {{ labels[item.state] }}
              </span>
            </li>
          }
        </ul>
        <p class="note">
          Estas capturas aún no están confirmadas por el servidor. Se sincronizan automáticamente al
          recuperar la conexión.
        </p>
      }
      <div actions>
        <button class="btn btn-primary" type="button" (click)="closed.emit()">Cerrar</button>
      </div>
    </app-modal>
  `,
  styles: `
    .empty,
    .note {
      margin: 0;
      font-size: 13px;
      color: var(--nova-muted);
    }
    .note {
      margin-top: 14px;
      font-size: 12px;
    }
    .list {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--nova-soft);
      font-size: 13px;
    }
    .state {
      flex: none;
      font-weight: 700;
      color: #8a5a00;
    }
    .state.review {
      color: var(--error);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PendingCapturesDialogComponent {
  readonly open = input.required<boolean>();
  readonly captures = input.required<readonly PendingCapture[]>();
  readonly closed = output();

  protected readonly labels = SYNC_STATE_LABELS;
  protected dateText(iso: string): string {
    return formatIsoDate(iso);
  }
}
