import { CONTROL_CHARTS_MESSAGES as MSG } from '../control-charts.messages';
import type { NumericVariable, Observation } from '../models/control-chart.model';
import { limitVisiblePoints, summarizeSeries, type SeriesSummary } from './control-stats.rules';

/** Modelo de presentación de una gráfica: indicadores + puntos visibles + avisos funcionales. */
export interface ChartModel {
  readonly id: string;
  readonly name: string;
  readonly unit: string;
  readonly count: number;
  readonly summary: SeriesSummary;
  /** Todos los registros de origen (el detalle los muestra completos). */
  readonly observations: readonly Observation[];
  /** Puntos visibles en la gráfica (máx. 1 000). */
  readonly points: readonly Observation[];
  /** Puntos omitidos por el límite de 1 000 visibles (0 si no hubo muestreo). */
  readonly omitted: number;
  /** Mensaje funcional (MSG-036/037/038) cuando falta algún indicador; `null` si todo es calculable. */
  readonly notice: string | null;
}

export function buildChartModel(variable: NumericVariable): ChartModel {
  const values = variable.observations.map((o) => o.value);
  const summary = summarizeSeries(values);
  const { points, omitted } = limitVisiblePoints(variable.observations);

  let notice: string | null = null;
  if (summary.status === 'empty') notice = MSG.noData;
  else if (summary.status === 'single') notice = MSG.singleObservation;
  else if (summary.cv === null) notice = MSG.zeroMeanCv;

  return {
    id: variable.id,
    name: variable.name,
    unit: variable.unit,
    count: values.length,
    summary,
    observations: variable.observations,
    points,
    omitted,
    notice,
  };
}
