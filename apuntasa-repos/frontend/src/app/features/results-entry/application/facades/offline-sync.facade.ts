import { Injectable, effect, inject, signal, untracked } from '@angular/core';
import { ConnectionStore } from '../../../../core/connectivity/connection.store';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import type { PendingCapture } from '../../domain/models/results-entry.model';
import { RESULTS_ENTRY_MESSAGES as MSG } from '../../domain/results-entry.messages';
import { ListPendingCapturesUseCase } from '../use-cases/list-pending-captures.use-case';
import { SyncPendingCapturesUseCase } from '../use-cases/sync-pending-captures.use-case';

/**
 * Estado de las capturas locales y su sincronización automática al recuperar la conexión
 * (CU-BC06-02, CU-CD-05). La sincronización no es una acción manual del usuario.
 */
@Injectable()
export class OfflineSyncFacade {
  private readonly list = inject(ListPendingCapturesUseCase);
  private readonly sync = inject(SyncPendingCapturesUseCase);
  private readonly connection = inject(ConnectionStore);
  private readonly toast = inject(ToastService);

  private readonly _pending = signal<readonly PendingCapture[]>([]);
  private readonly _syncing = signal(false);
  private readonly _syncVersion = signal(0);

  readonly pending = this._pending.asReadonly();
  readonly syncing = this._syncing.asReadonly();
  readonly online = this.connection.online;
  /** Se incrementa cada vez que una sincronización modifica datos; la pantalla recarga el día. */
  readonly syncVersion = this._syncVersion.asReadonly();

  constructor() {
    void this.refresh();
    let wasOnline = this.connection.online();
    effect(() => {
      const online = this.connection.online();
      const recovered = online && !wasOnline;
      wasOnline = online;
      if (recovered && untracked(() => this._pending().length) > 0) {
        untracked(() => void this.synchronize());
      }
    });
  }

  async refresh(): Promise<void> {
    this._pending.set(await this.list.execute());
  }

  async synchronize(): Promise<void> {
    if (this._syncing() || this._pending().length === 0) return;
    this._syncing.set(true);
    try {
      const report = await this.sync.execute();
      if (report.failed > 0) this.toast.show(MSG.syncFailed, 'error');
      else this.toast.show('Las capturas pendientes se sincronizaron correctamente.', 'success');
      this._syncVersion.update((v) => v + 1);
    } catch {
      this.toast.show(MSG.syncFailed, 'error');
    } finally {
      this._syncing.set(false);
      await this.refresh();
    }
  }
}
