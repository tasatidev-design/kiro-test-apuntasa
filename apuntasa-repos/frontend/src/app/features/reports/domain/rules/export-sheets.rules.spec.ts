import { MAX_ROWS_PER_SHEET, partitionSheets, sheetName } from './export-sheets.rules';

describe('partitionSheets (8.4.2, CA-CD-06-012)', () => {
  it('una hoja cuando cabe', () => {
    expect(partitionSheets(100)).toEqual([{ start: 0, count: 100 }]);
    expect(partitionSheets(MAX_ROWS_PER_SHEET)).toEqual([{ start: 0, count: MAX_ROWS_PER_SHEET }]);
  });

  it('una fila más abre una segunda hoja sin truncar', () => {
    const slices = partitionSheets(MAX_ROWS_PER_SHEET + 1);
    expect(slices).toEqual([
      { start: 0, count: 1_048_575 },
      { start: 1_048_575, count: 1 },
    ]);
  });

  it('las hojas suman exactamente el total', () => {
    const total = 2_500_000;
    const slices = partitionSheets(total);
    expect(slices).toHaveLength(3);
    expect(slices.reduce((sum, s) => sum + s.count, 0)).toBe(total);
  });

  it('sin filas devuelve una hoja solo con cabecera', () => {
    expect(partitionSheets(0)).toEqual([{ start: 0, count: 0 }]);
  });

  it('nombra las hojas sucesivas', () => {
    expect([0, 1, 2].map(sheetName)).toEqual(['Reportes', 'Reportes 2', 'Reportes 3']);
  });
});
