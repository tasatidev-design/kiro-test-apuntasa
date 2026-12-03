import { aChoiceQuestion, aForm, anInspection, aQuestion, aTitle } from '../../testing/fixtures';
import { buildSummaryMatrix, EMPTY_CELL } from './summary.rules';

const form = aForm([aTitle(), aQuestion({ id: 'a', name: 'Temp' }), aChoiceQuestion({ id: 'c' })]);

describe('buildSummaryMatrix', () => {
  it('sin Inspecciones no inventa columnas de hora (CA estado vacío, fig. 9.7)', () => {
    const m = buildSummaryMatrix(form, []);
    expect(m.columns).toEqual([]);
    expect(m.rows.every((r) => r.cells.length === 0)).toBe(true);
  });

  it('columnas por hora real en orden cronológico, con sus propios valores', () => {
    const m = buildSummaryMatrix(form, [
      anInspection({ a: '9.5' }, { time: '10:30' }),
      anInspection({ a: '8.0' }, { time: '08:03' }),
    ]);
    expect(m.columns.map((c) => c.time)).toEqual(['08:03', '10:30']);
    expect(m.rows.find((r) => r.questionId === 'a')?.cells).toEqual(['8.0', '9.5']);
  });

  it('omite los títulos y muestra — donde no hay Respuesta o fue retirada', () => {
    const m = buildSummaryMatrix(form, [anInspection({ a: null }, { time: '08:00' })]);
    expect(m.rows.map((r) => r.questionId)).toEqual(['a', 'c']);
    expect(m.rows[0]?.cells).toEqual([EMPTY_CELL]);
    expect(m.rows[1]?.cells).toEqual([EMPTY_CELL]);
  });

  it('muestra la etiqueta de la opción elegida', () => {
    const m = buildSummaryMatrix(form, [anInspection({ c: 'mant' }, { time: '08:00' })]);
    expect(m.rows.find((r) => r.questionId === 'c')?.cells).toEqual(['En mantenimiento']);
  });

  it('muestra el valor sin redondeo de presentación (RN-DEC-004)', () => {
    const m = buildSummaryMatrix(form, [anInspection({ a: '3.50' }, { time: '08:00' })]);
    expect(m.rows[0]?.cells).toEqual(['3.50']);
  });

  it('conserva el estado de sincronización de cada columna', () => {
    const m = buildSummaryMatrix(form, [
      anInspection({ a: '1' }, { time: '08:00', sync: 'PENDING' }),
    ]);
    expect(m.columns[0]?.sync).toBe('PENDING');
  });
});
