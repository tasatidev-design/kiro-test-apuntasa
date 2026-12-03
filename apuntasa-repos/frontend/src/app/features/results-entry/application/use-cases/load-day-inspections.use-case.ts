import { Injectable, inject } from '@angular/core';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';

@Injectable()
export class LoadDayInspectionsUseCase {
  private readonly repository = inject(ResultsEntryRepositoryPort);

  execute(formSedeId: string, date: string) {
    return this.repository.getDayInspections(formSedeId, date);
  }
}
