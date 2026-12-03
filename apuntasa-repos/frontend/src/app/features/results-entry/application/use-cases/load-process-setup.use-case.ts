import { Injectable, inject } from '@angular/core';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';

@Injectable()
export class LoadProcessSetupUseCase {
  private readonly repository = inject(ResultsEntryRepositoryPort);

  execute(businessId: string, siteId: string, processId: string) {
    return this.repository.getProcessSetup(businessId, siteId, processId);
  }
}
