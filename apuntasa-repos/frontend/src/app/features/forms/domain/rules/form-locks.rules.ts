import type {
  FormDefinitionInput,
  FormDetail,
  QuestionDefinition,
  QuestionInput,
} from '../models/form.model';
import type { FormDraft, QuestionDraft } from '../models/form-draft.model';

/**
 * Bloqueos de una definición guardada (FA-01.3, RN-047). Con Inspecciones solo se admiten
 * correcciones cosméticas, de orden y de disponibilidad; los rangos sí pueden cambiar (RN-042).
 */
export const isEditing = (draft: FormDraft): boolean => draft.id !== null;
/** Un Formulario guardado no cambia de Equipo (MSG-082). */
export const isEquipmentLocked = (draft: FormDraft): boolean => isEditing(draft);
/** El Tipo da significado a las capturas ya hechas. */
export const isFormTypeLocked = (draft: FormDraft): boolean => draft.hasResults;
/** Con Resultados no se agregan ni se quitan Preguntas, ni cambian su tipo, obligatoriedad u opciones. */
export const isStructureLocked = (draft: FormDraft): boolean => draft.hasResults;
/** Una Pregunta con Respuestas conserva su Unidad (CA-BC02-01-020). */
export const isUnitLocked = (q: QuestionDraft): boolean => q.hasResponses;

export type LockViolation =
  | { readonly status: 'LOCKED' }
  | { readonly status: 'EQUIPMENT_LOCKED' }
  | { readonly status: 'RESPONSES'; readonly element: 'QUESTION' | 'OPTION' };

const sameOptions = (a: QuestionDefinition, b: QuestionInput): boolean => {
  const before = new Set(a.options.map((o) => o.id));
  return (
    b.options.length === before.size && b.options.every((o) => o.id !== null && before.has(o.id))
  );
};

/**
 * Compara lo guardado con lo que se pretende guardar. Es la validación que repite el servidor:
 * la pantalla ya deshabilita estos cambios, pero un cliente alterado no debe poder hacerlos.
 */
export function findLockViolation(
  original: FormDetail,
  input: FormDefinitionInput,
): LockViolation | null {
  if (input.equipmentId !== original.equipment.id) return { status: 'EQUIPMENT_LOCKED' };

  const sent = new Map(input.questions.filter((q) => q.id).map((q) => [q.id as string, q]));
  for (const q of original.questions) {
    if (sent.has(q.id)) continue;
    if (q.hasResponses) return { status: 'RESPONSES', element: 'QUESTION' };
    if (original.hasResults) return { status: 'LOCKED' };
  }
  for (const q of original.questions) {
    const next = sent.get(q.id);
    if (!next) continue;
    if (q.hasResponses && next.unit !== q.unit) return { status: 'LOCKED' };
    if (!original.hasResults) continue;
    if (next.kind !== q.kind || next.required !== q.required) return { status: 'LOCKED' };
    for (const o of q.options) {
      if (next.options.some((n) => n.id === o.id)) continue;
      return o.hasResponses ? { status: 'RESPONSES', element: 'OPTION' } : { status: 'LOCKED' };
    }
    if (!sameOptions(q, next)) return { status: 'LOCKED' };
  }
  if (original.hasResults) {
    if (input.formTypeId !== original.formType.id) return { status: 'LOCKED' };
    if (input.questions.some((q) => q.id === null)) return { status: 'LOCKED' };
  }
  return null;
}
