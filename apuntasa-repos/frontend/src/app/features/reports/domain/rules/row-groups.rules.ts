import type { ReportRow } from '../models/report.model';

export interface RowGroup {
  readonly key: string;
  readonly date: string;
  readonly time: string;
  readonly business: string;
  readonly site: string;
  readonly category: string;
  readonly process: string;
  readonly equipment: string;
  readonly formType: string;
  readonly items: readonly Pick<ReportRow, 'question' | 'value' | 'unit'>[];
}

/**
 * Agrupa filas consecutivas del mismo contexto (fecha, hora, equipo y tipo) para la presentación
 * compacta: una tarjeta por Inspección con su lista Pregunta/Valor. No altera el orden ni el total.
 */
export function groupRows(rows: readonly ReportRow[]): RowGroup[] {
  const groups = new Map<string, { head: RowGroup; items: RowGroup['items'][number][] }>();
  for (const row of rows) {
    const key = [
      row.date,
      row.time,
      row.business,
      row.site,
      row.category,
      row.process,
      row.equipment,
      row.formType,
    ].join('|');
    let group = groups.get(key);
    if (!group) {
      group = {
        head: {
          key,
          date: row.date,
          time: row.time,
          business: row.business,
          site: row.site,
          category: row.category,
          process: row.process,
          equipment: row.equipment,
          formType: row.formType,
          items: [],
        },
        items: [],
      };
      groups.set(key, group);
    }
    group.items.push({ question: row.question, value: row.value, unit: row.unit });
  }
  return [...groups.values()].map((g) => ({ ...g.head, items: g.items }));
}
