import { formatDecimal, formatIsoDate, formatRecorded } from './format';

describe('format', () => {
  it('formatDecimal usa un decimal por defecto', () => {
    expect(formatDecimal(3.7777)).toBe('3.8');
    expect(formatDecimal(92)).toBe('92.0');
  });

  it('formatRecorded conserva el valor guardado con mínimo un decimal', () => {
    expect(formatRecorded(28)).toBe('28.0');
    expect(formatRecorded(3.725)).toBe('3.725');
  });

  it('formatIsoDate convierte a dd/mm/yyyy y respeta texto no ISO', () => {
    expect(formatIsoDate('2026-04-11')).toBe('11/04/2026');
    expect(formatIsoDate('hoy')).toBe('hoy');
  });
});
