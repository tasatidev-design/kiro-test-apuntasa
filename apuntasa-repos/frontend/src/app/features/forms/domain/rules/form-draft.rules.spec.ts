import { aDetail, aDraft, aQuestion } from '../../testing/fixtures';
import {
  addOption,
  addQuestion,
  changeKind,
  draftFromDetail,
  duplicateQuestion,
  emptyDraft,
  enableSiteSpec,
  moveOption,
  moveQuestion,
  overrideOf,
  patchQuestion,
  patchSiteSpec,
  removeOption,
  removeQuestion,
  removeSiteSpec,
  setHidden,
  snapshot,
  toDefinitionInput,
  toggleSite,
} from './form-draft.rules';

/** Borrador base único: sus claves de Pregunta son estables entre llamadas. */
const BASE = aDraft();
const draft = (overrides: Partial<typeof BASE> = {}): typeof BASE => ({ ...BASE, ...overrides });

const keys = (d: ReturnType<typeof aDraft>) => d.questions.map((q) => q.text);

describe('form-draft.rules', () => {
  describe('conversión', () => {
    it('un Formulario nuevo parte con una Pregunta numérica vacía y activo', () => {
      const d = emptyDraft('op');
      expect(d).toMatchObject({ id: null, status: 'ACTIVE', hasResults: false, name: '' });
      expect(d.questions).toHaveLength(1);
      expect(d.questions[0]).toMatchObject({ kind: 'NUMERIC', required: true, id: null });
    });

    it('ordena las Preguntas y opciones por su orden guardado', () => {
      const detail = aDetail({
        questions: [
          aQuestion({ id: 'b', order: 2, text: 'Segunda' }),
          aQuestion({
            id: 'a',
            order: 1,
            text: 'Primera',
            kind: 'CHOICE',
            options: [
              { id: 'o2', label: 'B', order: 2, hasResponses: false },
              { id: 'o1', label: 'A', order: 1, hasResponses: true },
            ],
          }),
        ],
      });
      const d = draftFromDetail(detail, 'op');
      expect(keys(d)).toEqual(['Primera', 'Segunda']);
      expect(d.questions[0]?.options.map((o) => o.label)).toEqual(['A', 'B']);
      expect(d.questions[0]?.options[0]?.hasResponses).toBe(true);
    });

    it('guardar y volver a cargar no cambia la definición', () => {
      const detail = aDetail({ id: 'x' });
      const input = toDefinitionInput(draftFromDetail(detail, 'op'));
      expect(input).toMatchObject({
        id: 'x',
        name: detail.name,
        equipmentId: 'e1',
        siteIds: ['s1'],
      });
      expect(input.questions[0]).toMatchObject({
        id: 'q1',
        unit: '°C',
        value: { min: 0, max: 150 },
        spec: { min: 90, max: 95 },
      });
    });

    it('descarta lo que no aplica al tipo: Texto y Título no llevan Unidad ni rangos', () => {
      const d = draft({
        questions: [
          { ...draft().questions[0]!, kind: 'TEXT' },
          { ...draft().questions[0]!, kind: 'TITLE', required: true },
        ],
      });
      const [text, title] = toDefinitionInput(d).questions;
      expect(text).toMatchObject({ unit: null, value: null, spec: null, options: [] });
      expect(title).toMatchObject({ unit: null, required: false });
    });

    it('un par de Especificación vacío se envía como ausente, no como límites inventados', () => {
      const d = draft();
      const noSpec = patchQuestion(d, d.questions[0]!.key, { spec: { min: null, max: null } });
      expect(toDefinitionInput(noSpec).questions[0]?.spec).toBeNull();
    });

    it('recorta espacios del nombre y los enunciados', () => {
      const d = patchQuestion(draft({ name: '  Control  ' }), draft().questions[0]!.key, {});
      expect(toDefinitionInput({ ...d, name: '  Control  ' }).name).toBe('Control');
    });
  });

  describe('Preguntas', () => {
    it('agrega, mueve y elimina', () => {
      let d = draft();
      d = addQuestion(d);
      expect(d.questions).toHaveLength(2);
      const [first, second] = d.questions;
      d = moveQuestion(d, second!.key, -1);
      expect(d.questions.map((q) => q.key)).toEqual([second!.key, first!.key]);
      d = removeQuestion(d, second!.key);
      expect(d.questions.map((q) => q.key)).toEqual([first!.key]);
    });

    it('mover más allá de los extremos no hace nada', () => {
      const d = draft();
      expect(moveQuestion(d, d.questions[0]!.key, -1)).toBe(d);
      expect(moveQuestion(d, d.questions[0]!.key, 1)).toBe(d);
    });

    it('duplicar crea ID nuevo, queda debajo y no hereda Respuestas (CA-010)', () => {
      const detail = aDetail({
        hasResults: true,
        questions: [
          aQuestion({
            id: 'q1',
            kind: 'CHOICE',
            hasResponses: true,
            options: [{ id: 'o1', label: 'Sí', order: 1, hasResponses: true }],
          }),
          aQuestion({ id: 'q2', order: 2, text: 'Otra' }),
        ],
      });
      const d = draftFromDetail(detail, 'op');
      const copied = duplicateQuestion(d, d.questions[0]!.key);
      expect(copied.questions).toHaveLength(3);
      const copy = copied.questions[1]!;
      expect(copy).toMatchObject({ id: null, hasResponses: false, text: d.questions[0]!.text });
      expect(copy.key).not.toBe(d.questions[0]!.key);
      expect(copy.options[0]).toMatchObject({ id: null, label: 'Sí', hasResponses: false });
      expect(copied.questions[2]?.text).toBe('Otra');
    });

    it('cambiar a Opción múltiple descarta Unidad y rangos; volver a numérica descarta las opciones', () => {
      let d = draft();
      const key = d.questions[0]!.key;
      d = changeKind(d, key, 'CHOICE');
      expect(d.questions[0]).toMatchObject({ unit: '', value: { min: null, max: null } });
      d = addOption(d, key);
      d = changeKind(d, key, 'TEXT');
      expect(d.questions[0]?.options).toEqual([]);
    });

    it('un Título no es obligatorio; al volver a otro tipo vuelve a serlo', () => {
      let d = draft();
      const key = d.questions[0]!.key;
      d = changeKind(d, key, 'TITLE');
      expect(d.questions[0]?.required).toBe(false);
      d = changeKind(d, key, 'TEXT');
      expect(d.questions[0]?.required).toBe(true);
    });

    it('al dejar de ser numérica se retiran las Especificaciones particulares y se conserva el ocultamiento', () => {
      let d = draft();
      const key = d.questions[0]!.key;
      d = enableSiteSpec(d, key, 's1');
      d = setHidden(d, key, 's2', true);
      d = changeKind(d, key, 'TEXT');
      expect(d.questions[0]?.overrides).toEqual([
        { siteId: 's1', hidden: false, spec: null },
        { siteId: 's2', hidden: true, spec: null },
      ]);
    });
  });

  describe('opciones', () => {
    it('agrega, ordena y elimina', () => {
      let d = changeKind(draft(), draft().questions[0]!.key, 'CHOICE');
      const key = d.questions[0]!.key;
      d = addOption(addOption(d, key), key);
      const [a, b] = d.questions[0]!.options;
      d = moveOption(d, key, b!.key, -1);
      expect(d.questions[0]?.options.map((o) => o.key)).toEqual([b!.key, a!.key]);
      d = removeOption(d, key, a!.key);
      expect(d.questions[0]?.options).toHaveLength(1);
    });
  });

  describe('Sedes', () => {
    it('agrega y retira Sedes de aplicación', () => {
      let d = draft();
      d = toggleSite(d, 's2');
      expect(d.siteIds).toEqual(['s1', 's2']);
      d = toggleSite(d, 's1');
      expect(d.siteIds).toEqual(['s2']);
    });

    it('ocultar y mostrar; sin particularidad no queda rastro', () => {
      let d = draft();
      const key = d.questions[0]!.key;
      d = setHidden(d, key, 's1', true);
      expect(overrideOf(d.questions[0]!, 's1')).toMatchObject({ hidden: true });
      d = setHidden(d, key, 's1', false);
      expect(d.questions[0]?.overrides).toEqual([]);
    });

    it('la Especificación particular parte de la general y se puede ajustar', () => {
      let d = draft();
      const key = d.questions[0]!.key;
      d = enableSiteSpec(d, key, 's1');
      expect(overrideOf(d.questions[0]!, 's1')?.spec).toEqual({ min: 90, max: 95 });
      d = patchSiteSpec(d, key, 's1', { min: 91, max: 94 });
      expect(overrideOf(d.questions[0]!, 's1')?.spec).toEqual({ min: 91, max: 94 });
    });

    it('quitar la particularidad vuelve a la general y conserva el ocultamiento de otras Sedes', () => {
      let d = draft();
      const key = d.questions[0]!.key;
      d = enableSiteSpec(d, key, 's1');
      d = setHidden(d, key, 's2', true);
      d = removeSiteSpec(d, key, 's1');
      expect(overrideOf(d.questions[0]!, 's1')).toBeNull();
      expect(overrideOf(d.questions[0]!, 's2')?.hidden).toBe(true);
    });

    it('quitar una Sede de aplicación conserva su configuración para reincorporarla (CA-047)', () => {
      let d = draft();
      const key = d.questions[0]!.key;
      d = setHidden(d, key, 's1', true);
      d = toggleSite(d, 's1');
      expect(overrideOf(d.questions[0]!, 's1')?.hidden).toBe(true);
    });
  });

  it('la instantánea cambia cuando cambia la definición', () => {
    const d = draft();
    expect(snapshot(d)).toBe(snapshot({ ...d }));
    expect(snapshot(d)).not.toBe(snapshot({ ...d, name: 'Otro' }));
  });
});
