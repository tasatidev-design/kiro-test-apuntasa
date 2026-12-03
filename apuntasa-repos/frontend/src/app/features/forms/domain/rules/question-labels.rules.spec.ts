import { aQuestion } from '../../testing/fixtures';
import { formatText, KIND_LABELS, overrideTexts, rangeText } from './question-labels.rules';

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

  it('formato Entero o Decimal según los decimales', () => {
    expect(formatText(aQuestion({ decimals: 0 }))).toBe('Entero');
    expect(formatText(aQuestion({ decimals: 2 }))).toBe('Decimal (2)');
    expect(formatText(aQuestion({ kind: 'TEXT' }))).toBe('—');
  });
});

describe('overrideTexts', () => {
  const sites = [
    { id: 's1', label: 'Callao' },
    { id: 's2', label: 'Chimbote' },
  ];
  it('describe la Pregunta oculta y la Especificación propia de cada Sede', () => {
    const q = aQuestion({
      overrides: [
        { siteId: 's1', hidden: true, spec: null },
        { siteId: 's2', hidden: false, spec: { min: 50, max: 54 } },
      ],
    });
    expect(overrideTexts(q, sites)).toEqual(['Callao: oculta', 'Chimbote: Especificación 50 a 54']);
  });
  it('no devuelve nada sin particularidades', () => {
    expect(overrideTexts(aQuestion(), sites)).toEqual([]);
  });
});
