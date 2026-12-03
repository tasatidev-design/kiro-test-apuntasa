import { TestBed } from '@angular/core/testing';
import { ServicesError } from '../../domain/models/services.model';
import { ServicesRepositoryPort } from '../../domain/ports/services.repository.port';
import { EMPTY_AUDIT_FILTERS } from '../../domain/rules/audit.rules';
import { EMPTY_CATALOG_FILTERS } from '../../domain/rules/catalog.rules';
import { SERVICES_MESSAGES as MSG } from '../../domain/services.messages';
import { FakeServicesRepository } from '../../testing/fixtures';
import { LoadCatalogOptionsUseCase, SearchCatalogUseCase } from './catalog-use-cases';
import { LoadStructureUseCase } from './load-structure.use-case';
import { SaveStructureUseCase } from './save-structure.use-case';
import { SearchAuditUseCase } from './search-audit.use-case';

const changes = (overrides = {}) => ({
  operationId: 'op-1',
  created: [],
  renamed: [{ id: 'pro-1', name: 'Secado nuevo' }],
  statusChanges: [],
  ...overrides,
});

describe('casos de uso de Gestión de Servicios', () => {
  let repo: FakeServicesRepository;

  beforeEach(() => {
    repo = new FakeServicesRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: ServicesRepositoryPort, useValue: repo },
        LoadStructureUseCase,
        SaveStructureUseCase,
        LoadCatalogOptionsUseCase,
        SearchCatalogUseCase,
        SearchAuditUseCase,
      ],
    });
  });

  describe('LoadStructureUseCase', () => {
    it('trae la estructura y el catálogo corporativo', async () => {
      const result = await TestBed.inject(LoadStructureUseCase).execute();
      expect(result.status === 'OK' && result.nodes).toHaveLength(9);
      expect(result.status === 'OK' && result.corporate).toHaveLength(4);
    });

    it('una falla es un error, no una estructura vacía', async () => {
      repo.failStructure = true;
      expect(await TestBed.inject(LoadStructureUseCase).execute()).toEqual({
        status: 'ERROR',
        message: MSG.structureFailed,
      });
    });
  });

  describe('SaveStructureUseCase', () => {
    const run = (overrides: Partial<Parameters<SaveStructureUseCase['execute']>[0]> = {}) =>
      TestBed.inject(SaveStructureUseCase).execute({
        changes: changes(),
        canAdminister: true,
        verifyFirst: false,
        ...overrides,
      });

    it('confirma los cambios y devuelve la estructura resultante', async () => {
      const result = await run();
      expect(result.status).toBe('OK');
      expect(repo.nodes.find((n) => n.id === 'pro-1')?.name).toBe('Secado nuevo');
    });

    it('sin permiso se bloquea con MSG-003 y no llama al servidor (CA-008)', async () => {
      expect(await run({ canAdminister: false })).toEqual({
        status: 'BLOCKED',
        message: MSG.noPermission,
      });
      expect(repo.saves).toHaveLength(0);
    });

    it('sin cambios no guarda nada', async () => {
      expect(await run({ changes: changes({ renamed: [] }) })).toEqual({ status: 'NOTHING' });
      expect(repo.saves).toHaveLength(0);
    });

    it('un rechazo del servidor devuelve las violaciones y no cambia nada', async () => {
      const result = await run({
        changes: changes({ renamed: [], statusChanges: [{ id: 'neg-1', status: 'INACTIVE' }] }),
      });
      expect(result).toEqual({
        status: 'REJECTED',
        violations: [{ nodeId: 'neg-1', code: 'ACTIVE_DESCENDANTS' }],
      });
      expect(repo.nodes.find((n) => n.id === 'neg-1')?.status).toBe('ACTIVE');
    });

    it('sin permiso en el servidor es MSG-003', async () => {
      repo.saveError = new ServicesError('FORBIDDEN');
      expect(await run()).toEqual({ status: 'BLOCKED', message: MSG.noPermission });
    });

    it('una falla sin respuesta es incierta (MSG-006)', async () => {
      repo.saveError = new ServicesError('FAILED');
      expect(await run()).toEqual({ status: 'UNCERTAIN', message: MSG.saveUncertain });
    });

    it('al reintentar verifica antes y no repite si ya se aplicó (FE-04)', async () => {
      repo.saveError = new ServicesError('FAILED');
      await run();
      repo.applied.set('op-1', [...repo.nodes]);
      repo.saveError = null;
      const result = await run({ verifyFirst: true });
      expect(result.status).toBe('OK');
      expect(repo.lookups).toEqual(['op-1']);
      expect(repo.saves).toHaveLength(1);
    });

    it('si la operación no se aplicó, la repite con la misma identidad', async () => {
      repo.saveError = new ServicesError('FAILED');
      await run();
      repo.saveError = null;
      expect((await run({ verifyFirst: true })).status).toBe('OK');
      expect(repo.saves.map((s) => s.operationId)).toEqual(['op-1', 'op-1']);
    });

    it('si no puede verificar, no repite el guardado', async () => {
      repo.lookupError = new Error('sin red');
      expect(await run({ verifyFirst: true })).toEqual({
        status: 'UNCERTAIN',
        message: MSG.saveUncertain,
      });
      expect(repo.saves).toHaveLength(0);
    });
  });

  describe('catálogo', () => {
    it('devuelve una página con el total del criterio', async () => {
      const result = await TestBed.inject(SearchCatalogUseCase).execute(EMPTY_CATALOG_FILTERS, {
        page: 1,
        pageSize: 2,
      });
      expect(result.status === 'OK' && result.page.rows).toHaveLength(2);
      expect(result.status === 'OK' && result.page.total).toBe(3);
    });

    it('una falla es MSG-008, no «sin coincidencias»', async () => {
      repo.failCatalog = true;
      expect(
        await TestBed.inject(SearchCatalogUseCase).execute(EMPTY_CATALOG_FILTERS, {
          page: 1,
          pageSize: 10,
        }),
      ).toEqual({
        status: 'ERROR',
        message: MSG.catalogFailed,
      });
      expect((await TestBed.inject(LoadCatalogOptionsUseCase).execute()).status).toBe('ERROR');
    });
  });

  describe('auditoría', () => {
    const run = (filters = EMPTY_AUDIT_FILTERS, canAudit = true) =>
      TestBed.inject(SearchAuditUseCase).execute(filters, { page: 1, pageSize: 25 }, canAudit);

    it('sin AUDITORIA_CONSULTAR no se lee la evidencia (MSG-003)', async () => {
      expect(await run(EMPTY_AUDIT_FILTERS, false)).toEqual({
        status: 'BLOCKED',
        message: MSG.noPermission,
      });
      expect(repo.auditSearches).toHaveLength(0);
    });

    it('un rango de fechas invertido no consulta', async () => {
      const result = await run({
        ...EMPTY_AUDIT_FILTERS,
        dateFrom: '2026-09-02',
        dateTo: '2026-09-01',
      });
      expect(result).toEqual({ status: 'INVALID', message: MSG.dateRange });
      expect(repo.auditSearches).toHaveLength(0);
    });

    it('devuelve las operaciones del criterio', async () => {
      const result = await run();
      expect(result.status === 'OK' && result.page.total).toBe(1);
    });

    it('una falla es un error', async () => {
      repo.failAudit = true;
      expect(await run()).toEqual({ status: 'ERROR', message: MSG.auditFailed });
    });
  });
});
