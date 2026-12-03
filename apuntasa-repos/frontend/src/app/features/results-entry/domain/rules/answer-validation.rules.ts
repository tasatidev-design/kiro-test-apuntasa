import {
  RESULTS_ENTRY_MESSAGES as MSG,
  decimalsMessage,
  maxLengthMessage,
  specRangeMessage,
  valueRangeMessage,
} from '../results-entry.messages';
import type {
  ApplicableForm,
  FormQuestion,
  Inspection,
  NumericLimits,
  StoredAnswer,
} from '../models/results-entry.model';

export interface FieldIssues {
  /** Bloquean el Guardado. */
  readonly errors: readonly string[];
  /** Advierten pero permiten guardar (Especificación, RN-027). */
  readonly warnings: readonly string[];
}

export type DraftValues = Readonly<Record<string, string>>;
export type FormIssues = Readonly<Record<string, FieldIssues>>;

const NO_ISSUES: FieldIssues = { errors: [], warnings: [] };
const NUMBER_FORMAT = /^-?\d+(\.\d+)?$/;

export const isBlank = (raw: string | undefined): boolean => (raw ?? '').trim() === '';

/** Los límites de una Respuesta ya guardada son los de su primer registro (RN-042). */
export function limitsFor(question: FormQuestion, stored: StoredAnswer | undefined): NumericLimits {
  return stored?.limits ?? question.limits;
}

const withComplement = (standard: string, complement: string | null): string => {
  const extra = complement?.trim();
  return extra ? `${standard} ${extra}` : standard;
};

/** Valida una Respuesta. Cero es válido; nunca se redondea para aceptar una entrada. */
export function validateAnswer(
  question: FormQuestion,
  raw: string | undefined,
  limits: NumericLimits = question.limits,
): FieldIssues {
  if (question.kind === 'TITLE') return NO_ISSUES;
  const value = (raw ?? '').trim();

  if (value === '') {
    return question.required ? { errors: [MSG.required], warnings: [] } : NO_ISSUES;
  }

  switch (question.kind) {
    case 'TEXT':
      return value.length > question.maxLength
        ? { errors: [maxLengthMessage(question.name, question.maxLength)], warnings: [] }
        : NO_ISSUES;
    case 'CHOICE':
      return question.options.some((o) => o.id === value)
        ? NO_ISSUES
        : { errors: [MSG.optionNotInQuestion], warnings: [] };
    case 'NUMERIC':
      return validateNumeric(question, value, limits);
  }
}

function validateNumeric(
  question: FormQuestion,
  value: string,
  limits: NumericLimits,
): FieldIssues {
  if (!NUMBER_FORMAT.test(value)) return { errors: [MSG.invalidNumber], warnings: [] };

  const errors: string[] = [];
  const warnings: string[] = [];
  const decimals = value.split('.')[1]?.length ?? 0;
  if (decimals > question.decimals) errors.push(decimalsMessage(question.decimals));

  const n = Number(value);
  const belowValue = limits.valueMin !== null && n < limits.valueMin;
  const aboveValue = limits.valueMax !== null && n > limits.valueMax;
  const hasSpecPair = limits.specMin !== null && limits.specMax !== null;
  const outOfSpec =
    hasSpecPair && (n < (limits.specMin as number) || n > (limits.specMax as number));

  // El texto personalizado se muestra una sola vez: tras el primer mensaje de rango (RN-027).
  let complement: string | null = question.outOfRangeMessage;
  if (belowValue || aboveValue) {
    errors.push(withComplement(valueRangeMessage(limits.valueMin, limits.valueMax), complement));
    complement = null;
  }
  if (outOfSpec) {
    warnings.push(withComplement(specRangeMessage(limits.specMin, limits.specMax), complement));
  }
  return { errors, warnings };
}

/** Valida todas las Preguntas de captura del Formulario con los límites que correspondan a cada una. */
export function validateForm(
  form: ApplicableForm,
  draft: DraftValues,
  existing: Inspection | null,
): FormIssues {
  const issues: Record<string, FieldIssues> = {};
  for (const question of form.questions) {
    if (question.kind === 'TITLE') continue;
    const stored = existing?.answers[question.id];
    issues[question.id] = validateAnswer(question, draft[question.id], limitsFor(question, stored));
  }
  return issues;
}

export const hasBlockingErrors = (issues: FormIssues): boolean =>
  Object.values(issues).some((i) => i.errors.length > 0);

export const hasWarnings = (issues: FormIssues): boolean =>
  Object.values(issues).some((i) => i.warnings.length > 0);
