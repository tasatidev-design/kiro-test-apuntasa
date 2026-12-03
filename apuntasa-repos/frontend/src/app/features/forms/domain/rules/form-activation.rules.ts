import type {
  FormDetail,
  FormSummary,
  Option,
  QuestionDefinition,
  StatusChangeResult,
} from '../models/form.model';
import { normalizeText } from './form-filter.rules';

/** Lo mínimo de una Pregunta para juzgar la estructura: su tipo y dónde está oculta. */
interface StructureQuestion {
  readonly kind: QuestionDefinition['kind'];
  readonly overrides: readonly { readonly siteId: string; readonly hidden: boolean }[];
}
/** Lo mínimo de un Formulario para juzgar su estructura (sirve para guardado y borrador). */
export interface StructureInput {
  readonly sites: readonly { readonly id: string }[];
  readonly questions: readonly StructureQuestion[];
}

/** Una Pregunta admite Respuesta si no es Título/División (RN-045). */
const admitsAnswer = (q: StructureQuestion): boolean => q.kind !== 'TITLE';

/** Sedes de `target` en las que otro Formulario ACTIVO del mismo Equipo y Tipo también aplica (RN-038). */
export function overlappingSites(target: FormSummary, other: FormSummary): Option[] {
  if (other.id === target.id || other.status !== 'ACTIVE') return [];
  if (other.equipment.id !== target.equipment.id || other.formType.id !== target.formType.id)
    return [];
  return target.sites.filter((site) => other.sites.some((s) => s.id === site.id));
}

export function findOverlap(
  target: FormSummary,
  others: readonly FormSummary[],
): { other: FormSummary; sites: Option[] } | null {
  for (const other of others) {
    const sites = overlappingSites(target, other);
    if (sites.length > 0) return { other, sites };
  }
  return null;
}

/**
 * Dos Formularios ACTIVOS no pueden compartir Nombre para un mismo Equipo y Tipo, aunque sus
 * Sedes sean disjuntas (CA-BC02-01-043). Distinta de la superposición por Sede.
 */
export function findDuplicateName(
  target: FormSummary,
  others: readonly FormSummary[],
): FormSummary | null {
  const name = normalizeText(target.name);
  return (
    others.find(
      (o) =>
        o.id !== target.id &&
        o.status === 'ACTIVE' &&
        o.equipment.id === target.equipment.id &&
        o.formType.id === target.formType.id &&
        normalizeText(o.name) === name,
    ) ?? null
  );
}

/**
 * RN-045: un Formulario activo exige al menos una Sede aplicada y, en cada una, al menos una
 * Pregunta visible que admita Respuesta (el Título/División no cuenta; una oculta tampoco).
 */
export function hasValidStructure(form: StructureInput): boolean {
  if (form.sites.length === 0) return false;
  return form.sites.every((site) =>
    form.questions.some(
      (q) => admitsAnswer(q) && !q.overrides.some((o) => o.siteId === site.id && o.hidden),
    ),
  );
}

/**
 * Valida la reactivación. Orden: estructura (RN-045) → superposición por Sede (RN-038) →
 * nombre duplicado. Devuelve `OK` con el Formulario sin cambiar; quien llama aplica el estado.
 */
export function validateActivation(
  target: FormDetail,
  others: readonly FormSummary[],
): StatusChangeResult {
  if (!hasValidStructure(target)) return { status: 'INVALID_STRUCTURE' };
  const overlap = findOverlap(target, others);
  if (overlap) return { status: 'OVERLAP', other: overlap.other, sites: overlap.sites };
  const duplicate = findDuplicateName(target, others);
  if (duplicate) return { status: 'DUPLICATE_NAME', other: duplicate };
  return { status: 'OK', form: target };
}
