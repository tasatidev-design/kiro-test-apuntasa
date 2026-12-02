import type {
  ChartQuery,
  NumericVariable,
  OperationalCatalog,
} from '../models/control-chart.model';

/** Puerto de lectura de Gráficos de Control. Solo consulta: nunca modifica Resultados (RN-029). */
export abstract class ControlChartRepositoryPort {
  /** Contexto operativo autorizado para el usuario (BC01 + BC02 + alcance BC04). */
  abstract getCatalog(): Promise<OperationalCatalog>;

  /** Preguntas numéricas del contexto con sus observaciones del período. */
  abstract getVariables(query: ChartQuery): Promise<NumericVariable[]>;

  /** Registros de origen de una Pregunta (Ver detalle). */
  abstract getVariableDetail(query: ChartQuery, variableId: string): Promise<NumericVariable>;
}
