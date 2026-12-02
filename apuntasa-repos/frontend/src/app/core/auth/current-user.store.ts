import { Injectable, signal } from '@angular/core';

export interface CurrentUser {
  readonly displayName: string;
  readonly initials: string;
}

/**
 * Usuario en sesión. MOCK: la identidad la entrega Seguridad NOVA (fuera de alcance de APUNTASA).
 * Se reemplazará por el adaptador real en core/auth cuando exista el backend.
 */
@Injectable({ providedIn: 'root' })
export class CurrentUserStore {
  private readonly _user = signal<CurrentUser>({ displayName: 'APUNTASA', initials: 'KA' });
  readonly user = this._user.asReadonly();
}
