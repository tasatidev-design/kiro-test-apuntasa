import { Provider } from '@angular/core';
import { AccessScopeFacade } from '../application/facades/access-scope.facade';
import {
  LoadAssignmentsUseCase,
  LoadScopeCatalogUseCase,
  SaveScopeUseCase,
  SearchUsersUseCase,
} from '../application/use-cases/access-scope-use-cases';
import { AccessScopeRepositoryPort } from '../domain/ports/access-scope.repository.port';
import { AccessScopeRepositoryMock } from './adapters/access-scope.repository.mock';

/** Composition root de la feature. Cambiar el adaptador mock por el HTTP al existir el backend. */
export const ACCESS_SCOPE_PROVIDERS: Provider[] = [
  { provide: AccessScopeRepositoryPort, useClass: AccessScopeRepositoryMock },
  SearchUsersUseCase,
  LoadScopeCatalogUseCase,
  LoadAssignmentsUseCase,
  SaveScopeUseCase,
  AccessScopeFacade,
];
