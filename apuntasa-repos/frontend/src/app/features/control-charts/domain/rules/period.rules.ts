export type PeriodValidation = 'valid' | 'incomplete' | 'inverted';

/** Valida el período de consulta. Las fechas ISO (`yyyy-mm-dd`) se comparan como texto. */
export function validatePeriod(dateFrom: string, dateTo: string): PeriodValidation {
  if (!dateFrom || !dateTo) return 'incomplete';
  return dateFrom > dateTo ? 'inverted' : 'valid';
}

/** `true` si la observación cae dentro del período, ambos extremos incluidos. */
export function isWithinPeriod(isoDate: string, dateFrom: string, dateTo: string): boolean {
  return isoDate >= dateFrom && isoDate <= dateTo;
}
