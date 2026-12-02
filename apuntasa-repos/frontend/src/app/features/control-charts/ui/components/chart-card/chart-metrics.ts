import { formatDecimal } from '../../../../../shared/util/format';
import type { ChartModel } from '../../../domain/rules/chart-model.rules';
import type { MetricItem } from '../metric-list/metric-list.component';

const NOT_AVAILABLE = '—';

/** Indicadores de la tarjeta: Promedio, Desv. Estándar, Coef. Variación y Límite C Sup. (1 decimal). */
export function cardMetrics(chart: ChartModel): MetricItem[] {
  const s = chart.summary;
  if (s.status === 'empty') {
    return [
      { label: 'Promedio', value: NOT_AVAILABLE },
      { label: 'Desv. Estándar', value: NOT_AVAILABLE },
      { label: 'Coef. Variación (%)', value: NOT_AVAILABLE },
      { label: 'Límite C Sup.', value: NOT_AVAILABLE },
    ];
  }
  if (s.status === 'single') {
    return [
      { label: 'Promedio', value: formatDecimal(s.mean) },
      { label: 'Desv. Estándar', value: NOT_AVAILABLE },
      { label: 'Coef. Variación (%)', value: NOT_AVAILABLE },
      { label: 'Límite C Sup.', value: NOT_AVAILABLE },
    ];
  }
  return [
    { label: 'Promedio', value: formatDecimal(s.mean) },
    { label: 'Desv. Estándar', value: formatDecimal(s.stdDev) },
    {
      label: 'Coef. Variación (%)',
      value: s.cv === null ? NOT_AVAILABLE : `${formatDecimal(s.cv)}%`,
    },
    { label: 'Límite C Sup.', value: formatDecimal(s.segments.upperC) },
  ];
}

/** Indicadores del detalle: añade los segmentos C inferior y superior. */
export function detailMetrics(chart: ChartModel): MetricItem[] {
  const s = chart.summary;
  const calculated = s.status === 'calculated';
  return [
    ...cardMetrics(chart).slice(0, 3),
    {
      label: 'Segmento C Inferior',
      value: calculated ? formatDecimal(s.segments.lowerC) : NOT_AVAILABLE,
    },
    {
      label: 'Segmento C Superior',
      value: calculated ? formatDecimal(s.segments.upperC) : NOT_AVAILABLE,
    },
  ];
}
