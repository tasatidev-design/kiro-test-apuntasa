import { Injectable, inject } from '@angular/core';
import { ControlChartRepositoryPort } from '../../domain/ports/control-chart.repository.port';

@Injectable()
export class GetOperationalCatalogUseCase {
  private readonly repository = inject(ControlChartRepositoryPort);

  execute() {
    return this.repository.getCatalog();
  }
}
