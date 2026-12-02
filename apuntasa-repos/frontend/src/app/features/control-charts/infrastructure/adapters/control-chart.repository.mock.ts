import { Injectable } from '@angular/core';
import type {
  ChartQuery,
  NumericVariable,
  OperationalCatalog,
} from '../../domain/models/control-chart.model';
import { ControlChartRepositoryPort } from '../../domain/ports/control-chart.repository.port';
import { isWithinPeriod } from '../../domain/rules/period.rules';
import { MOCK_CATALOG, MOCK_VARIABLES_BY_FORM_TYPE } from '../mock/control-charts.mock-data';

const LATENCY_MS = 200;

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/** Adaptador MOCK: filtra por período y Tipo de Formulario sobre datos ilustrativos. */
@Injectable()
export class ControlChartRepositoryMock extends ControlChartRepositoryPort {
  override async getCatalog(): Promise<OperationalCatalog> {
    await wait(LATENCY_MS);
    return MOCK_CATALOG;
  }

  override async getVariables(query: ChartQuery): Promise<NumericVariable[]> {
    await wait(LATENCY_MS);
    return this.variablesFor(query);
  }

  override async getVariableDetail(
    query: ChartQuery,
    variableId: string,
  ): Promise<NumericVariable> {
    await wait(LATENCY_MS);
    const variable = this.variablesFor(query).find((v) => v.id === variableId);
    if (!variable) throw new Error(`Variable ${variableId} no encontrada`);
    return variable;
  }

  private variablesFor(query: ChartQuery): NumericVariable[] {
    const all = MOCK_VARIABLES_BY_FORM_TYPE[query.formTypeId] ?? [];
    return all.map((variable) => ({
      ...variable,
      observations: variable.observations.filter((o) =>
        isWithinPeriod(o.date, query.dateFrom, query.dateTo),
      ),
    }));
  }
}
