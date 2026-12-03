export interface HourSlot {
  /** Hora real `HH:mm`. */
  readonly time: string;
  /** Hora intermedia incorporada por el Usuario (con minutos). */
  readonly intermediate: boolean;
}

export const HOUR_COUNT_OPTIONS = [4, 6, 8, 12, 24] as const;
export const DEFAULT_HOUR_COUNT = 12;

const pad = (n: number): string => String(n).padStart(2, '0');

/** Las 24 horas redondas del día. */
export const ROUND_HOURS: readonly string[] = Array.from({ length: 24 }, (_, h) => `${pad(h)}:00`);

export function isValidTime(time: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

/**
 * Grilla del día: 24 horas redondas más las intermedias, en orden cronológico (5.0.2).
 * Una Hora intermedia aparece al incorporarla o al existir una Inspección guardada con esa Hora.
 */
export function buildHourSlots(extraTimes: Iterable<string> = []): HourSlot[] {
  const times = new Set<string>(ROUND_HOURS);
  for (const time of extraTimes) if (isValidTime(time)) times.add(time);
  return [...times].sort().map((time) => ({ time, intermediate: !time.endsWith(':00') }));
}

/**
 * Hora a la que se ancla la grilla al abrir: el día actual muestra el bloque que contiene la hora
 * actual; un día anterior inicia en 00:00 (5.0.2).
 */
export function initialAnchor(
  slots: readonly HourSlot[],
  isToday: boolean,
  nowTime: string,
): string {
  if (!isToday) return slots[0]?.time ?? '00:00';
  const past = slots.filter((s) => s.time <= nowTime);
  return past.at(-1)?.time ?? slots[0]?.time ?? '00:00';
}

/** Primer índice del bloque de `size` horas que contiene a `anchor`, acotado al final de la lista. */
export function blockOffset(slots: readonly HourSlot[], anchor: string, size: number): number {
  const index = Math.max(
    0,
    slots.findIndex((s) => s.time === anchor),
  );
  const max = Math.max(0, slots.length - size);
  return Math.min(Math.floor(index / Math.max(1, size)) * size, max);
}

/** Desplazamiento por flechas, deshabilitadas en los extremos. */
export function clampOffset(slots: readonly HourSlot[], offset: number, size: number): number {
  return Math.min(Math.max(0, offset), Math.max(0, slots.length - size));
}
