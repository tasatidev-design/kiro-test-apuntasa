import { Clock } from './clock';

class FixedClock extends Clock {
  constructor(private readonly instant: string) {
    super();
  }
  protected override now(): Date {
    return new Date(this.instant);
  }
}

describe('Clock', () => {
  it('usa la fecha de America/Lima (UTC-5), no la UTC', () => {
    // 03:30 UTC del 9 de septiembre = 22:30 del 8 en Lima
    const clock = new FixedClock('2026-09-09T03:30:00Z');
    expect(clock.today()).toBe('2026-09-08');
    expect(clock.currentTime()).toBe('22:30');
  });

  it('cierra el día a las 00:00 de Lima', () => {
    expect(new FixedClock('2026-09-09T04:59:00Z').today()).toBe('2026-09-08');
    expect(new FixedClock('2026-09-09T05:00:00Z').today()).toBe('2026-09-09');
    expect(new FixedClock('2026-09-09T05:00:00Z').currentTime()).toBe('00:00');
  });
});
