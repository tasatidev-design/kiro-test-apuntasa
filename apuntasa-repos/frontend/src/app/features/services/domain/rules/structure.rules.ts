import {
  LEVELS,
  type EffectiveStatus,
  type Level,
  type StructureNode,
  type ViolationCode,
} from '../models/services.model';
import {
  LEVEL_LABELS,
  SERVICES_MESSAGES as MSG,
  maxLengthMessage,
  selectLevelMessage,
} from '../services.messages';

export const NAME_MAX = 120;

export const parentLevelOf = (level: Level): Level | null =>
  LEVELS[LEVELS.indexOf(level) - 1] ?? null;
export const childLevelOf = (level: Level): Level | null =>
  LEVELS[LEVELS.indexOf(level) + 1] ?? null;

/** Compara sin espacios exteriores ni diferencias de mayúsculas (CA-BC01-01-015). */
export const normalizeName = (name: string): string => name.trim().toLocaleLowerCase('es');

export const nodeById = (
  nodes: readonly StructureNode[],
  id: string | null,
): StructureNode | null => (id === null ? null : (nodes.find((n) => n.id === id) ?? null));

export const childrenOf = (nodes: readonly StructureNode[], id: string): StructureNode[] =>
  nodes.filter((n) => n.parentId === id);

export function descendantsOf(nodes: readonly StructureNode[], id: string): StructureNode[] {
  const out: StructureNode[] = [];
  const queue = [id];
  while (queue.length > 0) {
    const current = queue.shift() as string;
    for (const child of childrenOf(nodes, current)) {
      out.push(child);
      queue.push(child.id);
    }
  }
  return out;
}

/** Ancestros desde el padre inmediato hasta el Negocio. */
export function ancestorsOf(nodes: readonly StructureNode[], id: string): StructureNode[] {
  const out: StructureNode[] = [];
  let parent = nodeById(nodes, nodeById(nodes, id)?.parentId ?? null);
  while (parent) {
    out.push(parent);
    parent = nodeById(nodes, parent.parentId);
  }
  return out;
}

/**
 * El estado propio y la efectividad por padres son conceptos distintos (RN-028): un elemento
 * ACTIVO bajo un padre inactivo no es efectivo.
 */
export function effectiveStatus(nodes: readonly StructureNode[], id: string): EffectiveStatus {
  const node = nodeById(nodes, id);
  if (!node || node.status === 'INACTIVE') return 'INACTIVE';
  return ancestorsOf(nodes, id).every((a) => a.status === 'ACTIVE') ? 'ACTIVE' : 'NOT_EFFECTIVE';
}

export const isEffective = (nodes: readonly StructureNode[], id: string): boolean =>
  effectiveStatus(nodes, id) === 'ACTIVE';

/**
 * Valida el nombre de un elemento: informado, hasta 120 caracteres y único en su contexto
 * (todo el catálogo para Negocio; el mismo padre en los demás niveles). Compara también con los
 * inactivos, porque la identidad funcional restringida los incluye.
 */
export function validateName(
  name: string,
  level: Level,
  parentId: string | null,
  nodes: readonly StructureNode[],
  excludeId: string | null = null,
): ViolationCode | null {
  const trimmed = name.trim();
  if (!trimmed) return 'NAME_REQUIRED';
  if (trimmed.length > NAME_MAX) return 'NAME_TOO_LONG';
  const key = normalizeName(trimmed);
  const duplicated = nodes.some(
    (n) =>
      n.level === level &&
      n.id !== excludeId &&
      (level === 'BUSINESS' || n.parentId === parentId) &&
      normalizeName(n.name) === key,
  );
  return duplicated ? 'DUPLICATE_NAME' : null;
}

/** Valida el alta bajo un padre: seleccionado, existente y efectivo (FP-01 paso 5). */
export function validateParent(
  level: Level,
  parentId: string | null,
  nodes: readonly StructureNode[],
): ViolationCode | null {
  if (level === 'BUSINESS') return null;
  if (!parentId) return 'PARENT_REQUIRED';
  const parent = nodeById(nodes, parentId);
  if (!parent) return 'PARENT_MISSING';
  return isEffective(nodes, parent.id) ? null : 'PARENT_INACTIVE';
}

/** Inactivar exige que no queden descendientes activos y no actúa en cascada (RN-028). */
export function validateInactivation(
  nodes: readonly StructureNode[],
  id: string,
): ViolationCode | null {
  return descendantsOf(nodes, id).some((n) => n.status === 'ACTIVE') ? 'ACTIVE_DESCENDANTS' : null;
}

/** Reactivar exige todos los ancestros activos y no reactiva a los hijos (RN-028). */
export function validateReactivation(
  nodes: readonly StructureNode[],
  id: string,
): ViolationCode | null {
  return ancestorsOf(nodes, id).every((a) => a.status === 'ACTIVE') ? null : 'ANCESTOR_INACTIVE';
}

/** Literal del catálogo para un motivo de rechazo. */
export function messageFor(code: ViolationCode, level: Level): string {
  switch (code) {
    case 'NAME_REQUIRED':
      return MSG.nameRequired;
    case 'NAME_TOO_LONG':
      return maxLengthMessage('Nombre', NAME_MAX);
    case 'DUPLICATE_NAME':
      return MSG.duplicateName;
    case 'PARENT_REQUIRED': {
      const parent = parentLevelOf(level);
      return parent ? selectLevelMessage(parent) : MSG.notAvailable;
    }
    case 'PARENT_MISSING':
    case 'NODE_MISSING':
      return MSG.notAvailable;
    case 'PARENT_INACTIVE':
    case 'ANCESTOR_INACTIVE':
      return MSG.parentInactive;
    case 'ORIGIN_TAKEN':
      return MSG.originTaken;
    case 'ACTIVE_DESCENDANTS':
      return MSG.activeDescendants;
  }
}

export const levelLabel = (level: Level): string => LEVEL_LABELS[level];
