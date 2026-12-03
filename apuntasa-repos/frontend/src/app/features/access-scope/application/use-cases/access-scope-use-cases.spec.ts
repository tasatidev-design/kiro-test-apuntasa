import { TestBed } from '@angular/core/testing';
import { ACCESS_MESSAGES as MSG } from '../../domain/access-scope.messages';
import { AccessScopeError, type ScopeChangeSet } from '../../domain/models/access-scope.model';
import { AccessScopeRepositoryPort } from '../../domain/ports/access-scope.repository.port';
import { FakeAccessScopeRepository, USER_OPERATOR } from '../../testing/fixtures';
import {
  LoadAssignmentsUseCase,
  LoadScopeCatalogUseCase,
  SaveScopeUseCase,
  SearchUsersUseCase,
} from './access-scope-use-cases';

const changes = (overrides: Partial<ScopeChangeSet> = {}): ScopeChangeSet => ({
  operationId: 'op-1',
  created: [
    {
      tempId: 'new:1',
      businessId: 'b1',
      siteId: 's1',
      formTypeId: 'CTQ',
      start: '2026-09-01',
      end: null,
    },
  ],
  modified: [],
  ...overrides,
});

describe('casos de uso de Configurar Accesos', () => {
  let repo: FakeAccessScopeRepository;

  beforeEach(() => {
    repo = new FakeAccessScopeRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: AccessScopeRepositoryPort, useValue: repo },
        SearchUsersUseCase,
        LoadScopeCatalogUseCase,
        LoadAssignmentsUseCase,
        SaveScopeUseCase,
      ],
    });
  });

  describe('consultas', () => {
    it('busca Usuarios existentes por nombre o identificador', async () => {
      const result = await TestBed.inject(SearchUsersUseCase).execute('operador');
      expect(result.status === 'OK' && result.value.map((u) => u.username)).toEqual(['OPERADOR01']);
    });

    it('una falla no se presenta como «sin Usuarios»', async () => {
      repo.failUsers = true;
      expect(await TestBed.inject(SearchUsersUseCase).execute('')).toEqual({
        status: 'ERROR',
        message: MSG.usersFailed,
      });
    });

    it('carga el catálogo y las asignaciones de un solo Usuario', async () => {
      const catalog = await TestBed.inject(LoadScopeCatalogUseCase).execute();
      expect(catalog.status === 'OK' && catalog.value.businesses).toHaveLength(2);
      const mine = await TestBed.inject(LoadAssignmentsUseCase).execute('u1');
      expect(mine.status === 'OK' && mine.value.every((a) => a.userId === 'u1')).toBe(true);
    });

    it('las fallas de catálogo y asignaciones son errores con su texto', async () => {
      repo.failCatalog = true;
      repo.failAssignments = true;
      expect(await TestBed.inject(LoadScopeCatalogUseCase).execute()).toEqual({
        status: 'ERROR',
        message: MSG.catalogFailed,
      });
      expect(await TestBed.inject(LoadAssignmentsUseCase).execute('u1')).toEqual({
        status: 'ERROR',
        message: MSG.assignmentsFailed,
      });
    });
  });

  describe('SaveScopeUseCase', () => {
    const run = (overrides: Partial<Parameters<SaveScopeUseCase['execute']>[0]> = {}) =>
      TestBed.inject(SaveScopeUseCase).execute({
        userId: 'u1',
        changes: changes(),
        canAdminister: true,
        verifyFirst: false,
        ...overrides,
      });

    it('confirma la asignación y devuelve las del Usuario', async () => {
      const result = await run();
      expect(result.status).toBe('OK');
      expect(repo.assignments.filter((a) => a.userId === 'u1')).toHaveLength(4);
    });

    it('sin permiso se bloquea con MSG-003 y no llama al servidor (CA-005)', async () => {
      expect(await run({ canAdminister: false })).toEqual({
        status: 'BLOCKED',
        message: MSG.noPermission,
      });
      expect(repo.saves).toHaveLength(0);
    });

    it('sin Usuario no crea una asignación (MSG-043)', async () => {
      expect(await run({ userId: null })).toEqual({ status: 'NO_USER', message: MSG.userRequired });
      expect(repo.saves).toHaveLength(0);
    });

    it('sin cambios no guarda nada', async () => {
      expect(await run({ changes: changes({ created: [] }) })).toEqual({ status: 'NOTHING' });
    });

    it('un rechazo del servidor devuelve las violaciones y no cambia nada', async () => {
      const bad = changes({
        created: [
          {
            tempId: 'new:1',
            businessId: 'b1',
            siteId: 's1',
            formTypeId: 'CTP',
            start: '2026-06-01',
            end: null,
          },
        ],
      });
      expect(await run({ changes: bad })).toEqual({
        status: 'REJECTED',
        violations: [{ key: 'new:1', code: 'OVERLAP' }],
      });
      expect(repo.assignments).toHaveLength(4);
    });

    it('sin permiso en el servidor es MSG-003', async () => {
      repo.saveError = new AccessScopeError('FORBIDDEN');
      expect(await run()).toEqual({ status: 'BLOCKED', message: MSG.noPermission });
    });

    it('una falla sin respuesta es incierta (MSG-074)', async () => {
      repo.saveError = new AccessScopeError('FAILED');
      expect(await run()).toEqual({ status: 'UNCERTAIN', message: MSG.saveUncertain });
    });

    it('al reintentar verifica antes y no repite si ya se aplicó (FE-05)', async () => {
      repo.saveError = new AccessScopeError('FAILED');
      await run();
      repo.applied.set('op-1', [...repo.assignments]);
      repo.saveError = null;
      expect((await run({ verifyFirst: true })).status).toBe('OK');
      expect(repo.lookups).toEqual(['op-1']);
      expect(repo.saves).toHaveLength(1);
    });

    it('si la operación no se aplicó, la repite con la misma identidad', async () => {
      repo.saveError = new AccessScopeError('FAILED');
      await run();
      repo.saveError = null;
      expect((await run({ verifyFirst: true })).status).toBe('OK');
      expect(repo.saves.map((s) => s.changes.operationId)).toEqual(['op-1', 'op-1']);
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

  it('el Usuario de prueba existe en Seguridad NOVA', () => {
    expect(USER_OPERATOR.role).toBe('EDITOR');
  });
});
