import {
  blockOffset,
  buildHourSlots,
  clampOffset,
  initialAnchor,
  isValidTime,
} from './hours.rules';

describe('hours.rules', () => {
  it('ofrece las 24 horas redondas en orden cronológico', () => {
    const slots = buildHourSlots();
    expect(slots).toHaveLength(24);
    expect(slots[0]?.time).toBe('00:00');
    expect(slots.at(-1)?.time).toBe('23:00');
    expect(slots.every((s) => !s.intermediate)).toBe(true);
  });

  it('inserta las horas intermedias en su posición cronológica y las marca', () => {
    const slots = buildHourSlots(['05:08', '10:30']);
    const times = slots.map((s) => s.time);
    expect(times.indexOf('05:08')).toBe(times.indexOf('05:00') + 1);
    expect(times.indexOf('10:30')).toBe(times.indexOf('10:00') + 1);
    expect(slots.find((s) => s.time === '05:08')?.intermediate).toBe(true);
    expect(slots).toHaveLength(26);
  });

  it('08:00 y 08:03 son horas distintas (CA-CD-03-027) y no se duplican las repetidas', () => {
    const times = buildHourSlots(['08:03', '08:03', '08:00']).map((s) => s.time);
    expect(times.filter((t) => t === '08:00')).toHaveLength(1);
    expect(times).toContain('08:03');
  });

  it('descarta horas con formato inválido', () => {
    expect(buildHourSlots(['25:00', 'abc', '9:30'])).toHaveLength(24);
  });

  it('valida HH:mm', () => {
    expect(isValidTime('00:00')).toBe(true);
    expect(isValidTime('23:59')).toBe(true);
    expect(isValidTime('24:00')).toBe(false);
    expect(isValidTime('10:60')).toBe(false);
    expect(isValidTime('')).toBe(false);
  });

  describe('ancla inicial', () => {
    const slots = buildHourSlots();
    it('día actual: la última hora que no supera la hora actual', () => {
      expect(initialAnchor(slots, true, '14:20')).toBe('14:00');
    });
    it('día anterior: inicia en 00:00', () => {
      expect(initialAnchor(slots, false, '14:20')).toBe('00:00');
    });
  });

  describe('bloque visible', () => {
    const slots = buildHourSlots();
    it('con 12 horas, a las 14:00 muestra el bloque 12:00–23:00', () => {
      expect(blockOffset(slots, '14:00', 12)).toBe(12);
    });
    it('con 12 horas, a las 03:00 muestra el bloque 00:00–11:00', () => {
      expect(blockOffset(slots, '03:00', 12)).toBe(0);
    });
    it('no se pasa del final aunque haya horas intermedias', () => {
      const extended = buildHourSlots(['23:30']);
      expect(blockOffset(extended, '23:30', 12)).toBe(extended.length - 12);
    });
    it('las flechas se acotan a los extremos', () => {
      expect(clampOffset(slots, -3, 12)).toBe(0);
      expect(clampOffset(slots, 99, 12)).toBe(12);
    });
  });
});
