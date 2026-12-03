import { ACCESS_MESSAGES as MSG } from '../access-scope.messages';
import { anAssignment, CATALOG, TODAY } from '../../testing/fixtures';
import {
  hasOverlap,
  messageFor,
  periodsOverlap,
  statusOf,
  validateCombination,
  validatePeriod,
  validatePeriodChange,
} from './scope.rules';

const combo = { businessId: 'b1', siteId: 's1', formTypeId: 'CTP' };

describe('scope.rules', () => {
  describe('estado de la vigencia (inclusivo por día completo)', () => {
    it('vigente desde el día de Inicio hasta el día de Fin', () => {
      expect(statusOf({ start: TODAY, end: null }, TODAY)).toBe('CURRENT');
      expect(statusOf({ start: '2026-01-01', end: TODAY }, TODAY)).toBe('CURRENT');
    });
    it('futura antes del Inicio y vencida después del Fin', () => {
      expect(statusOf({ start: '2026-09-09', end: null }, TODAY)).toBe('FUTURE');
      expect(statusOf({ start: '2026-01-01', end: '2026-09-07' }, TODAY)).toBe('EXPIRED');
    });
  });

  describe('período', () => {
    it('el Inicio es obligatorio (MSG-073)', () => {
      expect(validatePeriod('', null)).toBe('START_REQUIRED');
      expect(messageFor('START_REQUIRED')).toBe(MSG.startRequired);
    });
    it('el Fin es opcional y no puede ser anterior al Inicio (MSG-045)', () => {
      expect(validatePeriod('2026-05-01', null)).toBeNull();
      expect(validatePeriod('2026-05-01', '2026-05-01')).toBeNull();
      expect(validatePeriod('2026-05-01', '2026-04-30')).toBe('END_BEFORE_START');
      expect(messageFor('END_BEFORE_START')).toBe(MSG.endBeforeStart);
    });
  });

  describe('superposición (RS-010)', () => {
    const p = (start: string, end: string | null) => ({ start, end });
    it('comparten al menos un día, con los extremos incluidos', () => {
      expect(periodsOverlap(p('2026-01-01', '2026-03-31'), p('2026-03-31', '2026-06-30'))).toBe(
        true,
      );
      expect(periodsOverlap(p('2026-01-01', '2026-03-31'), p('2026-04-01', '2026-06-30'))).toBe(
        false,
      );
    });
    it('un período sin Fin se superpone con cualquier posterior a su Inicio', () => {
      expect(periodsOverlap(p('2026-01-01', null), p('2030-01-01', null))).toBe(true);
      expect(periodsOverlap(p('2026-06-01', null), p('2025-01-01', '2026-05-31'))).toBe(false);
    });
    it('solo cuenta para la misma combinación completa', () => {
      const existing = [anAssignment()];
      expect(hasOverlap({ ...combo, start: '2026-06-01', end: null }, existing)).toBe(true);
      expect(hasOverlap({ ...combo, siteId: 's2', start: '2026-06-01', end: null }, existing)).toBe(
        false,
      );
      expect(
        hasOverlap({ ...combo, formTypeId: 'CTQ', start: '2026-06-01', end: null }, existing),
      ).toBe(false);
    });
    it('al corregir una asignación no choca consigo misma', () => {
      expect(hasOverlap({ ...combo, start: '2026-02-01', end: null }, [anAssignment()], 'a1')).toBe(
        false,
      );
    });
  });

  describe('combinación (RN-018)', () => {
    it('exige Negocio, Sede y Tipo (MSG-044)', () => {
      expect(validateCombination({ ...combo, businessId: '' }, CATALOG)).toBe(
        'COMBINATION_INCOMPLETE',
      );
      expect(validateCombination({ ...combo, siteId: '' }, CATALOG)).toBe('COMBINATION_INCOMPLETE');
      expect(validateCombination({ ...combo, formTypeId: '' }, CATALOG)).toBe(
        'COMBINATION_INCOMPLETE',
      );
      expect(messageFor('COMBINATION_INCOMPLETE')).toBe(MSG.combinationIncomplete);
    });
    it('la Sede debe pertenecer al Negocio (MSG-072)', () => {
      expect(validateCombination({ ...combo, siteId: 's3' }, CATALOG)).toBe('COMBINATION_MISMATCH');
      expect(messageFor('COMBINATION_MISMATCH')).toBe(MSG.combinationMismatch);
    });
    it('el Tipo debe ser del catálogo transversal', () => {
      expect(validateCombination({ ...combo, formTypeId: 'OTRO' }, CATALOG)).toBe(
        'COMBINATION_MISMATCH',
      );
    });
    it('una combinación válida pasa', () => {
      expect(validateCombination(combo, CATALOG)).toBeNull();
    });
  });

  describe('cambio de vigencia', () => {
    const change = (overrides = {}) => ({
      start: '2026-01-01',
      end: '2026-12-31',
      reason: 'Cierre por traslado',
      ...overrides,
    });
    it('cerrar una vigencia en uso conserva el Inicio y exige motivo', () => {
      expect(validatePeriodChange(anAssignment(), change(), TODAY)).toBeNull();
      expect(validatePeriodChange(anAssignment(), change({ reason: '  ' }), TODAY)).toBe(
        'REASON_REQUIRED',
      );
    });
    it('el Inicio de una vigencia ya utilizada no se reescribe (MSG-042)', () => {
      expect(validatePeriodChange(anAssignment(), change({ start: '2026-02-01' }), TODAY)).toBe(
        'START_USED',
      );
      expect(messageFor('START_USED')).toBe(MSG.startUsed);
    });
    it('una vigencia futura todavía puede cambiar de Inicio', () => {
      const future = anAssignment({ start: '2027-01-01' });
      expect(
        validatePeriodChange(future, change({ start: '2027-03-01', end: null }), TODAY),
      ).toBeNull();
    });
    it('valida el orden de las fechas', () => {
      expect(validatePeriodChange(anAssignment(), change({ end: '2025-12-31' }), TODAY)).toBe(
        'END_BEFORE_START',
      );
    });
  });

  it('cada motivo de rechazo tiene su literal del catálogo', () => {
    expect(messageFor('OVERLAP')).toBe(MSG.overlap);
    expect(messageFor('USER_REQUIRED')).toBe(MSG.userRequired);
    expect(messageFor('USER_MISSING')).toBe(MSG.userRequired);
    expect(messageFor('ASSIGNMENT_MISSING')).toBe(MSG.assignmentMissing);
  });
});
