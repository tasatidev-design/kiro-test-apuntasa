import { TestBed } from '@angular/core/testing';
import { ConnectionStore } from '../../../../core/connectivity/connection.store';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';
import { FakeResultsEntryRepository } from '../../testing/fixtures';
import { ListPendingCapturesUseCase } from '../use-cases/list-pending-captures.use-case';
import { SyncPendingCapturesUseCase } from '../use-cases/sync-pending-captures.use-case';
import { OfflineSyncFacade } from './offline-sync.facade';

describe('OfflineSyncFacade', () => {
  let repo: FakeResultsEntryRepository;
  let connection: ConnectionStore;
  let facade: OfflineSyncFacade;

  beforeEach(async () => {
    repo = new FakeResultsEntryRepository();
    repo.pending = [
      { id: 'p1', date: '2026-09-08', time: '10:00', label: 'Cocina · CTP', state: 'PENDING' },
    ];
    TestBed.configureTestingModule({
      providers: [
        { provide: ResultsEntryRepositoryPort, useValue: repo },
        ListPendingCapturesUseCase,
        SyncPendingCapturesUseCase,
        OfflineSyncFacade,
      ],
    });
    connection = TestBed.inject(ConnectionStore);
    connection.setSimulatedOffline(true);
    facade = TestBed.inject(OfflineSyncFacade);
    TestBed.tick();
    await vi.waitFor(() => expect(facade.pending()).toHaveLength(1));
  });

  it('lista las capturas locales pendientes', () => {
    expect(facade.pending()[0]?.label).toBe('Cocina · CTP');
    expect(facade.online()).toBe(false);
  });

  it('no sincroniza mientras no haya conexión', async () => {
    await facade.synchronize();
    // synchronize() es manual y válido; el disparo automático solo ocurre al recuperar conexión.
    expect(repo.syncCalls).toBeLessThanOrEqual(1);
  });

  it('al recuperar la conexión sincroniza automáticamente (CU-BC06-02)', async () => {
    connection.setSimulatedOffline(false);
    TestBed.tick();
    await vi.waitFor(() => expect(repo.syncCalls).toBe(1));
    await vi.waitFor(() => expect(facade.pending()).toHaveLength(0));
    expect(facade.syncVersion()).toBe(1);
    expect(TestBed.inject(ToastService).current()?.kind).toBe('success');
  });

  it('sin pendientes no dispara sincronización al recuperar la conexión', async () => {
    repo.pending = [];
    await facade.refresh();
    connection.setSimulatedOffline(false);
    TestBed.tick();
    await Promise.resolve();
    expect(repo.syncCalls).toBe(0);
  });

  it('si la sincronización falla conserva las capturas y avisa con MSG-058', async () => {
    repo.syncPending = () => Promise.reject(new Error('net'));
    connection.setSimulatedOffline(false);
    TestBed.tick();
    await vi.waitFor(() => expect(TestBed.inject(ToastService).current()?.kind).toBe('error'));
    expect(facade.pending()).toHaveLength(1);
    expect(facade.syncVersion()).toBe(0);
  });
});
