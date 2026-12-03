import {
  aChoiceQuestion,
  aForm,
  anInspection,
  aQuestion,
  aTextQuestion,
  aTitle,
} from '../../testing/fixtures';
import { buildSavePlan, draftFromInspection, isDirty } from './save-plan.rules';

const form = aForm([
  aTitle(),
  aQuestion({ id: 'a', required: true }),
  aQuestion({ id: 'b', required: false }),
  aTextQuestion({ id: 't' }),
  aChoiceQuestion({ id: 'c' }),
]);

describe('draftFromInspection', () => {
  it('sin Inspección devuelve campos vacíos y omite títulos', () => {
    expect(draftFromInspection(form, null)).toEqual({ a: '', b: '', t: '', c: '' });
  });

  it('con Inspección recupera exactamente sus valores, sin copiar otros', () => {
    const insp = anInspection({ a: '3.50', t: 'ok' });
    expect(draftFromInspection(form, insp)).toEqual({ a: '3.50', b: '', t: 'ok', c: '' });
  });

  it('una Respuesta retirada se muestra vacía', () => {
    expect(draftFromInspection(form, anInspection({ a: null }))['a']).toBe('');
  });
});

describe('isDirty', () => {
  it('es falso al abrir y verdadero al cambiar un valor', () => {
    const insp = anInspection({ a: '1' });
    expect(isDirty(form, draftFromInspection(form, insp), insp)).toBe(false);
    expect(isDirty(form, { ...draftFromInspection(form, insp), a: '2' }, insp)).toBe(true);
  });

  it('escribir en una Hora sin registro es un cambio', () => {
    expect(isDirty(form, { a: '1', b: '', t: '', c: '' }, null)).toBe(true);
  });
});

describe('buildSavePlan', () => {
  it('una Pregunta opcional que nunca recibió valor no genera fila (RN-024, CA-CD-03-020)', () => {
    const plan = buildSavePlan(form, { a: '5', b: '', t: '', c: '' }, null);
    expect(plan.answers.map((a) => a.questionId)).toEqual(['a']);
    expect(plan.validCount).toBe(1);
  });

  it('guarda el valor tal como se escribió, sin redondear (RN-DEC-004)', () => {
    const plan = buildSavePlan(form, { a: '3.50', b: '', t: '', c: '' }, null);
    expect(plan.answers[0]?.value).toBe('3.50');
  });

  it('el cero es una Respuesta válida (RN-022)', () => {
    const plan = buildSavePlan(form, { a: '0', b: '', t: '', c: '' }, null);
    expect(plan.validCount).toBe(1);
  });

  it('una Respuesta nueva toma los límites actuales de la Pregunta (CA-CD-03-041)', () => {
    const plan = buildSavePlan(form, { a: '5', b: '', t: 'x', c: 'ok' }, null);
    expect(plan.answers.find((a) => a.questionId === 'a')?.limits).toEqual(
      form.questions[1]?.limits,
    );
    expect(plan.answers.find((a) => a.questionId === 't')?.limits).toBeNull();
  });

  it('corregir conserva los límites originales (CA-CD-04-001, CA-CD-04-007)', () => {
    const original = { valueMin: 0, valueMax: 200, specMin: null, specMax: null };
    const existing = anInspection({ a: '10' }, {}, { a: original });
    const plan = buildSavePlan(form, { a: '12', b: '', t: '', c: '' }, existing);
    expect(plan.answers[0]?.limits).toEqual(original);
  });

  it('retirar una opcional conserva su identidad y límites con valor null (CA-CD-03-021)', () => {
    const original = { valueMin: 0, valueMax: 200, specMin: null, specMax: null };
    const existing = anInspection({ a: '10', b: '4' }, {}, { a: original, b: original });
    const plan = buildSavePlan(form, { a: '10', b: '', t: '', c: '' }, existing);
    expect(plan.answers.find((x) => x.questionId === 'b')).toEqual({
      questionId: 'b',
      value: null,
      limits: original,
    });
    expect(plan.answers.find((x) => x.questionId === 'a')?.value).toBe('10');
    expect(plan.validCount).toBe(1);
  });

  it('volver a responder una retirada reutiliza sus límites originales (CA-CD-03-021-B)', () => {
    const original = { valueMin: 0, valueMax: 200, specMin: null, specMax: null };
    const existing = anInspection({ a: '10', b: null }, {}, { a: original, b: original });
    const plan = buildSavePlan(form, { a: '10', b: '7', t: '', c: '' }, existing);
    expect(plan.answers.find((x) => x.questionId === 'b')?.limits).toEqual(original);
  });

  it('una retirada que sigue vacía no genera nada nuevo', () => {
    const existing = anInspection({ a: '10', b: null });
    const plan = buildSavePlan(form, { a: '10', b: '', t: '', c: '' }, existing);
    expect(plan.answers.map((x) => x.questionId)).toEqual(['a']);
  });

  it('sin ninguna Respuesta válida el plan lo refleja (MSG-079, CA-CD-03-040)', () => {
    expect(buildSavePlan(form, { a: '', b: '', t: '', c: '' }, null).validCount).toBe(0);
    const existing = anInspection({ a: '10' });
    expect(buildSavePlan(form, { a: '', b: '', t: '', c: '' }, existing).validCount).toBe(0);
  });
});
