import type { ApplicableForm, Inspection, StoredAnswer } from '../models/results-entry.model';
import { isBlank, type DraftValues } from './answer-validation.rules';

export interface SavePlan {
  /** Respuestas a conservar: valores nuevos o modificados y retiros (`value: null`). */
  readonly answers: readonly StoredAnswer[];
  /** Respuestas con valor tras guardar. Con cero no se puede crear ni vaciar la Inspección. */
  readonly validCount: number;
}

/** Valores iniciales del borrador a partir de una Inspección (o vacío si no existe). */
export function draftFromInspection(
  form: ApplicableForm,
  inspection: Inspection | null,
): DraftValues {
  const draft: Record<string, string> = {};
  for (const question of form.questions) {
    if (question.kind === 'TITLE') continue;
    draft[question.id] = inspection?.answers[question.id]?.value ?? '';
  }
  return draft;
}

export function isDirty(
  form: ApplicableForm,
  draft: DraftValues,
  inspection: Inspection | null,
): boolean {
  const baseline = draftFromInspection(form, inspection);
  return Object.keys(baseline).some((id) => (draft[id] ?? '') !== baseline[id]);
}

/**
 * Arma las Respuestas a guardar.
 * - Una Pregunta opcional que nunca recibió valor no genera fila (RN-024).
 * - Vaciar una Respuesta existente la retira conservando su identidad y límites (RN-024, RN-042).
 * - Volver a responder una retirada reutiliza sus límites originales.
 */
export function buildSavePlan(
  form: ApplicableForm,
  draft: DraftValues,
  existing: Inspection | null,
): SavePlan {
  const answers: StoredAnswer[] = [];
  for (const question of form.questions) {
    if (question.kind === 'TITLE') continue;
    const raw = (draft[question.id] ?? '').trim();
    const stored = existing?.answers[question.id];
    if (isBlank(raw)) {
      if (stored && stored.value !== null) {
        answers.push({ questionId: question.id, value: null, limits: stored.limits });
      }
      continue;
    }
    answers.push({
      questionId: question.id,
      value: raw,
      limits: stored?.limits ?? (question.kind === 'NUMERIC' ? question.limits : null),
    });
  }
  return { answers, validCount: answers.filter((a) => a.value !== null).length };
}
