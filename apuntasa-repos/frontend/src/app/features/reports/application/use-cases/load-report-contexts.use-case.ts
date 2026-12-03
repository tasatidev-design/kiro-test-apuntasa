import { Injectable, inject } from '@angular/core';
import { ReportRepositoryPort } from '../../domain/ports/report.repository.port';

@Injectable()
export class LoadReportContextsUseCase {
  private readonly repository = inject(ReportRepositoryPort);

  execute() {
    return this.repository.getContexts();
  }
}
