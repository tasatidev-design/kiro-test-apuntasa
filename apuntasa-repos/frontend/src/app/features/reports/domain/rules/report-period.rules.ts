import { REPORTS_MESSAGES as MSG } from '../reports.messages';

export type PeriodIssue = 'missing-from' | 'missing-to' | 'inverted' | 'too-long';

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Suma meses a una fecha ISO sin desbordar el día (31-ene + 1 mes = 28/29-feb). */
export function addMonths(isoDate: string, months: number): string {
  const [y, m, d] = isoDate.split('-').map(Number) as [number, number, number];
  const target = new Date(Date.UTC(y, m - 1 + months, 1));
  const lastDay = new Date(
    Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0),
  ).getUTCDate();
  target.setUTCDate(Math.min(d, lastDay));
  return target.toISOString().slice(0, 10);
}

/** Suma días a una fecha ISO. */
export function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * Valida el período de consulta: ambas fechas, Desde ≤ Hasta y rango máximo de 12 meses (8.4.2).
 * Devuelve el primer problema por campo para mostrarlo bajo el control afectado.
 */
export function validateReportPeriod(
  dateFrom: string,
  dateTo: string,
): Partial<Record<'dateFrom' | 'dateTo', { issue: PeriodIssue; message: string }>> {
  const errors: Partial<Record<'dateFrom' | 'dateTo', { issue: PeriodIssue; message: string }>> =
    {};
  const hasFrom = ISO.test(dateFrom);
  const hasTo = ISO.test(dateTo);
  if (!hasFrom) errors.dateFrom = { issue: 'missing-from', message: MSG.missingFrom };
  if (!hasTo) errors.dateTo = { issue: 'missing-to', message: MSG.missingTo };
  if (!hasFrom || !hasTo) return errors;

  if (dateFrom > dateTo) {
    errors.dateTo = { issue: 'inverted', message: MSG.invertedPeriod };
  } else if (dateTo > addMonths(dateFrom, 12)) {
    errors.dateTo = { issue: 'too-long', message: MSG.periodTooLong };
  }
  return errors;
}
