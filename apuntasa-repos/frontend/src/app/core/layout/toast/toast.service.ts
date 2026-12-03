import { Injectable, OnDestroy, signal } from '@angular/core';

export type ToastKind = 'success' | 'info' | 'error';

export interface ToastMessage {
  readonly text: string;
  readonly kind: ToastKind;
}

const DURATION_MS = 4500;

/** Avisos efímeros de confirmación. Los errores que exigen acción se muestran en línea, no aquí. */
@Injectable({ providedIn: 'root' })
export class ToastService implements OnDestroy {
  private readonly _current = signal<ToastMessage | null>(null);
  private timer: ReturnType<typeof setTimeout> | undefined;

  readonly current = this._current.asReadonly();

  show(text: string, kind: ToastKind = 'info'): void {
    this._current.set({ text, kind });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this._current.set(null), DURATION_MS);
  }

  dismiss(): void {
    clearTimeout(this.timer);
    this._current.set(null);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
