import { Injectable, inject } from '@angular/core';
import type { ChartQuery } from '../../domain/models/control-chart.model';
import { ControlChartRepositoryPort } from '../../domain/ports/control-chart.repository.port';

@Injectable()
export class GetChartVariablesUseCase {
  private readonly repository = inject(ControlChartRepositoryPort);

  execute(query: ChartQuery) {
    return this.repository.getVariables(query);
  }
}
