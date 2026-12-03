/** Filas de datos máximas por hoja de Excel, sin contar la cabecera (8.4.2). */
export const MAX_ROWS_PER_SHEET = 1_048_575;

export interface SheetSlice {
  /** Posición inicial (0-based) y cantidad de filas de datos de la hoja. */
  readonly start: number;
  readonly count: number;
}

/**
 * Reparte `total` filas en hojas sucesivas de hasta `max` filas de datos, sin truncar.
 * Con 0 filas devuelve una hoja vacía (solo cabecera).
 */
export function partitionSheets(total: number, max: number = MAX_ROWS_PER_SHEET): SheetSlice[] {
  if (total <= 0) return [{ start: 0, count: 0 }];
  const slices: SheetSlice[] = [];
  for (let start = 0; start < total; start += max) {
    slices.push({ start, count: Math.min(max, total - start) });
  }
  return slices;
}

/** `Reportes`, `Reportes 2`, `Reportes 3`… */
export const sheetName = (index: number): string =>
  index === 0 ? 'Reportes' : `Reportes ${index + 1}`;
