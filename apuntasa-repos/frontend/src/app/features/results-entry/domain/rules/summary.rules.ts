import type { ApplicableForm, Inspection, SyncState } from '../models/results-entry.model';

export interface SummaryColumn {
  readonly time: string;
  readonly sync: SyncState;
}

export interface SummaryRow {
  readonly questionId: string;
  readonly name: string;
  readonly unit: string | null;
  /** Un valor por columna, en el mismo orden; `—` si no hay Respuesta. */
  readonly cells: readonly string[];
}

export interface SummaryMatrix {
  readonly columns: readonly SummaryColumn[];
  readonly rows: readonly SummaryRow[];
}

export const EMPTY_CELL = '—';

/**
 * Matriz Pregunta × Hora real de las Inspecciones del día (CU-BC03-02). Las columnas son solo
 * las Horas con Inspección guardada: no se inventan horas. Los valores se muestran tal como se
 * guardaron, sin redondeo de presentación (RN-DEC-004).
 */
export function buildSummaryMatrix(
  form: ApplicableForm,
  inspections: readonly Inspection[],
): SummaryMatrix {
  const sorted = [...inspections].sort((a, b) => a.time.localeCompare(b.time));
  const columns = sorted.map((i) => ({ time: i.time, sync: i.sync }));
  const rows = form.questions
    .filter((q) => q.kind !== 'TITLE')
    .map((question) => ({
      questionId: question.id,
      name: question.name,
      unit: question.unit,
      cells: sorted.map((inspection) => {
        const value = inspection.answers[question.id]?.value;
        if (value === null || value === undefined || value === '') return EMPTY_CELL;
        if (question.kind === 'CHOICE') {
          return question.options.find((o) => o.id === value)?.label ?? value;
        }
        return value;
      }),
    }));
  return { columns, rows };
}
