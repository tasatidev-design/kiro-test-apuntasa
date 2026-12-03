import { FORMS_MESSAGES as MSG, maxLengthMessage } from '../forms.messages';
import type { FormDraft, FormErrors, QuestionDraft, RangeDraft } from '../models/form-draft.model';
import { hasValidStructure } from './form-activation.rules';
import { normalizeText } from './form-filter.rules';

export const LIMITS = { name: 180, question: 500, option: 250 } as const;

/** Claves de error por campo: la pantalla las usa para señalar el campo afectado. */
export const errorKeys = {
  name: 'name',
  equipment: 'equipment',
  formType: 'formType',
  sites: 'sites',
  structure: 'structure',
  questionText: (q: string) => `q:${q}:text`,
  unit: (q: string) => `q:${q}:unit`,
  value: (q: string) => `q:${q}:value`,
  spec: (q: string) => `q:${q}:spec`,
  options: (q: string) => `q:${q}:options`,
  option: (q: string, o: string) => `q:${q}:option:${o}`,
  siteSpec: (q: string, siteId: string) => `q:${q}:site:${siteId}:spec`,
  /** Aviso de una acción rechazada sobre la Pregunta (p. ej. eliminar una con Respuestas). */
  remove: (q: string) => `q:${q}:remove`,
  removeOption: (q: string, o: string) => `q:${q}:option:${o}:remove`,
} as const;

const isEmpty = (r: RangeDraft): boolean => r.min === null && r.max === null;
const isComplete = (r: RangeDraft): boolean => r.min !== null && r.max !== null;

/** Un par de límites debe estar completo y ordenado (RN-007). Devuelve el literal o `null`. */
function pairError(range: RangeDraft): string | null {
  if (!isComplete(range)) return MSG.rangeIncomplete;
  return (range.min as number) > (range.max as number) ? MSG.rangeInverted : null;
}

/** La Especificación admite igualdad con los límites de Valor (inclusivo). */
const within = (spec: RangeDraft, value: RangeDraft): boolean =>
  (spec.min as number) >= (value.min as number) && (spec.max as number) <= (value.max as number);

function validateNumeric(q: QuestionDraft, errors: Record<string, string>): void {
  if (!q.unit) errors[errorKeys.unit(q.key)] = MSG.required;
  // Valor es obligatorio (CA-BC02-01-015); Especificación es opcional pero, si se informa, completa.
  const valueError = pairError(q.value);
  if (valueError) errors[errorKeys.value(q.key)] = valueError;
  const valueOk = valueError === null;

  if (!isEmpty(q.spec)) {
    const specError =
      pairError(q.spec) ?? (valueOk && !within(q.spec, q.value) ? MSG.specOutsideValue : null);
    if (specError) errors[errorKeys.spec(q.key)] = specError;
  }
  for (const o of q.overrides) {
    if (!o.spec) continue;
    const error =
      pairError(o.spec) ?? (valueOk && !within(o.spec, q.value) ? MSG.specOutsideValue : null);
    if (error) errors[errorKeys.siteSpec(q.key, o.siteId)] = error;
  }
}

function validateChoice(q: QuestionDraft, errors: Record<string, string>): void {
  if (q.options.length === 0) errors[errorKeys.options(q.key)] = MSG.required;
  const seen = new Set<string>();
  for (const o of q.options) {
    const key = errorKeys.option(q.key, o.key);
    const label = o.label.trim();
    if (!label) errors[key] = MSG.required;
    else if (label.length > LIMITS.option) errors[key] = maxLengthMessage('Opción', LIMITS.option);
    else if (seen.has(normalizeText(label))) errors[key] = MSG.duplicateOption;
    seen.add(normalizeText(label));
  }
}

/**
 * Valida toda la definición antes de enviarla (CU-BC02-01 FE-02). Devuelve un error por campo;
 * vacío si es válida. El orden de Preguntas y opciones es posicional, por lo que no puede repetirse.
 */
export function validateDraft(draft: FormDraft): FormErrors {
  const errors: Record<string, string> = {};
  const name = draft.name.trim();
  if (!name) errors[errorKeys.name] = MSG.required;
  else if (name.length > LIMITS.name)
    errors[errorKeys.name] = maxLengthMessage('Nombre del Formulario', LIMITS.name);
  if (!draft.equipmentId) errors[errorKeys.equipment] = MSG.required;
  if (!draft.formTypeId) errors[errorKeys.formType] = MSG.required;
  if (draft.siteIds.length === 0) errors[errorKeys.sites] = MSG.required;

  for (const q of draft.questions) {
    const text = q.text.trim();
    if (!text) errors[errorKeys.questionText(q.key)] = MSG.required;
    else if (text.length > LIMITS.question)
      errors[errorKeys.questionText(q.key)] = maxLengthMessage('Pregunta', LIMITS.question);
    if (q.kind === 'NUMERIC') validateNumeric(q, errors);
    if (q.kind === 'CHOICE') validateChoice(q, errors);
  }

  // RN-045: un Formulario activo exige, en cada Sede aplicada, una Pregunta visible que admita Respuesta.
  if (draft.status === 'ACTIVE' && draft.siteIds.length > 0) {
    const structure = {
      sites: draft.siteIds.map((id) => ({ id })),
      questions: draft.questions,
    };
    if (!hasValidStructure(structure)) errors[errorKeys.structure] = MSG.invalidStructure;
  }
  return errors;
}
