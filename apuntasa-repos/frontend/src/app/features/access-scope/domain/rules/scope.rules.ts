import type {
  Assignment,
  AssignmentStatus,
  NewAssignment,
  PeriodChange,
  ScopeCatalog,
  ViolationCode,
} from '../models/access-scope.model';
import { ACCESS_MESSAGES as MSG } from '../access-scope.messages';

/** Fin vacío significa sin término: se trata como una fecha posterior a cualquier otra. */
const END_OF_TIME = '9999-12-31';

/**
 * Estado de la vigencia respecto de hoy (fecha operativa America/Lima). Inicio y Fin son
 * inclusivos por día completo; un alcance vencido o futuro no autoriza hoy (CA-BC04-01-013, 019).
 */
export function statusOf(a: Pick<Assignment, 'start' | 'end'>, today: string): AssignmentStatus {
  if (a.start > today) return 'FUTURE';
  if (a.end !== null && a.end < today) return 'EXPIRED';
  return 'CURRENT';
}

/** Dos períodos inclusivos se superponen si comparten al menos un día (RS-010). */
export function periodsOverlap(
  a: { start: string; end: string | null },
  b: { start: string; end: string | null },
): boolean {
  return a.start <= (b.end ?? END_OF_TIME) && b.start <= (a.end ?? END_OF_TIME);
}

/** Inicio informado y Fin, si existe, no anterior al Inicio (FE-03). */
export function validatePeriod(start: string, end: string | null): ViolationCode | null {
  if (!start) return 'START_REQUIRED';
  if (end && end < start) return 'END_BEFORE_START';
  return null;
}

/** Combinación completa y coherente: la Sede pertenece al Negocio y el Tipo es del catálogo (RN-018). */
export function validateCombination(
  input: Pick<NewAssignment, 'businessId' | 'siteId' | 'formTypeId'>,
  catalog: ScopeCatalog,
): ViolationCode | null {
  if (!input.businessId || !input.siteId || !input.formTypeId) return 'COMBINATION_INCOMPLETE';
  const business = catalog.businesses.find((b) => b.id === input.businessId);
  const coherent =
    !!business &&
    business.sites.some((s) => s.id === input.siteId) &&
    catalog.formTypes.some((t) => t.id === input.formTypeId);
  return coherent ? null : 'COMBINATION_MISMATCH';
}

/** Misma combinación completa (Negocio + Sede + Tipo) de un mismo Usuario. */
export const sameCombination = (
  a: { businessId: string; siteId: string; formTypeId: string },
  b: { businessId: string; siteId: string; formTypeId: string },
): boolean =>
  a.businessId === b.businessId && a.siteId === b.siteId && a.formTypeId === b.formTypeId;

const keyOf = (a: Assignment): { businessId: string; siteId: string; formTypeId: string } => ({
  businessId: a.business.id,
  siteId: a.site.id,
  formTypeId: a.formType.id,
});

/** ¿Alguna asignación existente de la misma combinación se superpone con este período? */
export function hasOverlap(
  candidate: {
    businessId: string;
    siteId: string;
    formTypeId: string;
    start: string;
    end: string | null;
  },
  existing: readonly Assignment[],
  ignoreId: string | null = null,
): boolean {
  return existing.some(
    (a) =>
      a.id !== ignoreId && sameCombination(keyOf(a), candidate) && periodsOverlap(a, candidate),
  );
}

/**
 * Cambio de vigencia de una asignación existente. El Inicio de una vigencia ya utilizada
 * (iniciada) no se reescribe: se registra el cierre o la corrección trazable (MSG-042). Todo
 * cambio exige motivo.
 */
export function validatePeriodChange(
  current: Assignment,
  change: Pick<PeriodChange, 'start' | 'end' | 'reason'>,
  today: string,
): ViolationCode | null {
  const period = validatePeriod(change.start, change.end);
  if (period) return period;
  if (change.start !== current.start && current.start <= today) return 'START_USED';
  if (!change.reason.trim()) return 'REASON_REQUIRED';
  return null;
}

/** Literal del catálogo para un motivo de rechazo. */
export function messageFor(code: ViolationCode): string {
  switch (code) {
    case 'USER_REQUIRED':
    case 'USER_MISSING':
      return MSG.userRequired;
    case 'COMBINATION_INCOMPLETE':
      return MSG.combinationIncomplete;
    case 'COMBINATION_MISMATCH':
      return MSG.combinationMismatch;
    case 'START_REQUIRED':
      return MSG.startRequired;
    case 'END_BEFORE_START':
      return MSG.endBeforeStart;
    case 'OVERLAP':
      return MSG.overlap;
    case 'START_USED':
      return MSG.startUsed;
    case 'REASON_REQUIRED':
      return MSG.reasonRequired;
    case 'ASSIGNMENT_MISSING':
      return MSG.assignmentMissing;
  }
}
