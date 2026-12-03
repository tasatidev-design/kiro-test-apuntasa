import type {
  Level,
  StructureChangeSet,
  StructureNode,
  StructureViolation,
} from '../models/services.model';
import {
  ancestorsOf,
  descendantsOf,
  nodeById,
  validateName,
  validateParent,
} from './structure.rules';

export interface ApplyResult {
  readonly nodes: StructureNode[];
  readonly idMap: Record<string, string>;
  readonly violations: StructureViolation[];
}

/**
 * Aplica un conjunto de cambios sobre la estructura confirmada y devuelve el resultado junto con
 * todas las violaciones. Si hay alguna, quien llama no confirma nada (todo o nada).
 * Es la revalidación del servidor (RS-003); el mock la usa tal cual y el backend la repite.
 */
export function applyChangeSet(
  base: readonly StructureNode[],
  changes: StructureChangeSet,
  newId: (level: Level) => string,
): ApplyResult {
  const violations: StructureViolation[] = [];
  const idMap: Record<string, string> = {};
  let nodes: StructureNode[] = [...base];
  const resolve = (id: string | null): string | null => (id === null ? null : (idMap[id] ?? id));

  for (const created of changes.created) {
    const parentId = resolve(created.parentId);
    const reject = (code: StructureViolation['code']): void => {
      violations.push({ nodeId: created.tempId, code });
    };
    const parent = validateParent(created.level, parentId, nodes);
    // El padre ya existe en la estructura: aquí solo se verifica su presencia, la efectividad se
    // comprueba contra el estado final (puede reactivarse en el mismo conjunto).
    if (parent === 'PARENT_REQUIRED' || parent === 'PARENT_MISSING') {
      reject(parent);
      continue;
    }
    const name = validateName(created.name, created.level, parentId, nodes);
    if (name) {
      reject(name);
      continue;
    }
    if (created.level === 'BUSINESS' && created.originId) {
      if (nodes.some((n) => n.originId === created.originId)) {
        reject('ORIGIN_TAKEN');
        continue;
      }
    }
    const id = newId(created.level);
    idMap[created.tempId] = id;
    nodes.push({
      id,
      level: created.level,
      parentId,
      name: created.name.trim(),
      status: 'ACTIVE',
      originId: created.originId,
    });
  }

  for (const rename of changes.renamed) {
    const node = nodeById(nodes, rename.id);
    if (!node) {
      violations.push({ nodeId: rename.id, code: 'NODE_MISSING' });
      continue;
    }
    const name = validateName(rename.name, node.level, node.parentId, nodes, node.id);
    if (name) {
      violations.push({ nodeId: rename.id, code: name });
      continue;
    }
    nodes = nodes.map((n) => (n.id === node.id ? { ...n, name: rename.name.trim() } : n));
  }

  for (const change of changes.statusChanges) {
    if (!nodeById(nodes, change.id)) {
      violations.push({ nodeId: change.id, code: 'NODE_MISSING' });
      continue;
    }
    nodes = nodes.map((n) => (n.id === change.id ? { ...n, status: change.status } : n));
  }

  // Reglas de efectividad contra el estado final: inactivar de abajo hacia arriba, reactivar con
  // ancestros activos y no crear bajo un padre inactivo.
  for (const change of changes.statusChanges) {
    if (!nodeById(nodes, change.id)) continue;
    if (change.status === 'INACTIVE') {
      if (descendantsOf(nodes, change.id).some((n) => n.status === 'ACTIVE')) {
        violations.push({ nodeId: change.id, code: 'ACTIVE_DESCENDANTS' });
      }
    } else if (ancestorsOf(nodes, change.id).some((a) => a.status === 'INACTIVE')) {
      violations.push({ nodeId: change.id, code: 'ANCESTOR_INACTIVE' });
    }
  }
  for (const created of changes.created) {
    const id = idMap[created.tempId];
    if (!id) continue;
    if (ancestorsOf(nodes, id).some((a) => a.status === 'INACTIVE')) {
      violations.push({ nodeId: created.tempId, code: 'PARENT_INACTIVE' });
    }
  }

  return { nodes, idMap, violations };
}
