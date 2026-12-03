import type { FormDefinitionInput } from '../models/form.model';
import { aDetail, aQuestion } from '../../testing/fixtures';
import { draftFromDetail, toDefinitionInput } from './form-draft.rules';
import { findLockViolation, isStructureLocked, isUnitLocked } from './form-locks.rules';

const choice = (hasResponses = false) =>
  aQuestion({
    id: 'c',
    order: 2,
    kind: 'CHOICE',
    unit: null,
    value: null,
    spec: null,
    options: [
      { id: 'o1', label: 'Sí', order: 1, hasResponses },
      { id: 'o2', label: 'No', order: 2, hasResponses },
    ],
    hasResponses,
  });

const withResults = () =>
  aDetail({
    id: 'f1',
    hasResults: true,
    questions: [aQuestion({ hasResponses: true }), choice(true)],
  });

const inputOf = (
  detail = withResults(),
  change: (i: FormDefinitionInput) => FormDefinitionInput = (i) => i,
) => change(toDefinitionInput(draftFromDetail(detail, 'op')));

describe('form-locks.rules', () => {
  it('sin cambios no hay bloqueo', () => {
    expect(findLockViolation(withResults(), inputOf())).toBeNull();
  });

  it('con Resultados la estructura está bloqueada; la Unidad solo con Respuestas', () => {
    const d = draftFromDetail(withResults(), 'op');
    expect(isStructureLocked(d)).toBe(true);
    expect(isUnitLocked(d.questions[0]!)).toBe(true);
    expect(isStructureLocked(draftFromDetail(aDetail(), 'op'))).toBe(false);
  });

  describe('Equipo (RN-047, MSG-082)', () => {
    it('un Formulario guardado no cambia de Equipo, haya o no Resultados', () => {
      const detail = aDetail({ id: 'f1' });
      const input = inputOf(detail, (i) => ({ ...i, equipmentId: 'otro' }));
      expect(findLockViolation(detail, input)).toEqual({ status: 'EQUIPMENT_LOCKED' });
    });
  });

  describe('con Resultados (MSG-010)', () => {
    it('no cambia el Tipo', () => {
      const input = inputOf(withResults(), (i) => ({ ...i, formTypeId: 'CTQ' }));
      expect(findLockViolation(withResults(), input)).toEqual({ status: 'LOCKED' });
    });

    it('no cambia la naturaleza ni la obligatoriedad de una Pregunta', () => {
      const kind = inputOf(withResults(), (i) => ({
        ...i,
        questions: i.questions.map((q) => (q.id === 'q1' ? { ...q, kind: 'TEXT' as const } : q)),
      }));
      const required = inputOf(withResults(), (i) => ({
        ...i,
        questions: i.questions.map((q) => (q.id === 'q1' ? { ...q, required: false } : q)),
      }));
      expect(findLockViolation(withResults(), kind)).toEqual({ status: 'LOCKED' });
      expect(findLockViolation(withResults(), required)).toEqual({ status: 'LOCKED' });
    });

    it('no agrega Preguntas ni opciones', () => {
      const addedQuestion = inputOf(withResults(), (i) => ({
        ...i,
        questions: [...i.questions, { ...i.questions[0]!, id: null }],
      }));
      const addedOption = inputOf(withResults(), (i) => ({
        ...i,
        questions: i.questions.map((q) =>
          q.id === 'c' ? { ...q, options: [...q.options, { id: null, label: 'Tal vez' }] } : q,
        ),
      }));
      expect(findLockViolation(withResults(), addedQuestion)).toEqual({ status: 'LOCKED' });
      expect(findLockViolation(withResults(), addedOption)).toEqual({ status: 'LOCKED' });
    });

    it('no cambia la Unidad de una Pregunta con Respuestas (CA-020)', () => {
      const input = inputOf(withResults(), (i) => ({
        ...i,
        questions: i.questions.map((q) => (q.id === 'q1' ? { ...q, unit: 'kPa' } : q)),
      }));
      expect(findLockViolation(withResults(), input)).toEqual({ status: 'LOCKED' });
    });

    it('sí admite cambiar el Nombre, el orden, los rangos y las Sedes (CA-005, CA-045)', () => {
      const input = inputOf(withResults(), (i) => ({
        ...i,
        name: 'Nuevo nombre',
        siteIds: ['s1', 's2'],
        questions: [...i.questions].reverse().map((q) =>
          q.id === 'q1'
            ? {
                ...q,
                text: 'Texto corregido',
                value: { min: 0, max: 200 },
                spec: { min: 80, max: 99 },
              }
            : q,
        ),
      }));
      expect(findLockViolation(withResults(), input)).toBeNull();
    });
  });

  describe('eliminación física con Respuestas', () => {
    it('una Pregunta con Respuestas no se elimina (MSG-064)', () => {
      const input = inputOf(withResults(), (i) => ({
        ...i,
        questions: i.questions.filter((q) => q.id !== 'q1'),
      }));
      expect(findLockViolation(withResults(), input)).toEqual({
        status: 'RESPONSES',
        element: 'QUESTION',
      });
    });

    it('una opción con Respuestas no se elimina (MSG-065)', () => {
      const input = inputOf(withResults(), (i) => ({
        ...i,
        questions: i.questions.map((q) =>
          q.id === 'c' ? { ...q, options: q.options.slice(1) } : q,
        ),
      }));
      expect(findLockViolation(withResults(), input)).toEqual({
        status: 'RESPONSES',
        element: 'OPTION',
      });
    });

    it('una Pregunta sin Respuestas de un Formulario con Resultados tampoco se elimina (MSG-010)', () => {
      const detail = aDetail({
        id: 'f1',
        hasResults: true,
        questions: [aQuestion({ hasResponses: true }), aQuestion({ id: 'q2', order: 2 })],
      });
      const input = inputOf(detail, (i) => ({ ...i, questions: i.questions.slice(0, 1) }));
      expect(findLockViolation(detail, input)).toEqual({ status: 'LOCKED' });
    });
  });

  describe('sin Resultados', () => {
    it('admite cambiar Tipo, agregar Preguntas y cambiar la Unidad', () => {
      const detail = aDetail({ id: 'f1', questions: [aQuestion()] });
      const input = inputOf(detail, (i) => ({
        ...i,
        formTypeId: 'CTQ',
        questions: [
          ...i.questions.map((q) => ({ ...q, unit: '%' })),
          { ...i.questions[0]!, id: null },
        ],
      }));
      expect(findLockViolation(detail, input)).toBeNull();
    });
  });
});
