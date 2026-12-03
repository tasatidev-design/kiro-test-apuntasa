import { Injectable, inject } from '@angular/core';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';

@Injectable()
export class LoadFormFilterContextsUseCase {
  private readonly repository = inject(FormRepositoryPort);

  execute() {
    return this.repository.getFilterContexts();
  }
}
