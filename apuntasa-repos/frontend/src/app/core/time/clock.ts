import { Injectable } from '@angular/core';

export const OPERATIONAL_TIME_ZONE = 'America/Lima';

/**
 * Reloj operativo. Hoy y el cierre del día se determinan en America/Lima (RN-041, 5.0.2).
 * En producción la referencia es la fecha del servidor; mientras no exista backend se usa
 * el reloj del navegador convertido a esa zona.
 */
@Injectable({ providedIn: 'root' })
export class Clock {
  protected now(): Date {
    return new Date();
  }

  /** Fecha operativa de hoy (`yyyy-mm-dd`). */
  today(): string {
    const parts = this.parts();
    return `${parts.year}-${parts.month}-${parts.day}`;
  }

  /** Hora actual (`HH:mm`) en America/Lima. */
  currentTime(): string {
    const parts = this.parts();
    return `${parts.hour}:${parts.minute}`;
  }

  private parts(): Record<'year' | 'month' | 'day' | 'hour' | 'minute', string> {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: OPERATIONAL_TIME_ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    const out: Record<string, string> = {};
    for (const part of formatter.formatToParts(this.now())) out[part.type] = part.value;
    return out as Record<'year' | 'month' | 'day' | 'hour' | 'minute', string>;
  }
}
