import { Injectable, inject } from '@angular/core';
import type { ChartQuery } from '../../domain/models/control-chart.model';
import { ControlChartRepositoryPort } from '../../domain/ports/control-chart.repository.port';

@Injectable()
export class GetChartDetailUseCase {
  private readonly repository = inject(ControlChartRepositoryPort);

  execute(query: ChartQuery, variableId: string) {
    return this.repository.getVariableDetail(query, variableId);
  }
}
