import type {
  Assignment,
  ScopeCatalog,
  ScopeChangeSet,
  ScopeViolation,
} from '../models/access-scope.model';
import {
  hasOverlap,
  validateCombination,
  validatePeriod,
  validatePeriodChange,
} from './scope.rules';

export interface ApplyScopeResult {
  readonly assignments: Assignment[];
  readonly idMap: Record<string, string>;
  readonly violations: ScopeViolation[];
}

/**
 * Aplica un conjunto de cambios sobre las asignaciones de un Usuario y devuelve todas las
 * violaciones. Si hay alguna, quien llama no confirma nada (todo o nada). Es la revalidación del
 * servidor (RS-003); el mock la usa tal cual y el backend la repite.
 */
export function applyScopeChanges(
  userId: string,
  base: readonly Assignment[],
  changes: ScopeChangeSet,
  catalog: ScopeCatalog,
  today: string,
  newId: () => string,
): ApplyScopeResult {
  const violations: ScopeViolation[] = [];
  const idMap: Record<string, string> = {};
  let assignments: Assignment[] = [...base];

  for (const change of changes.modified) {
    const current = assignments.find((a) => a.id === change.id);
    if (!current) {
      violations.push({ key: change.id, code: 'ASSIGNMENT_MISSING' });
      continue;
    }
    const invalid = validatePeriodChange(current, change, today);
    if (invalid) {
      violations.push({ key: change.id, code: invalid });
      continue;
    }
    const candidate = {
      businessId: current.business.id,
      siteId: current.site.id,
      formTypeId: current.formType.id,
      start: change.start,
      end: change.end,
    };
    if (hasOverlap(candidate, assignments, current.id)) {
      violations.push({ key: change.id, code: 'OVERLAP' });
      continue;
    }
    assignments = assignments.map((a) =>
      a.id === current.id ? { ...a, start: change.start, end: change.end } : a,
    );
  }

  for (const created of changes.created) {
    const combination = validateCombination(created, catalog);
    if (combination) {
      violations.push({ key: created.tempId, code: combination });
      continue;
    }
    const period = validatePeriod(created.start, created.end);
    if (period) {
      violations.push({ key: created.tempId, code: period });
      continue;
    }
    if (hasOverlap(created, assignments)) {
      violations.push({ key: created.tempId, code: 'OVERLAP' });
      continue;
    }
    const business = catalog.businesses.find((b) => b.id === created.businessId);
    const site = business?.sites.find((s) => s.id === created.siteId);
    const type = catalog.formTypes.find((t) => t.id === created.formTypeId);
    if (!business || !site || !type) continue;
    const id = newId();
    idMap[created.tempId] = id;
    assignments.push({
      id,
      userId,
      business: { id: business.id, label: business.label },
      site,
      formType: type,
      start: created.start,
      end: created.end,
    });
  }

  return { assignments, idMap, violations };
}
