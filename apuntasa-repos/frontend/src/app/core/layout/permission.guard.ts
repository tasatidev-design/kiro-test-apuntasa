import { inject } from '@angular/core';
import { Router, type CanMatchFn } from '@angular/router';
import { CurrentUserStore, type Capability } from '../auth/current-user.store';

export const FORBIDDEN_ROUTE = 'sin-acceso';

/**
 * Impide abrir una vista sin la capacidad requerida, aunque se escriba la URL a mano. Es una
 * ayuda de interfaz: el servidor revalida permiso y alcance en cada operación (RS-003).
 */
export const permissionGuard =
  (capability: Capability): CanMatchFn =>
  () => {
    if (inject(CurrentUserStore).can(capability)) return true;
    return inject(Router).createUrlTree(['/', FORBIDDEN_ROUTE]);
  };
