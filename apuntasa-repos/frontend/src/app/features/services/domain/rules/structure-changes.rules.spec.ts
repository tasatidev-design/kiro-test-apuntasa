import type { StructureChangeSet } from '../models/services.model';
import { aStructure } from '../../testing/fixtures';
import { applyChangeSet } from './structure-changes.rules';

let seq = 0;
const newId = (level: string): string => `${level.slice(0, 3).toLowerCase()}-n${++seq}`;
const changes = (partial: Partial<StructureChangeSet>): StructureChangeSet => ({
  operationId: 'op',
  created: [],
  renamed: [],
  statusChanges: [],
  ...partial,
});
const codes = (r: ReturnType<typeof applyChangeSet>) =>
  r.violations.map((v) => `${v.nodeId}:${v.code}`);

describe('applyChangeSet (revalidación del servidor)', () => {
  it('crea un elemento con identidad definitiva y devuelve su correspondencia', () => {
    const r = applyChangeSet(
      aStructure(),
      changes({
        created: [
          { tempId: 'new:1', level: 'CATEGORY', parentId: 'neg-1', name: 'Agua', originId: null },
        ],
      }),
      newId,
    );
    expect(r.violations).toEqual([]);
    const id = r.idMap['new:1'] ?? '';
    expect(r.nodes.find((n) => n.id === id)).toMatchObject({
      name: 'Agua',
      parentId: 'neg-1',
      status: 'ACTIVE',
    });
  });

  it('resuelve un padre nuevo en el mismo conjunto', () => {
    const r = applyChangeSet(
      aStructure(),
      changes({
        created: [
          { tempId: 'new:1', level: 'BUSINESS', parentId: null, name: 'CHD', originId: 'corp-chd' },
          { tempId: 'new:2', level: 'CATEGORY', parentId: 'new:1', name: 'Hielo', originId: null },
        ],
      }),
      newId,
    );
    expect(r.violations).toEqual([]);
    expect(r.nodes.find((n) => n.name === 'Hielo')?.parentId).toBe(r.idMap['new:1']);
  });

  it('rechaza nombre vacío, largo o duplicado', () => {
    const create = (name: string) =>
      applyChangeSet(
        aStructure(),
        changes({
          created: [
            { tempId: 'new:1', level: 'CATEGORY', parentId: 'neg-1', name, originId: null },
          ],
        }),
        newId,
      );
    expect(codes(create(' '))).toEqual(['new:1:NAME_REQUIRED']);
    expect(codes(create('x'.repeat(121)))).toEqual(['new:1:NAME_TOO_LONG']);
    expect(codes(create('HARINA'))).toEqual(['new:1:DUPLICATE_NAME']);
  });

  it('rechaza dos altas con el mismo nombre en un mismo conjunto', () => {
    const r = applyChangeSet(
      aStructure(),
      changes({
        created: [
          { tempId: 'new:1', level: 'CATEGORY', parentId: 'neg-1', name: 'Agua', originId: null },
          { tempId: 'new:2', level: 'CATEGORY', parentId: 'neg-1', name: ' agua ', originId: null },
        ],
      }),
      newId,
    );
    expect(codes(r)).toEqual(['new:2:DUPLICATE_NAME']);
  });

  it('un padre inexistente se rechaza (MSG-062) y un padre inactivo también (MSG-063)', () => {
    const missing = applyChangeSet(
      aStructure(),
      changes({
        created: [
          { tempId: 'new:1', level: 'CATEGORY', parentId: 'neg-99', name: 'X', originId: null },
        ],
      }),
      newId,
    );
    expect(codes(missing)).toEqual(['new:1:PARENT_MISSING']);
    const inactiveParent = aStructure().map((n) =>
      n.id === 'neg-3' ? { ...n, status: 'INACTIVE' as const } : n,
    );
    const blocked = applyChangeSet(
      inactiveParent,
      changes({
        created: [
          { tempId: 'new:1', level: 'CATEGORY', parentId: 'neg-3', name: 'X', originId: null },
        ],
      }),
      newId,
    );
    expect(codes(blocked)).toEqual(['new:1:PARENT_INACTIVE']);
  });

  it('un Negocio corporativo ya incorporado se rechaza aunque cambie el nombre local (CA-016)', () => {
    const r = applyChangeSet(
      aStructure(),
      changes({
        created: [
          {
            tempId: 'new:1',
            level: 'BUSINESS',
            parentId: null,
            name: 'HyAP local',
            originId: 'corp-hyap',
          },
        ],
      }),
      newId,
    );
    expect(codes(r)).toEqual(['new:1:ORIGIN_TAKEN']);
  });

  it('renombra conservando identidad y relaciones; rechaza duplicados y elementos ausentes', () => {
    const ok = applyChangeSet(
      aStructure(),
      changes({ renamed: [{ id: 'pro-1', name: 'Secado nuevo' }] }),
      newId,
    );
    expect(ok.nodes.find((n) => n.id === 'pro-1')).toMatchObject({
      name: 'Secado nuevo',
      parentId: 'cat-1',
    });
    const dup = applyChangeSet(
      [
        ...aStructure(),
        {
          id: 'pro-9',
          level: 'PROCESS',
          parentId: 'cat-1',
          name: 'Enfriado',
          status: 'ACTIVE',
          originId: null,
        },
      ],
      changes({ renamed: [{ id: 'pro-1', name: 'enfriado' }] }),
      newId,
    );
    expect(codes(dup)).toEqual(['pro-1:DUPLICATE_NAME']);
    expect(
      codes(applyChangeSet(aStructure(), changes({ renamed: [{ id: 'zzz', name: 'X' }] }), newId)),
    ).toEqual(['zzz:NODE_MISSING']);
  });

  describe('estados contra el resultado final', () => {
    it('inactivar con descendientes activos se rechaza (MSG-081), sin cascada', () => {
      const r = applyChangeSet(
        aStructure(),
        changes({ statusChanges: [{ id: 'neg-1', status: 'INACTIVE' }] }),
        newId,
      );
      expect(codes(r)).toEqual(['neg-1:ACTIVE_DESCENDANTS']);
    });

    it('inactivar de abajo hacia arriba en el mismo conjunto es válido', () => {
      const r = applyChangeSet(
        aStructure(),
        changes({
          statusChanges: [
            { id: 'neg-1', status: 'INACTIVE' },
            { id: 'cat-1', status: 'INACTIVE' },
            { id: 'pro-1', status: 'INACTIVE' },
            { id: 'equ-1', status: 'INACTIVE' },
          ],
        }),
        newId,
      );
      expect(r.violations).toEqual([]);
      expect(r.nodes.filter((n) => n.status === 'INACTIVE')).toHaveLength(4);
    });

    it('reactivar con un ancestro inactivo se rechaza; con el ancestro reactivado en el mismo conjunto, no', () => {
      const base = aStructure().map((n) =>
        ['cat-1', 'pro-1'].includes(n.id) ? { ...n, status: 'INACTIVE' as const } : n,
      );
      const solo = applyChangeSet(
        base,
        changes({ statusChanges: [{ id: 'pro-1', status: 'ACTIVE' }] }),
        newId,
      );
      expect(codes(solo)).toEqual(['pro-1:ANCESTOR_INACTIVE']);
      const both = applyChangeSet(
        base,
        changes({
          statusChanges: [
            { id: 'cat-1', status: 'ACTIVE' },
            { id: 'pro-1', status: 'ACTIVE' },
          ],
        }),
        newId,
      );
      expect(both.violations).toEqual([]);
      expect(both.nodes.find((n) => n.id === 'equ-1')?.status).toBe('ACTIVE');
    });

    it('reactivar un elemento no reactiva a sus hijos', () => {
      const base = aStructure().map((n) =>
        ['cat-1', 'pro-1'].includes(n.id) ? { ...n, status: 'INACTIVE' as const } : n,
      );
      const r = applyChangeSet(
        base,
        changes({ statusChanges: [{ id: 'cat-1', status: 'ACTIVE' }] }),
        newId,
      );
      expect(r.nodes.find((n) => n.id === 'pro-1')?.status).toBe('INACTIVE');
    });

    it('crear bajo un padre que se inactiva en el mismo conjunto se rechaza', () => {
      const r = applyChangeSet(
        aStructure(),
        changes({
          created: [
            { tempId: 'new:1', level: 'CATEGORY', parentId: 'neg-3', name: 'X', originId: null },
          ],
          statusChanges: [{ id: 'neg-3', status: 'INACTIVE' }],
        }),
        newId,
      );
      expect(r.violations.map((v) => v.code)).toContain('PARENT_INACTIVE');
    });
  });
});
