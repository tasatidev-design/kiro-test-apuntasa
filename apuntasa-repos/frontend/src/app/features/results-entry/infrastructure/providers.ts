import { Provider } from '@angular/core';
import { DaySummaryFacade } from '../application/facades/day-summary.facade';
import { OfflineSyncFacade } from '../application/facades/offline-sync.facade';
import { ResultsEntryFacade } from '../application/facades/results-entry.facade';
import { ListPendingCapturesUseCase } from '../application/use-cases/list-pending-captures.use-case';
import { LoadAccessScopeUseCase } from '../application/use-cases/load-access-scope.use-case';
import { LoadDayInspectionsUseCase } from '../application/use-cases/load-day-inspections.use-case';
import { LoadProcessSetupUseCase } from '../application/use-cases/load-process-setup.use-case';
import { LoadProcessesUseCase } from '../application/use-cases/load-processes.use-case';
import { ResolveFormUseCase } from '../application/use-cases/resolve-form.use-case';
import { SaveInspectionUseCase } from '../application/use-cases/save-inspection.use-case';
import { SyncPendingCapturesUseCase } from '../application/use-cases/sync-pending-captures.use-case';
import { ResultsEntryRepositoryPort } from '../domain/ports/results-entry.repository.port';
import { ResultsEntryRepositoryMock } from './adapters/results-entry.repository.mock';

/** Composition root de la feature. Cambiar el adaptador mock por el HTTP al existir el backend. */
export const RESULTS_ENTRY_PROVIDERS: Provider[] = [
  { provide: ResultsEntryRepositoryPort, useClass: ResultsEntryRepositoryMock },
  LoadAccessScopeUseCase,
  LoadProcessesUseCase,
  LoadProcessSetupUseCase,
  ResolveFormUseCase,
  LoadDayInspectionsUseCase,
  SaveInspectionUseCase,
  ListPendingCapturesUseCase,
  SyncPendingCapturesUseCase,
  OfflineSyncFacade,
  ResultsEntryFacade,
  DaySummaryFacade,
];
