import { anObservation } from '../../testing/fixtures';
import {
  limitVisiblePoints,
  mean,
  sampleStdDev,
  summarizeSeries,
  type SeriesSummary,
} from './control-stats.rules';

function calculated(values: number[]): Extract<SeriesSummary, { status: 'calculated' }> {
  const s = summarizeSeries(values);
  if (s.status !== 'calculated') throw new Error(`se esperaba calculated, llegó ${s.status}`);
  return s;
}

describe('control-stats.rules', () => {
  // Conjunto clásico: media 5, suma de cuadrados 32 → s muestral = sqrt(32/7)
  const data = [2, 4, 4, 4, 5, 5, 7, 9];

  it('calcula promedio y desviación muestral (n-1), no poblacional (CA-CD-07-001)', () => {
    expect(mean(data)).toBe(5);
    expect(sampleStdDev(data)).toBeCloseTo(Math.sqrt(32 / 7), 10);
    expect(sampleStdDev(data)).not.toBeCloseTo(2, 3);
  });

  it('segmentos superiores A, B y C son μ+s, μ+2s y μ+3s (CA-CD-07-005)', () => {
    const { mean: m, stdDev: s, segments } = calculated(data);
    expect(segments.upperA).toBeCloseTo(m + s, 10);
    expect(segments.upperB).toBeCloseTo(m + 2 * s, 10);
    expect(segments.upperC).toBeCloseTo(m + 3 * s, 10);
  });

  it('segmentos inferiores A, B y C son μ−s, μ−2s y μ−3s (CA-CD-07-006)', () => {
    const { mean: m, stdDev: s, segments } = calculated(data);
    expect(segments.lowerA).toBeCloseTo(m - s, 10);
    expect(segments.lowerB).toBeCloseTo(m - 2 * s, 10);
    expect(segments.lowerC).toBeCloseTo(m - 3 * s, 10);
  });

  it('CV = s/μ×100 sin redondeos intermedios (CA-CD-07-007)', () => {
    const { cv, stdDev, mean: m } = calculated(data);
    expect(cv).toBeCloseTo((stdDev / m) * 100, 10);
  });

  it('con promedio cero no presenta CV ficticio (CA-CD-07-008)', () => {
    const s = calculated([-2, 2]);
    expect(s.mean).toBe(0);
    expect(s.cv).toBeNull();
    expect(s.stdDev).toBeGreaterThan(0);
  });

  it('sin observaciones devuelve estado vacío, sin ceros ni límites (CA-CD-07-002)', () => {
    expect(summarizeSeries([])).toEqual({ status: 'empty' });
  });

  it('con una observación entrega valor y promedio sin desviación ni segmentos (CA-CD-07-003)', () => {
    const s = summarizeSeries([7.5]);
    expect(s).toEqual({ status: 'single', value: 7.5, mean: 7.5 });
    expect('stdDev' in s).toBe(false);
    expect('segments' in s).toBe(false);
  });

  it('conserva el cero como medición válida (CA-CD-07-021)', () => {
    const s = calculated([0, 0, 3]);
    expect(s.mean).toBeCloseTo(1, 10);
  });

  describe('limitVisiblePoints (CA-CD-07-011)', () => {
    const make = (n: number) => Array.from({ length: n }, (_, i) => anObservation({ value: i }));

    it('no muestrea hasta 1 000 puntos', () => {
      const r = limitVisiblePoints(make(1000));
      expect([r.points.length, r.omitted]).toEqual([1000, 0]);
    });

    it('muestrea por encima de 1 000 e indica cuántos se omitieron, conservando extremos', () => {
      const r = limitVisiblePoints(make(2500));
      expect(r.points).toHaveLength(1000);
      expect(r.omitted).toBe(1500);
      expect(r.points[0]?.value).toBe(0);
      expect(r.points.at(-1)?.value).toBe(2499);
    });
  });
});
