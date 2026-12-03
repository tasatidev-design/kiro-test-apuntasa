import { REPORTS_MESSAGES as MSG } from '../reports.messages';
import { addDays, addMonths, validateReportPeriod } from './report-period.rules';

describe('validateReportPeriod', () => {
  it('acepta un período normal e igual', () => {
    expect(validateReportPeriod('2026-09-01', '2026-09-08')).toEqual({});
    expect(validateReportPeriod('2026-09-08', '2026-09-08')).toEqual({});
  });

  it('exige ambas fechas', () => {
    const r = validateReportPeriod('', '');
    expect(r.dateFrom?.message).toBe(MSG.missingFrom);
    expect(r.dateTo?.message).toBe(MSG.missingTo);
  });

  it('Fecha Desde posterior a Fecha Hasta: MSG-033 bajo Fecha Hasta (CA-CD-06-006)', () => {
    const r = validateReportPeriod('2026-09-10', '2026-09-08');
    expect(r.dateTo).toEqual({ issue: 'inverted', message: MSG.invertedPeriod });
    expect(r.dateFrom).toBeUndefined();
  });

  it('permite exactamente 12 meses y rechaza un día más (8.4.2)', () => {
    expect(validateReportPeriod('2025-09-08', '2026-09-08')).toEqual({});
    expect(validateReportPeriod('2025-09-08', '2026-09-09').dateTo?.issue).toBe('too-long');
  });

  it('el límite de 12 meses respeta años bisiestos y fines de mes', () => {
    expect(validateReportPeriod('2024-02-29', '2025-02-28')).toEqual({});
    expect(validateReportPeriod('2024-02-29', '2025-03-01').dateTo?.issue).toBe('too-long');
  });
});

describe('fechas auxiliares', () => {
  it('addMonths no desborda el día', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2024-01-31', 1)).toBe('2024-02-29');
    expect(addMonths('2026-09-08', 12)).toBe('2027-09-08');
  });

  it('addDays cruza meses y años', () => {
    expect(addDays('2026-09-08', -7)).toBe('2026-09-01');
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31');
  });
});
