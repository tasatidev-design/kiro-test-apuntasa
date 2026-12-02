import { summarizeSeries } from '../../../domain/rules/control-stats.rules';
import { anObservation } from '../../../testing/fixtures';
import { buildPlotGeometry } from './plot-geometry';

const obs = (values: number[]) =>
  values.map((value, i) => anObservation({ value, time: `${String(i).padStart(2, '0')}:00` }));

describe('buildPlotGeometry', () => {
  it('con serie calculable dibuja 7 referencias: C/B/A inferiores, promedio y A/B/C superiores', () => {
    const values = [3, 4, 5, 6, 7];
    const g = buildPlotGeometry(obs(values), summarizeSeries(values), 640, 275, 'u');
    expect(g.limits.map((l) => l.label)).toEqual([
      'C Inf.',
      'B Inf.',
      'A Inf.',
      'Prom.',
      'A Sup.',
      'B Sup.',
      'C Sup.',
    ]);
  });

  it('con un registro solo dibuja el promedio, sin segmentos (CA-CD-07-003)', () => {
    const g = buildPlotGeometry(obs([4]), summarizeSeries([4]), 640, 275, 'u');
    expect(g.limits.map((l) => l.label)).toEqual(['Prom.']);
    expect(g.points).toHaveLength(1);
    expect(g.path).toBe(`M${g.points[0]?.x.toFixed(2)} ${g.points[0]?.y.toFixed(2)}`);
  });

  it('sin registros no dibuja puntos ni límites, solo la cuadrícula (CA-CD-07-002)', () => {
    const g = buildPlotGeometry([], summarizeSeries([]), 640, 275, 'u');
    expect([g.points.length, g.limits.length, g.path]).toEqual([0, 0, '']);
    expect(g.grid).toHaveLength(5);
  });

  it('rotula valores y límites con un decimal (CA-CD-07-010)', () => {
    const values = [3.14159, 3.2, 3.3];
    const g = buildPlotGeometry(obs(values), summarizeSeries(values), 640, 275, 'u');
    expect(g.points[0]?.text).toBe('3.1');
    expect(g.limits.every((l) => /\s-?\d+\.\d$/.test(l.text))).toBe(true);
  });

  it('coloca valores mayores más arriba (y menor) y dentro del área', () => {
    const g = buildPlotGeometry(obs([1, 10]), summarizeSeries([1, 10]), 640, 275, 'u');
    const [low, high] = g.points;
    expect(high!.y).toBeLessThan(low!.y);
    g.points.forEach((p) => {
      expect(p.y).toBeGreaterThanOrEqual(0);
      expect(p.y).toBeLessThanOrEqual(275);
    });
  });

  it('no rotula cada punto con series largas pero conserva el tooltip', () => {
    const values = Array.from({ length: 60 }, (_, i) => i);
    const g = buildPlotGeometry(obs(values), summarizeSeries(values), 640, 275, 'u');
    expect(g.points.every((p) => p.text === '')).toBe(true);
    expect(g.points[0]?.tooltip).toContain('2026-04-11');
  });

  it('reduce las marcas de hora en anchos pequeños', () => {
    const values = Array.from({ length: 14 }, (_, i) => i);
    const wide = buildPlotGeometry(obs(values), summarizeSeries(values), 900, 275, 'u');
    const narrow = buildPlotGeometry(obs(values), summarizeSeries(values), 300, 275, 'u');
    expect(narrow.ticks.length).toBeLessThan(wide.ticks.length);
  });
});
