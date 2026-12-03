import { FORMS_MESSAGES as MSG, maxLengthMessage } from '../forms.messages';
import { aDraft } from '../../testing/fixtures';
import {
  addOption,
  changeKind,
  enableSiteSpec,
  patchOption,
  patchQuestion,
  patchSiteSpec,
  setHidden,
} from './form-draft.rules';
import { errorKeys, validateDraft } from './form-draft.validation';

/** Borrador base único: sus claves de Pregunta son estables entre llamadas. */
const BASE = aDraft();
const draft = (overrides: Partial<typeof BASE> = {}): typeof BASE => ({ ...BASE, ...overrides });

const q = () => draft().questions[0]!;

describe('validateDraft', () => {
  it('una definición completa es válida', () => {
    expect(validateDraft(draft())).toEqual({});
  });

  describe('datos obligatorios (MSG-011)', () => {
    it('señala Nombre, Equipo, Tipo y Sedes ausentes', () => {
      const errors = validateDraft(
        draft({ name: '  ', equipmentId: '', formTypeId: '', siteIds: [] }),
      );
      expect(errors[errorKeys.name]).toBe(MSG.required);
      expect(errors[errorKeys.equipment]).toBe(MSG.required);
      expect(errors[errorKeys.formType]).toBe(MSG.required);
      expect(errors[errorKeys.sites]).toBe(MSG.required);
    });

    it('señala una Pregunta sin enunciado y una numérica sin Unidad', () => {
      const d = patchQuestion(draft(), q().key, { text: ' ', unit: '' });
      const errors = validateDraft(d);
      expect(errors[errorKeys.questionText(q().key)]).toBe(MSG.required);
      expect(errors[errorKeys.unit(q().key)]).toBe(MSG.required);
    });
  });

  describe('longitudes (MSG-055)', () => {
    it('Nombre de más de 180 caracteres', () => {
      const errors = validateDraft(draft({ name: 'x'.repeat(181) }));
      expect(errors[errorKeys.name]).toBe(maxLengthMessage('Nombre del Formulario', 180));
      expect(validateDraft(draft({ name: 'x'.repeat(180) }))[errorKeys.name]).toBeUndefined();
    });

    it('enunciado de más de 500 y opción de más de 250', () => {
      let d = patchQuestion(draft(), q().key, { text: 'x'.repeat(501) });
      expect(validateDraft(d)[errorKeys.questionText(q().key)]).toBe(
        'El campo Pregunta admite como máximo 500 caracteres.',
      );
      d = changeKind(draft(), q().key, 'CHOICE');
      d = addOption(d, q().key);
      const option = d.questions[0]!.options[0]!;
      d = patchOption(d, q().key, option.key, 'x'.repeat(251));
      expect(validateDraft(d)[errorKeys.option(q().key, option.key)]).toBe(
        'El campo Opción admite como máximo 250 caracteres.',
      );
    });
  });

  describe('rangos (RN-007)', () => {
    const withValue = (min: number | null, max: number | null) =>
      patchQuestion(draft(), q().key, { value: { min, max } });
    const withSpec = (min: number | null, max: number | null) =>
      patchQuestion(draft(), q().key, { spec: { min, max } });

    it('el Valor es obligatorio y completo (MSG-012, CA-015)', () => {
      expect(validateDraft(withValue(null, null))[errorKeys.value(q().key)]).toBe(
        MSG.rangeIncomplete,
      );
      expect(validateDraft(withValue(0, null))[errorKeys.value(q().key)]).toBe(MSG.rangeIncomplete);
      expect(validateDraft(withValue(null, 10))[errorKeys.value(q().key)]).toBe(
        MSG.rangeIncomplete,
      );
    });

    it('mínimo mayor que máximo se bloquea (MSG-013)', () => {
      expect(validateDraft(withValue(10, 1))[errorKeys.value(q().key)]).toBe(MSG.rangeInverted);
    });

    it('un solo límite de Especificación se bloquea (MSG-012, CA-013)', () => {
      expect(validateDraft(withSpec(90, null))[errorKeys.spec(q().key)]).toBe(MSG.rangeIncomplete);
    });

    it('Especificación invertida se bloquea (MSG-013)', () => {
      expect(validateDraft(withSpec(95, 90))[errorKeys.spec(q().key)]).toBe(MSG.rangeInverted);
    });

    it('Especificación fuera del Valor se bloquea (MSG-014, CA-016)', () => {
      expect(validateDraft(withSpec(-1, 95))[errorKeys.spec(q().key)]).toBe(MSG.specOutsideValue);
      expect(validateDraft(withSpec(90, 151))[errorKeys.spec(q().key)]).toBe(MSG.specOutsideValue);
    });

    it('la igualdad con los límites del Valor se admite (CA-017)', () => {
      expect(validateDraft(withSpec(0, 150))).toEqual({});
    });

    it('la Especificación es opcional y no se inventan límites (CA-015-B)', () => {
      expect(validateDraft(withSpec(null, null))).toEqual({});
    });

    it('no compara con Valor mientras el Valor esté incompleto', () => {
      const d = patchQuestion(draft(), q().key, { value: { min: null, max: null } });
      expect(validateDraft(d)[errorKeys.spec(q().key)]).toBeUndefined();
    });

    it('la Especificación particular se valida igual: completa, ordenada y dentro del Valor', () => {
      const base = enableSiteSpec(draft(), q().key, 's1');
      const err = (min: number | null, max: number | null) =>
        validateDraft(patchSiteSpec(base, q().key, 's1', { min, max }))[
          errorKeys.siteSpec(q().key, 's1')
        ];
      expect(err(91, null)).toBe(MSG.rangeIncomplete);
      expect(err(null, null)).toBe(MSG.rangeIncomplete);
      expect(err(94, 91)).toBe(MSG.rangeInverted);
      expect(err(-5, 91)).toBe(MSG.specOutsideValue);
      expect(err(91, 94)).toBeUndefined();
    });
  });

  describe('opción múltiple', () => {
    const choice = () => changeKind(draft(), q().key, 'CHOICE');

    it('exige al menos una opción', () => {
      expect(validateDraft(choice())[errorKeys.options(q().key)]).toBe(MSG.required);
    });

    it('una opción sin texto se señala', () => {
      const d = addOption(choice(), q().key);
      const option = d.questions[0]!.options[0]!;
      expect(validateDraft(d)[errorKeys.option(q().key, option.key)]).toBe(MSG.required);
    });

    it('rechaza un valor duplicado sin distinguir mayúsculas ni tildes (MSG-069)', () => {
      let d = addOption(addOption(choice(), q().key), q().key);
      const [a, b] = d.questions[0]!.options;
      d = patchOption(d, q().key, a!.key, 'Sí');
      d = patchOption(d, q().key, b!.key, ' si ');
      const errors = validateDraft(d);
      expect(errors[errorKeys.option(q().key, b!.key)]).toBe(MSG.duplicateOption);
      expect(errors[errorKeys.option(q().key, a!.key)]).toBeUndefined();
    });
  });

  describe('estructura (RN-045, MSG-080)', () => {
    it('un Formulario activo necesita una Pregunta visible que admita Respuesta en cada Sede', () => {
      let d = draft({ siteIds: ['s1', 's2'] });
      expect(validateDraft(d)[errorKeys.structure]).toBeUndefined();
      d = setHidden(d, q().key, 's2', true);
      expect(validateDraft(d)[errorKeys.structure]).toBe(MSG.invalidStructure);
    });

    it('un Título no cuenta como Pregunta que admite Respuesta', () => {
      const d = changeKind(draft(), q().key, 'TITLE');
      expect(validateDraft(d)[errorKeys.structure]).toBe(MSG.invalidStructure);
    });

    it('un Formulario inactivo no exige estructura', () => {
      const d = changeKind(draft({ status: 'INACTIVE' }), q().key, 'TITLE');
      expect(validateDraft(d)[errorKeys.structure]).toBeUndefined();
    });

    it('sin Sedes se señala solo la falta de Sedes, no la estructura', () => {
      const errors = validateDraft(draft({ siteIds: [] }));
      expect(errors[errorKeys.structure]).toBeUndefined();
    });
  });
});
