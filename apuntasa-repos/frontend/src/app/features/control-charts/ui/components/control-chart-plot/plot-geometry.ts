import type { Observation } from '../../../domain/models/control-chart.model';
import type { SeriesSummary } from '../../../domain/rules/control-stats.rules';

export type LimitKind = 'danger' | 'warn' | 'ok' | 'mean';

export interface LimitLine {
  readonly key: string;
  readonly label: string;
  readonly value: number;
  readonly kind: LimitKind;
  readonly y: number;
  /** Posición vertical de la etiqueta, acotada al área del gráfico. */
  readonly labelY: number;
  readonly text: string;
}

export interface PlotPoint {
  readonly x: number;
  readonly y: number;
  readonly value: number;
  readonly text: string;
  readonly tooltip: string;
}

export interface GridLine {
  readonly y: number;
  readonly text: string;
}

export interface TimeTick {
  readonly x: number;
  readonly text: string;
}

export interface PlotGeometry {
  readonly width: number;
  readonly height: number;
  readonly left: number;
  readonly right: number;
  readonly grid: readonly GridLine[];
  readonly limits: readonly LimitLine[];
  readonly points: readonly PlotPoint[];
  readonly path: string;
  readonly ticks: readonly TimeTick[];
}

const PADDING = { left: 46, right: 18, top: 18, bottom: 44 } as const;
/** Por encima de este número de puntos no se rotula cada valor (evita saturar el gráfico). */
const MAX_LABELLED_POINTS = 24;

const fmt = (value: number): string => value.toFixed(1);

interface Reference {
  readonly key: string;
  readonly label: string;
  readonly value: number;
  readonly kind: LimitKind;
}

function referencesFor(summary: SeriesSummary): Reference[] {
  if (summary.status === 'calculated') {
    const s = summary.segments;
    return [
      { key: 'lowerC', label: 'C Inf.', value: s.lowerC, kind: 'danger' },
      { key: 'lowerB', label: 'B Inf.', value: s.lowerB, kind: 'warn' },
      { key: 'lowerA', label: 'A Inf.', value: s.lowerA, kind: 'ok' },
      { key: 'mean', label: 'Prom.', value: summary.mean, kind: 'mean' },
      { key: 'upperA', label: 'A Sup.', value: s.upperA, kind: 'ok' },
      { key: 'upperB', label: 'B Sup.', value: s.upperB, kind: 'warn' },
      { key: 'upperC', label: 'C Sup.', value: s.upperC, kind: 'danger' },
    ];
  }
  if (summary.status === 'single') {
    return [{ key: 'mean', label: 'Prom.', value: summary.mean, kind: 'mean' }];
  }
  return [];
}

/** Calcula coordenadas SVG a partir de los puntos visibles y el resumen estadístico. */
export function buildPlotGeometry(
  observations: readonly Observation[],
  summary: SeriesSummary,
  width: number,
  height: number,
  unit: string,
): PlotGeometry {
  const iw = Math.max(1, width - PADDING.left - PADDING.right);
  const ih = Math.max(1, height - PADDING.top - PADDING.bottom);
  const values = observations.map((o) => o.value);
  const refs = referencesFor(summary);

  const all = [...values, ...refs.map((r) => r.value)];
  let min = all.length ? Math.min(...all) : 0;
  let max = all.length ? Math.max(...all) : 1;
  const spread = Math.max(max - min, 1);
  min -= spread * 0.12;
  max += spread * 0.12;

  const x = (i: number): number =>
    observations.length <= 1
      ? PADDING.left + iw / 2
      : PADDING.left + (i * iw) / (observations.length - 1);
  const y = (v: number): number => PADDING.top + ((max - v) / (max - min)) * ih;

  const grid: GridLine[] = Array.from({ length: 5 }, (_, i) => ({
    y: PADDING.top + (i * ih) / 4,
    text: fmt(max - ((max - min) * i) / 4),
  }));

  const limits: LimitLine[] = refs.map((r) => ({
    ...r,
    y: y(r.value),
    labelY: Math.max(PADDING.top + 9, Math.min(height - PADDING.bottom - 2, y(r.value) - 2)),
    text: `${r.label} ${fmt(r.value)}`,
  }));

  const labelled = observations.length <= MAX_LABELLED_POINTS;
  const points: PlotPoint[] = observations.map((o, i) => ({
    x: x(i),
    y: y(o.value),
    value: o.value,
    text: labelled ? fmt(o.value) : '',
    tooltip: `${o.date} ${o.time} · ${fmt(o.value)} ${unit}`.trim(),
  }));

  const maxTicks = Math.max(1, Math.floor(iw / 56));
  const tickStep = Math.max(1, Math.ceil(observations.length / maxTicks));
  const ticks: TimeTick[] = observations.flatMap((o, i) =>
    i % tickStep === 0 ? [{ x: x(i), text: o.time }] : [],
  );

  const path = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(' ');

  return {
    width,
    height,
    left: PADDING.left,
    right: width - PADDING.right,
    grid,
    limits,
    points,
    path,
    ticks,
  };
}
