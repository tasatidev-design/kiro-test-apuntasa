import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

/** Punto de corte de la presentación compacta (menú modal, tarjetas en vez de tablas). */
export const COMPACT_QUERY = '(max-width: 899px)';

/** Expone si la pantalla es compacta, para elegir entre tabla y tarjetas sin duplicar el DOM. */
@Injectable({ providedIn: 'root' })
export class Viewport {
  private readonly view = inject(DOCUMENT).defaultView;
  private readonly query = this.view?.matchMedia?.(COMPACT_QUERY);
  private readonly _compact = signal(this.query?.matches ?? false);

  readonly compact = this._compact.asReadonly();

  constructor() {
    this.query?.addEventListener('change', (event) => this._compact.set(event.matches));
  }
}
