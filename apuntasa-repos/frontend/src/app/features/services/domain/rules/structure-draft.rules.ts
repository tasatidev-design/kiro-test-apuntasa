import type {
  CreatedNode,
  Level,
  StructureChangeSet,
  StructureNode,
} from '../models/services.model';

const TEMP_PREFIX = 'new:';
let sequence = 0;
/** Identidad provisional de un elemento aún no guardado. */
export const nextTempId = (): string => `${TEMP_PREFIX}${++sequence}`;
export const isTemporary = (id: string): boolean => id.startsWith(TEMP_PREFIX);

export function addNode(
  nodes: readonly StructureNode[],
  input: { level: Level; parentId: string | null; name: string; originId: string | null },
): { nodes: StructureNode[]; id: string } {
  const id = nextTempId();
  const node: StructureNode = {
    id,
    level: input.level,
    parentId: input.parentId,
    name: input.name.trim(),
    status: 'ACTIVE',
    originId: input.originId,
  };
  return { nodes: [...nodes, node], id };
}

export const renameNode = (
  nodes: readonly StructureNode[],
  id: string,
  name: string,
): StructureNode[] => nodes.map((n) => (n.id === id ? { ...n, name: name.trim() } : n));

export const setStatus = (
  nodes: readonly StructureNode[],
  id: string,
  status: StructureNode['status'],
): StructureNode[] => nodes.map((n) => (n.id === id ? { ...n, status } : n));

/** Retira de la edición un elemento nuevo (no guardado). No afecta a lo persistido. */
export const dropPending = (nodes: readonly StructureNode[], id: string): StructureNode[] =>
  nodes.filter((n) => n.id !== id);

/**
 * Cambios entre lo confirmado y lo que se está editando. Los elementos nuevos conservan el orden
 * de creación, de modo que un padre nuevo precede a sus hijos.
 */
export function diffStructure(
  baseline: readonly StructureNode[],
  working: readonly StructureNode[],
): Omit<StructureChangeSet, 'operationId'> {
  const before = new Map(baseline.map((n) => [n.id, n]));
  const created: CreatedNode[] = [];
  const renamed: { id: string; name: string }[] = [];
  const statusChanges: { id: string; status: StructureNode['status'] }[] = [];
  for (const node of working) {
    if (isTemporary(node.id)) {
      created.push({
        tempId: node.id,
        level: node.level,
        parentId: node.parentId,
        name: node.name,
        originId: node.originId,
      });
      continue;
    }
    const original = before.get(node.id);
    if (!original) continue;
    if (original.name !== node.name) renamed.push({ id: node.id, name: node.name });
    if (original.status !== node.status) statusChanges.push({ id: node.id, status: node.status });
  }
  return { created, renamed, statusChanges };
}

export const changeCount = (changes: Omit<StructureChangeSet, 'operationId'>): number =>
  changes.created.length + changes.renamed.length + changes.statusChanges.length;
