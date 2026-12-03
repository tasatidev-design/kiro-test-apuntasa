import { TestBed } from '@angular/core/testing';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import type { ScopeChangeSet } from '../../domain/models/access-scope.model';
import { statusOf } from '../../domain/rules/scope.rules';
import { AccessScopeRepositoryMock } from './access-scope.repository.mock';

let seq = 0;
const changes = (partial: Partial<ScopeChangeSet>): ScopeChangeSet => ({
  operationId: `op-${++seq}`,
  created: [],
  modified: [],
  ...partial,
});
const created = (overrides = {}) => ({
  tempId: 'new:1',
  businessId: 'neg-hyap',
  siteId: 'pisco',
  formTypeId: 'CTQ',
  start: '2026-09-01',
  end: null,
  ...overrides,
});

describe('AccessScopeRepositoryMock', () => {
  let repo: AccessScopeRepositoryMock;
  const OPERATOR = 'u-operador01';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: Clock, useValue: new FixedClock() }, AccessScopeRepositoryMock],
    });
    repo = TestBed.inject(AccessScopeRepositoryMock);
  });

  describe('Usuarios y catálogo', () => {
    it('lista los Usuarios de Seguridad NOVA y los filtra por nombre o identificador, sin tildes', async () => {
      expect((await repo.searchUsers('')).length).toBeGreaterThan(4);
      expect((await repo.searchUsers('lucia')).map((u) => u.username)).toEqual(['LPAREDES']);
      expect((await repo.searchUsers('operador01')).map((u) => u.name)).toEqual([
        'Operador Planta',
      ]);
      expect(await repo.searchUsers('no existe')).toEqual([]);
    });

    it('el catálogo relaciona cada Negocio con sus Sedes y ofrece los cuatro Tipos transversales', async () => {
      const catalog = await repo.getCatalog();
      expect(
        catalog.businesses.find((b) => b.label === 'Omega')?.sites.map((s) => s.label),
      ).toEqual(['Pucusana']);
      expect(catalog.businesses.find((b) => b.label === 'HyAP')?.sites.length).toBeGreaterThan(3);
      expect(catalog.formTypes.map((t) => t.label)).toEqual([
        'CTP',
        'CTQ',
        'Pruebas',
        'Reg. PROD.',
      ]);
    });
  });

  describe('asignaciones', () => {
    it('devuelve solo las del Usuario, con vigentes, vencidas y futuras', async () => {
      const mine = await repo.getAssignments(OPERATOR);
      expect(mine.every((a) => a.userId === OPERATOR)).toBe(true);
      const statuses = new Set(mine.map((a) => statusOf(a, '2026-09-08')));
      expect(statuses).toEqual(new Set(['CURRENT', 'EXPIRED', 'FUTURE']));
    });

    it('un Usuario sin asignaciones devuelve una lista vacía', async () => {
      expect(await repo.getAssignments('u-sramos')).toEqual([]);
    });

    it('se ordenan de la más reciente a la más antigua', async () => {
      const starts = (await repo.getAssignments(OPERATOR)).map((a) => a.start);
      expect(starts).toEqual([...starts].sort().reverse());
    });
  });

  describe('guardar', () => {
    it('crea asignaciones con identidad propia solo para ese Usuario', async () => {
      const result = await repo.saveScope(
        OPERATOR,
        changes({ created: [created(), created({ tempId: 'new:2', formTypeId: 'PRUEBAS' })] }),
      );
      expect(result.status).toBe('OK');
      expect(await repo.getAssignments(OPERATOR)).toHaveLength(5);
      expect(await repo.getAssignments('u-sramos')).toEqual([]);
      expect(result.status === 'OK' && Object.keys(result.idMap)).toEqual(['new:1', 'new:2']);
    });

    it('todo o nada: un solape en una fila no confirma las demás', async () => {
      const result = await repo.saveScope(
        OPERATOR,
        changes({
          created: [
            created(),
            created({ tempId: 'new:2', siteId: 'callao', formTypeId: 'CTP', start: '2026-06-01' }),
          ],
        }),
      );
      expect(result).toEqual({
        status: 'REJECTED',
        violations: [{ key: 'new:2', code: 'OVERLAP' }],
      });
      expect(await repo.getAssignments(OPERATOR)).toHaveLength(3);
    });

    it('la misma combinación en otro Usuario no es un solape', async () => {
      const result = await repo.saveScope(
        'u-sramos',
        changes({
          created: [created({ siteId: 'callao', formTypeId: 'CTP', start: '2026-01-01' })],
        }),
      );
      expect(result.status).toBe('OK');
    });

    it('cerrar una vigencia conserva identidad e Inicio', async () => {
      const result = await repo.saveScope(
        OPERATOR,
        changes({
          modified: [{ id: 'asg-001', start: '2026-01-01', end: '2026-12-31', reason: 'Cierre' }],
        }),
      );
      expect(result.status).toBe('OK');
      const closed = (await repo.getAssignments(OPERATOR)).find((a) => a.id === 'asg-001');
      expect(closed).toMatchObject({ start: '2026-01-01', end: '2026-12-31' });
    });

    it('reescribir el Inicio de una vigencia utilizada se rechaza', async () => {
      const result = await repo.saveScope(
        OPERATOR,
        changes({
          modified: [{ id: 'asg-001', start: '2026-02-01', end: null, reason: 'Corrección' }],
        }),
      );
      expect(result).toEqual({
        status: 'REJECTED',
        violations: [{ key: 'asg-001', code: 'START_USED' }],
      });
    });

    it('un Usuario inexistente se rechaza', async () => {
      const result = await repo.saveScope('u-fantasma', changes({ created: [created()] }));
      expect(result).toEqual({
        status: 'REJECTED',
        violations: [{ key: 'user', code: 'USER_MISSING' }],
      });
    });

    it('reintentar la misma operación no duplica asignaciones (FE-05)', async () => {
      const c = changes({ created: [created()] });
      await repo.saveScope(OPERATOR, c);
      const again = await repo.saveScope(OPERATOR, c);
      expect(again.status).toBe('OK');
      expect(await repo.getAssignments(OPERATOR)).toHaveLength(4);
      expect(await repo.findScopeOperation(c.operationId)).not.toBeNull();
      expect(await repo.findScopeOperation('desconocida')).toBeNull();
    });

    it('lo guardado se ve al consultar de nuevo, con sus fechas históricas intactas', async () => {
      const before = (await repo.getAssignments(OPERATOR)).find((a) => a.id === 'asg-002');
      await repo.saveScope(OPERATOR, changes({ created: [created()] }));
      const after = (await repo.getAssignments(OPERATOR)).find((a) => a.id === 'asg-002');
      expect(after).toEqual(before);
    });
  });
});
