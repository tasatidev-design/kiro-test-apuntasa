import type {
  AuditEntry,
  AuditEvent,
  AuditFilters,
  Level,
  StructureChangeSet,
  StructureNode,
} from '../models/services.model';
import { LEVEL_LABELS, SERVICES_MESSAGES as MSG } from '../services.messages';
import { normalizeName, nodeById } from './structure.rules';

export const EMPTY_AUDIT_FILTERS: AuditFilters = {
  dateFrom: '',
  dateTo: '',
  entity: 'ALL',
  objectId: '',
  actor: '',
};

/** Fecha Desde no puede ser posterior a Fecha Hasta. Devuelve el literal o `null`. */
export function validateAuditDates(filters: AuditFilters): string | null {
  return filters.dateFrom && filters.dateTo && filters.dateFrom > filters.dateTo
    ? MSG.dateRange
    : null;
}

/** Una operación cumple si algún evento corresponde a la entidad y al objeto filtrados. */
export function matchesAudit(entry: AuditEntry, filters: AuditFilters): boolean {
  const date = entry.timestamp.slice(0, 10);
  if (filters.dateFrom && date < filters.dateFrom) return false;
  if (filters.dateTo && date > filters.dateTo) return false;
  const actor = normalizeName(filters.actor);
  if (actor && !normalizeName(entry.actor).includes(actor)) return false;
  const object = normalizeName(filters.objectId);
  return entry.events.some(
    (e) =>
      (filters.entity === 'ALL' || e.entity === filters.entity) &&
      (!object ||
        normalizeName(e.objectId).includes(object) ||
        normalizeName(e.objectName).includes(object)),
  );
}

const ACTION = {
  created: 'Alta de elemento',
  renamed: 'Cambio de nombre',
  inactivated: 'Inactivación',
  reactivated: 'Reactivación',
  mixed: 'Actualización de estructura',
} as const;

/**
 * Evidencia de un guardado confirmado: una operación con un evento por campo cambiado, con su
 * valor anterior y nuevo (CA-BC01-01-014). Solo se registra lo efectivamente confirmado.
 */
export function buildAuditEntry(input: {
  id: string;
  timestamp: string;
  actor: string;
  before: readonly StructureNode[];
  after: readonly StructureNode[];
  changes: StructureChangeSet;
  idMap: Readonly<Record<string, string>>;
}): AuditEntry {
  const { before, after, changes, idMap } = input;
  const events: AuditEvent[] = [];
  const event = (
    level: Level,
    id: string,
    name: string,
    field: string,
    previous: string | null,
    next: string | null,
  ): void => {
    events.push({ entity: level, objectId: id, objectName: name, field, previous, next });
  };
  const status = (s: StructureNode['status']): string => (s === 'ACTIVE' ? 'Activo' : 'Inactivo');

  for (const c of changes.created) {
    const id = idMap[c.tempId];
    if (!id) continue;
    event(c.level, id, c.name, 'Nombre', null, c.name.trim());
    event(c.level, id, c.name, 'Estado', null, status('ACTIVE'));
  }
  for (const r of changes.renamed) {
    const old = nodeById(before, r.id);
    const now = nodeById(after, r.id);
    if (old && now) event(now.level, now.id, now.name, 'Nombre', old.name, now.name);
  }
  for (const s of changes.statusChanges) {
    const old = nodeById(before, s.id);
    const now = nodeById(after, s.id);
    if (old && now)
      event(now.level, now.id, now.name, 'Estado', status(old.status), status(now.status));
  }

  const kinds = new Set<keyof typeof ACTION>();
  if (changes.created.length > 0) kinds.add('created');
  if (changes.renamed.length > 0) kinds.add('renamed');
  for (const s of changes.statusChanges)
    kinds.add(s.status === 'INACTIVE' ? 'inactivated' : 'reactivated');
  const only = kinds.size === 1 ? [...kinds][0] : undefined;
  return {
    id: input.id,
    timestamp: input.timestamp,
    actor: input.actor,
    action: ACTION[only ?? 'mixed'],
    events,
  };
}

export const entityLabel = (level: Level): string => LEVEL_LABELS[level];
