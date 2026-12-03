import { Injectable, computed, signal } from '@angular/core';

export type Role = 'ADMINISTRADOR' | 'EDITOR' | 'VISUALIZADOR';

export type Capability =
  | 'GRAFICOS_CONSULTAR'
  | 'RESULTADOS_CONSULTAR'
  | 'RESULTADOS_REGISTRAR'
  | 'REPORTES_CONSULTAR'
  | 'REPORTES_ACTUALIZAR'
  | 'REPORTES_EXPORTAR'
  | 'FORMULARIOS_CONSULTAR'
  | 'FORMULARIOS_ADMINISTRAR'
  | 'FORMULARIOS_EXPORTAR'
  | 'SERVICIOS_CONSULTAR'
  | 'SERVICIOS_ADMINISTRAR'
  | 'AUDITORIA_CONSULTAR'
  | 'ALCANCES_CONSULTAR'
  | 'ALCANCES_ADMINISTRAR';

export interface CurrentUser {
  readonly displayName: string;
  readonly initials: string;
  readonly role: Role;
}

const OPERATION: readonly Capability[] = [
  'GRAFICOS_CONSULTAR',
  'RESULTADOS_CONSULTAR',
  'REPORTES_CONSULTAR',
  'REPORTES_EXPORTAR',
];

/** Administración (Formularios, Servicios, Auditoría y Accesos): solo el Administrador (5.0.1). */
const ADMINISTRATION: readonly Capability[] = [
  'FORMULARIOS_CONSULTAR',
  'FORMULARIOS_ADMINISTRAR',
  'FORMULARIOS_EXPORTAR',
  'SERVICIOS_CONSULTAR',
  'SERVICIOS_ADMINISTRAR',
  'AUDITORIA_CONSULTAR',
  'ALCANCES_CONSULTAR',
  'ALCANCES_ADMINISTRAR',
];

/**
 * Capacidades por rol (matriz de 5.0.1). El Visualizador consulta y descarga; el Editor además
 * registra y actualiza; solo el Administrador accede a la administración.
 */
const CAPABILITIES: Record<Role, readonly Capability[]> = {
  ADMINISTRADOR: [...OPERATION, 'RESULTADOS_REGISTRAR', 'REPORTES_ACTUALIZAR', ...ADMINISTRATION],
  EDITOR: [...OPERATION, 'RESULTADOS_REGISTRAR', 'REPORTES_ACTUALIZAR'],
  VISUALIZADOR: [...OPERATION],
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
