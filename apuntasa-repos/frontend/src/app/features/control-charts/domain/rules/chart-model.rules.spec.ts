import { aVariable } from '../../testing/fixtures';
import { CONTROL_CHARTS_MESSAGES as MSG } from '../control-charts.messages';
import { buildChartModel } from './chart-model.rules';

describe('buildChartModel', () => {
  it('sin observaciones: MSG-036 y ningún punto', () => {
    const m = buildChartModel(aVariable('a', []));
    expect(m.summary.status).toBe('empty');
    expect(m.notice).toBe(MSG.noData);
    expect(m.points).toHaveLength(0);
  });

  it('una observación: MSG-037', () => {
    const m = buildChartModel(aVariable('a', [5]));
    expect(m.summary.status).toBe('single');
    expect(m.notice).toBe(MSG.singleObservation);
  });

  it('promedio cero: MSG-038', () => {
    const m = buildChartModel(aVariable('a', [-1, 1]));
    expect(m.notice).toBe(MSG.zeroMeanCv);
  });

  it('serie normal: sin aviso y con todos los registros de origen', () => {
    const m = buildChartModel(aVariable('a', [1, 2, 3, 4]));
    expect(m.notice).toBeNull();
    expect(m.observations).toHaveLength(4);
    expect(m.count).toBe(4);
  });

  it('no mezcla series: cada variable calcula con sus propios valores', () => {
    const a = buildChartModel(aVariable('a', [10, 10, 10]));
    const b = buildChartModel(aVariable('b', [1, 2, 3]));
    expect(a.summary.status === 'calculated' && a.summary.mean).toBe(10);
    expect(b.summary.status === 'calculated' && b.summary.mean).toBe(2);
  });
});
