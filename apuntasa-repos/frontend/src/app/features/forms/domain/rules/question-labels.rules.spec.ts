import { KIND_LABELS, rangeText } from './question-labels.rules';

describe('question-labels.rules', () => {
  it('nombra los cuatro tipos de Pregunta de la spec', () => {
    expect(Object.values(KIND_LABELS)).toEqual([
      'Dato Numérico',
      'Respuesta de Texto',
      'Opción Múltiple',
      'Título / División',
    ]);
  });

  it('muestra rangos con guion cuando faltan límites', () => {
    expect(rangeText({ min: 0, max: 150 })).toBe('0 a 150');
    expect(rangeText({ min: 3, max: null })).toBe('3 a —');
    expect(rangeText(null)).toBe('—');
  });
});
