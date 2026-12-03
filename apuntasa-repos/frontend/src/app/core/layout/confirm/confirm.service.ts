import { Injectable, signal } from '@angular/core';

export interface ConfirmRequest {
  readonly title: string;
  readonly message: string;
  readonly confirmLabel: string;
  readonly cancelLabel: string;
}

/** Confirmación modal imperativa: `if (await confirm.ask({...}))`. La muestra `<app-confirm-host>`. */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly _request = signal<ConfirmRequest | null>(null);
  private resolver: ((accepted: boolean) => void) | null = null;

  readonly request = this._request.asReadonly();

  ask(request: ConfirmRequest): Promise<boolean> {
    // Una confirmación nueva reemplaza a la pendiente, que se cancela.
    this.resolver?.(false);
    this._request.set(request);
    return new Promise<boolean>((resolve) => {
      this.resolver = resolve;
    });
  }

  resolve(accepted: boolean): void {
    const resolver = this.resolver;
    this.resolver = null;
    this._request.set(null);
    resolver?.(accepted);
  }
}
