import type { AccessScope, BusinessAccess, SiteAccess } from '../models/results-entry.model';

export function businessesOf(scope: AccessScope): readonly BusinessAccess[] {
  return scope.businesses;
}

export function sitesOf(scope: AccessScope, businessId: string): readonly SiteAccess[] {
  return scope.businesses.find((b) => b.id === businessId)?.sites ?? [];
}

/**
 * Sin ninguna asignación vigente (y sin ser Administrador) el usuario ingresa sin datos
 * operativos ni registro habilitado (CA-CD-03-029, MSG-031).
 */
export function hasScope(scope: AccessScope, isAdministrator: boolean): boolean {
  return isAdministrator || scope.businesses.some((b) => b.sites.length > 0);
}
