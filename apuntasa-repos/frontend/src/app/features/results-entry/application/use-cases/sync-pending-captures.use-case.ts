import { Injectable, inject } from '@angular/core';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';

@Injectable()
export class SyncPendingCapturesUseCase {
  private readonly repository = inject(ResultsEntryRepositoryPort);

  execute() {
    return this.repository.syncPending();
  }
}
