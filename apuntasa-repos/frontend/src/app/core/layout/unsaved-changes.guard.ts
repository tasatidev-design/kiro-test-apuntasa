import type { CanDeactivateFn } from '@angular/router';

/** Pantalla que puede tener cambios sin guardar y sabe pedir confirmación para descartarlos. */
export interface HasUnsavedChanges {
  /** Devuelve `true` si es seguro salir (sin cambios o descarte confirmado, MSG-002). */
  confirmLeave(): boolean | Promise<boolean>;
}

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) =>
  component.confirmLeave();
