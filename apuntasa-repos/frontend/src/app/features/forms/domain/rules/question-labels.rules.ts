import type { NumericRange, QuestionDefinition, QuestionKind } from '../models/form.model';

export const KIND_LABELS: Readonly<Record<QuestionKind, string>> = {
  NUMERIC: 'Dato Numérico',
  TEXT: 'Respuesta de Texto',
  CHOICE: 'Opción Múltiple',
  TITLE: 'Título / División',
};

const bound = (value: number | null): string => (value === null ? '—' : String(value));

/** `0 a 150`; `—` si el rango no está definido. */
export function rangeText(range: NumericRange | null): string {
  return range ? `${bound(range.min)} a ${bound(range.max)}` : '—';
}

/** Formato numérico de la Pregunta: Entero (0 decimales) o Decimal con 1 o 2. */
export function formatText(question: QuestionDefinition): string {
  if (question.kind !== 'NUMERIC') return '—';
  return question.decimals === 0 ? 'Entero' : `Decimal (${question.decimals})`;
}

/** Particularidades por Sede de una Pregunta, en texto legible (`Chimbote: oculta`). */
export function overrideTexts(
  question: QuestionDefinition,
  sites: readonly { id: string; label: string }[],
): string[] {
  const out: string[] = [];
  for (const override of question.overrides) {
    const site = sites.find((s) => s.id === override.siteId)?.label ?? override.siteId;
    if (override.hidden) out.push(`${site}: oculta`);
    else if (override.spec) out.push(`${site}: Especificación ${rangeText(override.spec)}`);
  }
  return out;
}
