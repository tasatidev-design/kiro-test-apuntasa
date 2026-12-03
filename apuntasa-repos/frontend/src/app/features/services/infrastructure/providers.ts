import { Provider } from '@angular/core';
import { AuditFacade } from '../application/facades/audit.facade';
import { CatalogFacade } from '../application/facades/catalog.facade';
import { StructureFacade } from '../application/facades/structure.facade';
import {
  LoadCatalogOptionsUseCase,
  SearchCatalogUseCase,
} from '../application/use-cases/catalog-use-cases';
import { LoadStructureUseCase } from '../application/use-cases/load-structure.use-case';
import { SaveStructureUseCase } from '../application/use-cases/save-structure.use-case';
import { SearchAuditUseCase } from '../application/use-cases/search-audit.use-case';
import { ServicesRepositoryPort } from '../domain/ports/services.repository.port';
import { ServicesRepositoryMock } from './adapters/services.repository.mock';

/** Composition root de la feature. Cambiar el adaptador mock por el HTTP al existir el backend. */
export const SERVICES_PROVIDERS: Provider[] = [
  { provide: ServicesRepositoryPort, useClass: ServicesRepositoryMock },
  LoadStructureUseCase,
  SaveStructureUseCase,
  LoadCatalogOptionsUseCase,
  SearchCatalogUseCase,
  SearchAuditUseCase,
  StructureFacade,
  CatalogFacade,
  AuditFacade,
];
