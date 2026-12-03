import { aStructure } from '../../testing/fixtures';
import {
  addNode,
  changeCount,
  diffStructure,
  dropPending,
  isTemporary,
  renameNode,
  setStatus,
} from './structure-draft.rules';

describe('structure-draft.rules', () => {
  it('agregar crea un elemento ACTIVO con identidad provisional', () => {
    const { nodes, id } = addNode(aStructure(), {
      level: 'CATEGORY',
      parentId: 'neg-1',
      name: '  Agua  ',
      originId: null,
    });
    expect(isTemporary(id)).toBe(true);
    expect(nodes.find((n) => n.id === id)).toMatchObject({
      name: 'Agua',
      status: 'ACTIVE',
      parentId: 'neg-1',
    });
  });

  it('sin cambios no hay nada que guardar', () => {
    const base = aStructure();
    const diff = diffStructure(base, base);
    expect(diff).toEqual({ created: [], renamed: [], statusChanges: [] });
    expect(changeCount(diff)).toBe(0);
  });

  it('detecta altas, renombrados y cambios de estado', () => {
    const base = aStructure();
    let working = renameNode(base, 'pro-1', 'Secado de harina');
    working = setStatus(working, 'neg-3', 'INACTIVE');
    working = addNode(working, {
      level: 'CATEGORY',
      parentId: 'neg-3',
      name: 'Nueva',
      originId: null,
    }).nodes;
    const diff = diffStructure(base, working);
    expect(diff.renamed).toEqual([{ id: 'pro-1', name: 'Secado de harina' }]);
    expect(diff.statusChanges).toEqual([{ id: 'neg-3', status: 'INACTIVE' }]);
    expect(diff.created).toHaveLength(1);
    expect(changeCount(diff)).toBe(3);
  });

  it('devolver un valor a su estado original deja de ser un cambio', () => {
    const base = aStructure();
    const working = renameNode(setStatus(base, 'neg-3', 'INACTIVE'), 'pro-1', 'Otro');
    const reverted = renameNode(setStatus(working, 'neg-3', 'ACTIVE'), 'pro-1', 'Secado');
    expect(changeCount(diffStructure(base, reverted))).toBe(0);
  });

  it('los elementos nuevos conservan el orden: un padre nuevo precede a sus hijos', () => {
    const first = addNode(aStructure(), {
      level: 'BUSINESS',
      parentId: null,
      name: 'CHD',
      originId: 'corp-chd',
    });
    const second = addNode(first.nodes, {
      level: 'CATEGORY',
      parentId: first.id,
      name: 'Hielo',
      originId: null,
    });
    const { created } = diffStructure(aStructure(), second.nodes);
    expect(created.map((c) => c.name)).toEqual(['CHD', 'Hielo']);
    expect(created[1]?.parentId).toBe(created[0]?.tempId);
  });

  it('quitar un elemento nuevo lo retira de la edición sin dejar rastro', () => {
    const added = addNode(aStructure(), {
      level: 'CATEGORY',
      parentId: 'neg-1',
      name: 'Agua',
      originId: null,
    });
    expect(changeCount(diffStructure(aStructure(), dropPending(added.nodes, added.id)))).toBe(0);
  });
});
