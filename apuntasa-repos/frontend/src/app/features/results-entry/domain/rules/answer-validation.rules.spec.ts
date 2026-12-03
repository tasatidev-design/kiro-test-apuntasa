import {
  RESULTS_ENTRY_MESSAGES as MSG,
  decimalsMessage,
  maxLengthMessage,
  specRangeMessage,
  valueRangeMessage,
} from '../results-entry.messages';
import {
  aChoiceQuestion,
  aForm,
  anInspection,
  aQuestion,
  aTextQuestion,
  aTitle,
} from '../../testing/fixtures';
import {
  hasBlockingErrors,
  hasWarnings,
  isBlank,
  limitsFor,
  validateAnswer,
  validateForm,
} from './answer-validation.rules';

describe('validateAnswer · numéricas', () => {
  const q = aQuestion({ decimals: 1, required: true });

  it('acepta el cero (RN-022) y un valor dentro de rangos (CA-CD-03-017)', () => {
    // 0 está dentro del Rango de Valor (0–150): es válido; solo advierte por la Especificación (90–95).
    const zero = validateAnswer(q, '0');
    expect(zero.errors).toEqual([]);
    expect(zero.warnings).toEqual([specRangeMessage(90, 95)]);
    expect(validateAnswer(q, '92.5')).toEqual({ errors: [], warnings: [] });
  });

  it('los límites son inclusivos', () => {
    expect(validateAnswer(q, '0').errors).toEqual([]);
    expect(validateAnswer(q, '150').errors).toEqual([]);
    expect(validateAnswer(q, '90').warnings).toEqual([]);
    expect(validateAnswer(q, '95').warnings).toEqual([]);
  });

  it('obligatoria vacía o con solo espacios: MSG-023 (CA-CD-03-013)', () => {
    expect(validateAnswer(q, '').errors).toEqual([MSG.required]);
    expect(validateAnswer(q, '   ').errors).toEqual([MSG.required]);
    expect(validateAnswer(q, undefined).errors).toEqual([MSG.required]);
  });

  it('opcional vacía no genera error', () => {
    expect(validateAnswer(aQuestion({ required: false }), '')).toEqual({
      errors: [],
      warnings: [],
    });
  });

  it('rechaza más decimales de los permitidos sin redondear: MSG-024 (CA-CD-03-014)', () => {
    expect(validateAnswer(q, '92.55').errors).toContain(decimalsMessage(1));
    expect(validateAnswer(aQuestion({ decimals: 0 }), '3.5').errors).toContain(decimalsMessage(0));
    expect(validateAnswer(aQuestion({ decimals: 2 }), '3.55').errors).toEqual([]);
    expect(validateAnswer(aQuestion({ decimals: 2 }), '3.555').errors).toContain(
      decimalsMessage(2),
    );
  });

  it('rechaza formato no numérico y la coma decimal (se usa punto)', () => {
    expect(validateAnswer(q, 'abc').errors).toEqual([MSG.invalidNumber]);
    expect(validateAnswer(q, '3,5').errors).toEqual([MSG.invalidNumber]);
    expect(validateAnswer(q, '1e3').errors).toEqual([MSG.invalidNumber]);
  });

  it('fuera del Rango de Valor bloquea con MSG-025 (CA-CD-03-015)', () => {
    expect(validateAnswer(q, '151').errors).toEqual([valueRangeMessage(0, 150)]);
    expect(validateAnswer(q, '-1').errors).toEqual([valueRangeMessage(0, 150)]);
  });

  it('fuera de Especificación solo advierte con MSG-026 y no bloquea (RN-027, CA-CD-03-016)', () => {
    const r = validateAnswer(q, '100');
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([specRangeMessage(90, 95)]);
  });

  it('fuera de Valor y de Especificación muestra ambos mensajes (CA-CD-03-031-C)', () => {
    const r = validateAnswer(q, '200');
    expect(r.errors).toEqual([valueRangeMessage(0, 150)]);
    expect(r.warnings).toEqual([specRangeMessage(90, 95)]);
  });

  it('sin par completo de Especificación no advierte', () => {
    const half = aQuestion({ limits: { valueMin: 0, valueMax: 150, specMin: 90, specMax: null } });
    expect(validateAnswer(half, '100').warnings).toEqual([]);
  });

  describe('texto personalizado de fuera de rango (6.2.2.4)', () => {
    const custom = aQuestion({ outOfRangeMessage: 'Avisar al supervisor.' });

    it('se añade al mensaje de Valor (CA-CD-03-031)', () => {
      expect(validateAnswer(custom, '151').errors).toEqual([
        `${valueRangeMessage(0, 150)} Avisar al supervisor.`,
      ]);
    });

    it('se añade a la Especificación cuando solo ella se incumple (CA-CD-03-031-B)', () => {
      expect(validateAnswer(custom, '100').warnings).toEqual([
        `${specRangeMessage(90, 95)} Avisar al supervisor.`,
      ]);
    });

    it('con ambos incumplimientos aparece una sola vez (CA-CD-03-031-C)', () => {
      const r = validateAnswer(custom, '200');
      expect(r.errors[0]).toContain('Avisar al supervisor.');
      expect(r.warnings[0]).not.toContain('Avisar al supervisor.');
    });

    it('un complemento vacío o de espacios no se añade (CA-CD-03-038)', () => {
      const blank = aQuestion({ outOfRangeMessage: '   ' });
      expect(validateAnswer(blank, '151').errors).toEqual([valueRangeMessage(0, 150)]);
    });
  });

  it('usa los límites que se le indiquen, no los actuales de la Pregunta (RN-042, CA-CD-04-007)', () => {
    const original = { valueMin: 0, valueMax: 200, specMin: null, specMax: null };
    expect(validateAnswer(q, '180').errors).toEqual([valueRangeMessage(0, 150)]);
    expect(validateAnswer(q, '180', original).errors).toEqual([]);
  });
});

describe('validateAnswer · texto, opción y títulos', () => {
  it('texto obligatorio con solo espacios es inválido (RN-023)', () => {
    expect(validateAnswer(aTextQuestion({ required: true }), '   ').errors).toEqual([MSG.required]);
  });

  it('texto de más de 1000 caracteres: MSG-055 con el nombre del campo (CA-CD-03-030)', () => {
    const q = aTextQuestion();
    expect(validateAnswer(q, 'x'.repeat(1000)).errors).toEqual([]);
    expect(validateAnswer(q, 'x'.repeat(1001)).errors).toEqual([
      maxLengthMessage('Observaciones', 1000),
    ]);
  });

  it('una opción ajena a la Pregunta se rechaza con MSG-054 (CA-CD-03-022-B)', () => {
    const q = aChoiceQuestion();
    expect(validateAnswer(q, 'ok').errors).toEqual([]);
    expect(validateAnswer(q, 'otra').errors).toEqual([MSG.optionNotInQuestion]);
  });

  it('un Título/División no exige Respuesta (RN-025)', () => {
    expect(validateAnswer(aTitle(), '')).toEqual({ errors: [], warnings: [] });
  });
});

describe('validateForm', () => {
  const form = aForm([
    aTitle(),
    aQuestion({ id: 'a', required: true }),
    aQuestion({ id: 'b', required: false }),
  ]);

  it('valida cada Pregunta de captura y omite los títulos', () => {
    const issues = validateForm(form, { a: '', b: '' }, null);
    expect(Object.keys(issues)).toEqual(['a', 'b']);
    expect(hasBlockingErrors(issues)).toBe(true);
  });

  it('sin errores bloqueantes y con advertencias permite guardar (RN-027)', () => {
    const issues = validateForm(form, { a: '100', b: '' }, null);
    expect(hasBlockingErrors(issues)).toBe(false);
    expect(hasWarnings(issues)).toBe(true);
  });

  it('al corregir una Respuesta existente usa sus límites originales (CA-CD-04-007)', () => {
    const original = { valueMin: 0, valueMax: 200, specMin: null, specMax: null };
    const existing = anInspection({ a: '10' }, {}, { a: original });
    expect(hasBlockingErrors(validateForm(form, { a: '180', b: '' }, existing))).toBe(false);
    expect(hasBlockingErrors(validateForm(form, { a: '180', b: '' }, null))).toBe(true);
  });
});

describe('utilidades', () => {
  it('isBlank trata solo espacios como vacío pero no el cero', () => {
    expect(isBlank('  ')).toBe(true);
    expect(isBlank(undefined)).toBe(true);
    expect(isBlank('0')).toBe(false);
  });

  it('limitsFor prefiere los límites guardados', () => {
    const q = aQuestion();
    const stored = {
      questionId: 'q1',
      value: '1',
      limits: { valueMin: 5, valueMax: 6, specMin: null, specMax: null },
    };
    expect(limitsFor(q, stored).valueMax).toBe(6);
    expect(limitsFor(q, undefined).valueMax).toBe(150);
  });
});
