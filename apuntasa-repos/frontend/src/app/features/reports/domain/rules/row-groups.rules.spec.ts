import { aRow } from '../../testing/fixtures';
import { groupRows } from './row-groups.rules';

describe('groupRows', () => {
  it('agrupa las preguntas de una misma Inspección y conserva el orden', () => {
    const groups = groupRows([
      aRow({ question: 'A', value: '1' }),
      aRow({ question: 'B', value: '2' }),
      aRow({ time: '11:00', question: 'A', value: '3' }),
    ]);
    expect(groups).toHaveLength(2);
    expect(groups[0]?.items.map((i) => i.question)).toEqual(['A', 'B']);
    expect(groups[1]?.time).toBe('11:00');
  });

  it('distingue equipo y tipo de formulario', () => {
    const groups = groupRows([
      aRow({ equipment: 'Cocina' }),
      aRow({ equipment: 'Prensa' }),
      aRow({ formType: 'CTQ' }),
    ]);
    expect(groups).toHaveLength(3);
  });

  it('no pierde filas', () => {
    const input = Array.from({ length: 10 }, (_, i) => aRow({ question: `Q${i}` }));
    expect(groupRows(input).reduce((sum, g) => sum + g.items.length, 0)).toBe(10);
  });

  it('sin filas devuelve vacío', () => {
    expect(groupRows([])).toEqual([]);
  });
});
