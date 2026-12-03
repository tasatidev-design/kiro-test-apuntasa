import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';

/**
 * Estado de conexión del dispositivo. `simulatedOffline` existe solo para la fase mock
 * (equivale al "Simular sin conexión" del demo) y se retira cuando haya backend.
 */
@Injectable({ providedIn: 'root' })
export class ConnectionStore {
  private readonly view = inject(DOCUMENT).defaultView;
  private readonly browserOnline = signal(this.view?.navigator.onLine ?? true);
  private readonly _simulatedOffline = signal(false);

  readonly simulatedOffline = this._simulatedOffline.asReadonly();
  readonly online = computed(() => this.browserOnline() && !this._simulatedOffline());

  constructor() {
    this.view?.addEventListener('online', () => this.browserOnline.set(true));
    this.view?.addEventListener('offline', () => this.browserOnline.set(false));
  }

  setSimulatedOffline(value: boolean): void {
    this._simulatedOffline.set(value);
  }
}
