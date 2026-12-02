import { isWithinPeriod, validatePeriod } from './period.rules';

describe('period.rules', () => {
  it('rechaza el período invertido (CA-CD-07-014)', () => {
    expect(validatePeriod('2026-04-12', '2026-04-11')).toBe('inverted');
  });

  it('acepta fechas iguales y rangos normales', () => {
    expect(validatePeriod('2026-04-11', '2026-04-11')).toBe('valid');
    expect(validatePeriod('2026-04-11', '2026-04-12')).toBe('valid');
  });

  it('marca como incompleto si falta una fecha', () => {
    expect(validatePeriod('', '2026-04-12')).toBe('incomplete');
    expect(validatePeriod('2026-04-11', '')).toBe('incomplete');
  });

  it('incluye ambos extremos del período', () => {
    expect(isWithinPeriod('2026-04-11', '2026-04-11', '2026-04-12')).toBe(true);
    expect(isWithinPeriod('2026-04-12', '2026-04-11', '2026-04-12')).toBe(true);
    expect(isWithinPeriod('2026-04-13', '2026-04-11', '2026-04-12')).toBe(false);
  });
});
