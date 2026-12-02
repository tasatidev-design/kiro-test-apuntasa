import type { Observation } from '../models/control-chart.model';

/** Máximo de puntos visibles por gráfico (CA-CD-07-011). */
export const MAX_VISIBLE_POINTS = 1000;

export interface Segments {
  readonly upperA: number;
  readonly upperB: number;
  readonly upperC: number;
  readonly lowerA: number;
  readonly lowerB: number;
  readonly lowerC: number;
}

/**
 * Resultado estadístico de una serie. Una Pregunta numérica = una serie = un conjunto
 * independiente (RN-GRF-001); nunca se mezclan Sedes, Equipos ni Preguntas.
 */
export type SeriesSummary =
  | { readonly status: 'empty' }
  | { readonly status: 'single'; readonly value: number; readonly mean: number }
  | {
      readonly status: 'calculated';
      readonly mean: number;
      readonly stdDev: number;
      /** `null` cuando el promedio es cero: no se presenta una cifra ficticia (CA-CD-07-008). */
      readonly cv: number | null;
      readonly segments: Segments;
    };

export function mean(values: readonly number[]): number {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

/** Desviación estándar muestral (n-1), equivalente a STDEVA sobre valores numéricos (RN-GRF-002). */
export function sampleStdDev(values: readonly number[]): number {
  const m = mean(values);
  const squares = values.reduce((sum, v) => sum + (v - m) * (v - m), 0);
  return Math.sqrt(squares / (values.length - 1));
}

/** Calcula los indicadores sin redondeos intermedios (RN-DEC-003). */
export function summarizeSeries(values: readonly number[]): SeriesSummary {
  if (values.length === 0) return { status: 'empty' };
  const avg = mean(values);
  const first = values[0] as number;
  if (values.length === 1) return { status: 'single', value: first, mean: avg };

  const stdDev = sampleStdDev(values);
  return {
    status: 'calculated',
    mean: avg,
    stdDev,
    cv: avg === 0 ? null : (stdDev / avg) * 100,
    segments: {
      upperA: avg + stdDev,
      upperB: avg + 2 * stdDev,
      upperC: avg + 3 * stdDev,
      lowerA: avg - stdDev,
      lowerB: avg - 2 * stdDev,
      lowerC: avg - 3 * stdDev,
    },
  };
}

export interface VisiblePoints {
  readonly points: readonly Observation[];
  readonly omitted: number;
}

/**
 * Limita la serie a `max` puntos con muestreo uniforme conservando el primero y el último.
 * Solo afecta lo dibujado: los indicadores se calculan con la serie completa.
 */
export function limitVisiblePoints(
  observations: readonly Observation[],
  max: number = MAX_VISIBLE_POINTS,
): VisiblePoints {
  if (observations.length <= max) return { points: observations, omitted: 0 };
  const points: Observation[] = [];
  const step = (observations.length - 1) / (max - 1);
  for (let i = 0; i < max; i++) {
    const item = observations[Math.round(i * step)];
    if (item) points.push(item);
  }
  return { points, omitted: observations.length - points.length };
}
