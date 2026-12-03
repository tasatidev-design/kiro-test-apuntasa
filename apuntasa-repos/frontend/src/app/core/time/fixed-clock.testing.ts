import { Clock } from './clock';

/** Reloj fijo para pruebas. `instant` en ISO UTC; por defecto 2026-09-08 12:30 en America/Lima. */
export class FixedClock extends Clock {
  constructor(private instant = '2026-09-08T17:30:00Z') {
    super();
  }

  set(instant: string): void {
    this.instant = instant;
  }

  protected override now(): Date {
    return new Date(this.instant);
  }
}
