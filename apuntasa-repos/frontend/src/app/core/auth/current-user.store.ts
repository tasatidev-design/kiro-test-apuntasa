import { Injectable, computed, signal } from '@angular/core';

export type Role = 'ADMINISTRADOR' | 'EDITOR' | 'VISUALIZADOR';

export type Capability =
  | 'GRAFICOS_CONSULTAR'
  | 'RESULTADOS_CONSULTAR'
  | 'RESULTADOS_REGISTRAR'
  | 'REPORTES_CONSULTAR'
  | 'REPORTES_ACTUALIZAR'
  | 'REPORTES_EXPORTAR';

export interface CurrentUser {
  readonly displayName: string;
  readonly initials: string;
  readonly role: Role;
}

/** Capacidades por rol (5.0.1). El Administrador tiene acceso integral. */
const CAPABILITIES: Record<Role, readonly Capability[]> = {
  ADMINISTRADOR: [
    'GRAFICOS_CONSULTAR',
    'RESULTADOS_CONSULTAR',
    'RESULTADOS_REGISTRAR',
    'REPORTES_CONSULTAR',
    'REPORTES_ACTUALIZAR',
    'REPORTES_EXPORTAR',
  ],
  EDITOR: [
    'GRAFICOS_CONSULTAR',
    'RESULTADOS_CONSULTAR',
    'RESULTADOS_REGISTRAR',
    'REPORTES_CONSULTAR',
    'REPORTES_ACTUALIZAR',
    'REPORTES_EXPORTAR',
  ],
  // El Visualizador consulta y descarga, pero no actualiza registros (5.0.1, CA-CD-06-014).
  VISUALIZADOR: [
    'GRAFICOS_CONSULTAR',
    'RESULTADOS_CONSULTAR',
    'REPORTES_CONSULTAR',
    'REPORTES_EXPORTAR',
  ],
};

/**
 * Usuario en sesión. MOCK: la identidad y las capacidades las entrega Seguridad NOVA (fuera de
 * alcance de APUNTASA). La UI solo oculta acciones: el backend siempre revalida (RS-003).
 */
@Injectable({ providedIn: 'root' })
export class CurrentUserStore {
  private readonly _user = signal<CurrentUser>({
    displayName: 'APUNTASA',
    initials: 'KA',
    role: 'ADMINISTRADOR',
  });

  readonly user = this._user.asReadonly();
  readonly role = computed(() => this._user().role);
  readonly isAdministrator = computed(() => this._user().role === 'ADMINISTRADOR');

  can(capability: Capability): boolean {
    return CAPABILITIES[this._user().role].includes(capability);
  }

  /** Solo para pruebas y demostración de roles mientras no exista Seguridad NOVA. */
  setRole(role: Role): void {
    this._user.update((u) => ({ ...u, role }));
  }
}
