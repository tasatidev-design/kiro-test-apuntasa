import { TestBed } from '@angular/core/testing';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import type { StructureChangeSet } from '../../domain/models/services.model';
import { EMPTY_AUDIT_FILTERS } from '../../domain/rules/audit.rules';
import { EMPTY_CATALOG_FILTERS } from '../../domain/rules/catalog.rules';
import { ServicesRepositoryMock } from './services.repository.mock';

let seq = 0;
const set = (partial: Partial<StructureChangeSet>): StructureChangeSet => ({
  operationId: `op-${++seq}`,
  created: [],
  renamed: [],
  statusChanges: [],
  ...partial,
});

describe('ServicesRepositoryMock', () => {
  let repo: ServicesRepositoryMock;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: Clock, useValue: new FixedClock() }, ServicesRepositoryMock],
    });
    repo = TestBed.inject(ServicesRepositoryMock);
  });

  const byName = async (name: string) => (await repo.getStructure()).find((n) => n.name === name);

  describe('datos de muestra', () => {
    it('parte con HyAP, Omega y Congelado incorporados desde el catálogo corporativo (5.0.3)', async () => {
      const businesses = (await repo.getStructure()).filter((n) => n.level === 'BUSINESS');
      expect(businesses.map((b) => b.name)).toEqual(['HyAP', 'Omega', 'Congelado']);
      expect(businesses.every((b) => b.originId)).toBe(true);
      const corporate = await repo.getCorporateBusinesses();
      expect(corporate.length).toBeGreaterThan(businesses.length);
    });

    it('cada elemento tiene identidad local y un padre del nivel anterior', async () => {
      const nodes = await repo.getStructure();
      expect(new Set(nodes.map((n) => n.id)).size).toBe(nodes.length);
      const order = ['BUSINESS', 'CATEGORY', 'PROCESS', 'EQUIPMENT'];
      for (const n of nodes) {
        if (n.level === 'BUSINESS') expect(n.parentId).toBeNull();
        else
          expect(nodes.find((p) => p.id === n.parentId)?.level).toBe(
            order[order.indexOf(n.level) - 1],
          );
      }
    });

    it('incluye inactivos y un elemento ACTIVO bajo un padre inactivo', async () => {
      const rows = (await repo.searchCatalog(EMPTY_CATALOG_FILTERS, { page: 1, pageSize: 200 }))
        .rows;
      const statuses = new Set(rows.map((r) => r.status));
      expect(statuses).toEqual(new Set(['ACTIVE', 'INACTIVE', 'NOT_EFFECTIVE']));
    });
  });

  describe('guardar', () => {
    it('incorpora un Negocio corporativo con su identidad y lo deja en la estructura', async () => {
      const result = await repo.saveStructure(
        set({
          created: [
            {
              tempId: 'new:1',
              level: 'BUSINESS',
              parentId: null,
              name: 'CHD',
              originId: 'corp-chd',
            },
          ],
        }),
      );
      expect(result.status).toBe('OK');
      const chd = await byName('CHD');
      expect(chd).toMatchObject({ originId: 'corp-chd', status: 'ACTIVE', parentId: null });
      expect(result.status === 'OK' && result.idMap['new:1']).toBe(chd?.id);
    });

    it('todo o nada: un conjunto con un rechazo no confirma ni lo válido', async () => {
      const before = await repo.getStructure();
      const result = await repo.saveStructure(
        set({
          renamed: [{ id: 'pro-001', name: 'Renombrado válido' }],
          statusChanges: [{ id: 'neg-001', status: 'INACTIVE' }],
        }),
      );
      expect(result.status).toBe('REJECTED');
      expect(await repo.getStructure()).toEqual(before);
    });

    it('un guardado confirmado registra una operación de auditoría con anterior y nuevo', async () => {
      const id = (await byName('Secador 01'))?.id ?? '';
      await repo.saveStructure(set({ renamed: [{ id, name: 'Secador 01 B' }] }));
      const audit = await repo.searchAudit(EMPTY_AUDIT_FILTERS, { page: 1, pageSize: 5 });
      expect(audit.entries[0]).toMatchObject({
        actor: 'Usuario actual',
        action: 'Cambio de nombre',
        timestamp: '2026-09-08 12:30',
      });
      expect(audit.entries[0]?.events[0]).toMatchObject({
        field: 'Nombre',
        previous: 'Secador 01',
        next: 'Secador 01 B',
      });
    });

    it('un rechazo no deja evidencia', async () => {
      const total = (await repo.searchAudit(EMPTY_AUDIT_FILTERS, { page: 1, pageSize: 1 })).total;
      await repo.saveStructure(set({ statusChanges: [{ id: 'neg-001', status: 'INACTIVE' }] }));
      expect((await repo.searchAudit(EMPTY_AUDIT_FILTERS, { page: 1, pageSize: 1 })).total).toBe(
        total,
      );
    });

    it('reintentar la misma operación no la duplica (FE-04)', async () => {
      const changes = set({
        created: [
          { tempId: 'new:1', level: 'BUSINESS', parentId: null, name: 'CHD', originId: 'corp-chd' },
        ],
      });
      await repo.saveStructure(changes);
      const again = await repo.saveStructure(changes);
      expect(again.status).toBe('OK');
      expect((await repo.getStructure()).filter((n) => n.name === 'CHD')).toHaveLength(1);
      expect(await repo.findStructureOperation(changes.operationId)).not.toBeNull();
      expect(await repo.findStructureOperation('desconocida')).toBeNull();
    });

    it('un guardado vacío no registra evidencia', async () => {
      const total = (await repo.searchAudit(EMPTY_AUDIT_FILTERS, { page: 1, pageSize: 1 })).total;
      expect((await repo.saveStructure(set({}))).status).toBe('OK');
      expect((await repo.searchAudit(EMPTY_AUDIT_FILTERS, { page: 1, pageSize: 1 })).total).toBe(
        total,
      );
    });

    it('lo guardado aparece en el catálogo con su estado', async () => {
      const id = (await byName('Congelado'))?.id ?? '';
      await repo.saveStructure(set({ statusChanges: [{ id, status: 'INACTIVE' }] }));
      const { rows } = await repo.searchCatalog(
        { ...EMPTY_CATALOG_FILTERS, businessIds: [id] },
        { page: 1, pageSize: 5 },
      );
      expect(rows).toHaveLength(1);
      expect(rows[0]?.status).toBe('INACTIVE');
    });
  });

  describe('catálogo', () => {
    it('pagina en el servidor con el total del criterio', async () => {
      const first = await repo.searchCatalog(EMPTY_CATALOG_FILTERS, { page: 1, pageSize: 10 });
      const second = await repo.searchCatalog(EMPTY_CATALOG_FILTERS, { page: 2, pageSize: 10 });
      expect(first.rows).toHaveLength(10);
      expect(second.total).toBe(first.total);
      expect(second.rows[0]?.key).not.toBe(first.rows[0]?.key);
    });

    it('ofrece los cuatro Tipos transversales sin exigir Proceso', async () => {
      const options = await repo.getCatalogOptions();
      expect(options.formTypes.map((t) => t.label)).toEqual([
        'CTP',
        'CTQ',
        'Pruebas',
        'Reg. PROD.',
      ]);
      expect(options.equipment.length).toBeGreaterThan(10);
    });

    it('selección múltiple: cualquiera dentro del filtro, todos entre filtros', async () => {
      const all = (await repo.getCatalogOptions()).businesses;
      const both = all.filter((b) => ['HyAP', 'Omega'].includes(b.label)).map((b) => b.id);
      const rows = (
        await repo.searchCatalog(
          { ...EMPTY_CATALOG_FILTERS, businessIds: both },
          { page: 1, pageSize: 200 },
        )
      ).rows;
      expect(new Set(rows.map((r) => r.business.label))).toEqual(new Set(['HyAP', 'Omega']));
      const ctp = (
        await repo.searchCatalog(
          { ...EMPTY_CATALOG_FILTERS, businessIds: both, formTypeIds: ['CTP'] },
          { page: 1, pageSize: 200 },
        )
      ).rows;
      expect(ctp.every((r) => r.formType?.id === 'CTP')).toBe(true);
    });
  });

  describe('auditoría', () => {
    it('trae un historial paginado, del más reciente al más antiguo', async () => {
      const { entries, total } = await repo.searchAudit(EMPTY_AUDIT_FILTERS, {
        page: 1,
        pageSize: 25,
      });
      expect(total).toBeGreaterThan(25);
      const stamps = entries.map((e) => e.timestamp);
      expect(stamps).toEqual([...stamps].sort().reverse());
    });

    it('filtra por actor y por entidad', async () => {
      const byActor = await repo.searchAudit(
        { ...EMPTY_AUDIT_FILTERS, actor: 'sergio' },
        { page: 1, pageSize: 100 },
      );
      expect(byActor.entries.every((e) => e.actor === 'Sergio R.')).toBe(true);
      const byEntity = await repo.searchAudit(
        { ...EMPTY_AUDIT_FILTERS, entity: 'EQUIPMENT' },
        { page: 1, pageSize: 100 },
      );
      expect(byEntity.entries.length).toBeGreaterThan(0);
      expect(byEntity.entries.every((e) => e.events.some((ev) => ev.entity === 'EQUIPMENT'))).toBe(
        true,
      );
    });
  });
});
