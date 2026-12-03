import { Injectable, inject } from '@angular/core';
import type { FormLookup } from '../../domain/models/results-entry.model';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';

/** Resuelve el Formulario ACTIVO aplicable a Equipo + Negocio/Sede + Tipo (RN-038, RN-017). */
@Injectable()
export class ResolveFormUseCase {
  private readonly repository = inject(ResultsEntryRepositoryPort);

  execute(lookup: FormLookup) {
    return this.repository.resolveForm(lookup);
  }
}
