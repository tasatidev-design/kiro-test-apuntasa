import { Injectable, inject } from '@angular/core';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';

@Injectable()
export class LoadProcessesUseCase {
  private readonly repository = inject(ResultsEntryRepositoryPort);

  execute(businessId: string, siteId: string) {
    return this.repository.getProcesses(businessId, siteId);
  }
}
