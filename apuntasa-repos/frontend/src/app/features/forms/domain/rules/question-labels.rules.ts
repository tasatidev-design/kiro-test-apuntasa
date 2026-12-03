import type { NumericRange, QuestionKind } from '../models/form.model';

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
