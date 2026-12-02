import { Provider } from '@angular/core';
import { ControlChartsFacade } from '../application/facades/control-charts.facade';
import { GetChartDetailUseCase } from '../application/use-cases/get-chart-detail.use-case';
import { GetChartVariablesUseCase } from '../application/use-cases/get-chart-variables.use-case';
import { GetOperationalCatalogUseCase } from '../application/use-cases/get-operational-catalog.use-case';
import { ControlChartRepositoryPort } from '../domain/ports/control-chart.repository.port';
import { ControlChartRepositoryMock } from './adapters/control-chart.repository.mock';

/** Composition root de la feature. Cambiar el adaptador mock por el HTTP al existir el backend. */
export const CONTROL_CHARTS_PROVIDERS: Provider[] = [
  { provide: ControlChartRepositoryPort, useClass: ControlChartRepositoryMock },
  GetOperationalCatalogUseCase,
  GetChartVariablesUseCase,
  GetChartDetailUseCase,
  ControlChartsFacade,
];
