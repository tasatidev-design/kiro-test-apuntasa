import { Injectable, inject } from '@angular/core';
import type {
  CatalogFilters,
  CatalogOptions,
  CatalogPage,
  PageRequest,
} from '../../domain/models/services.model';
import { ServicesRepositoryPort } from '../../domain/ports/services.repository.port';
import { SERVICES_MESSAGES as MSG } from '../../domain/services.messages';
import { messageForError } from './load-structure.use-case';

export type LoadCatalogOptionsResult =
  | { readonly status: 'OK'; readonly options: CatalogOptions }
  | { readonly status: 'ERROR'; readonly message: string };

@Injectable()
export class LoadCatalogOptionsUseCase {
  private readonly repository = inject(ServicesRepositoryPort);

  async execute(): Promise<LoadCatalogOptionsResult> {
    try {
      return { status: 'OK', options: await this.repository.getCatalogOptions() };
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.catalogFailed) };
    }
  }
}

export type SearchCatalogResult =
  | { readonly status: 'OK'; readonly page: CatalogPage }
  | { readonly status: 'ERROR'; readonly message: string };

/** Consulta el catálogo con la configuración confirmada. Una falla no es «sin coincidencias». */
@Injectable()
export class SearchCatalogUseCase {
  private readonly repository = inject(ServicesRepositoryPort);

  async execute(filters: CatalogFilters, request: PageRequest): Promise<SearchCatalogResult> {
    try {
      return { status: 'OK', page: await this.repository.searchCatalog(filters, request) };
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.catalogFailed) };
    }
  }
}
