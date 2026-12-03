import type {
  CatalogFilters,
  CatalogOptions,
  CatalogRow,
  Level,
  Option,
  StructureNode,
} from '../models/services.model';
import { LEVELS } from '../models/services.model';
import { ancestorsOf, childrenOf, effectiveStatus } from './structure.rules';

export const EMPTY_CATALOG_FILTERS: CatalogFilters = {
  businessIds: [],
  categoryIds: [],
  processIds: [],
  equipmentIds: [],
  formTypeIds: [],
};

const asOption = (n: StructureNode): Option => ({ id: n.id, label: n.name });
const byLabel = (a: Option, b: Option): number => a.label.localeCompare(b.label, 'es');

/** Tipos de Formulario existentes por Equipo (derivados de los Formularios configurados, RN-037). */
export type FormTypesByEquipment = Readonly<Record<string, readonly Option[]>>;

/**
 * Relaciones existentes: una fila por cadena hasta su último elemento y, en Equipo, una por Tipo
 * presentado. No genera combinaciones entre elementos no relacionados ni relaciona Proceso con
 * Tipo (RN-036).
 */
export function buildCatalogRows(
  nodes: readonly StructureNode[],
  formTypes: FormTypesByEquipment,
): CatalogRow[] {
  const rows: CatalogRow[] = [];
  const chain = (leaf: StructureNode): Partial<Record<Level, StructureNode>> => {
    const byLevel: Partial<Record<Level, StructureNode>> = { [leaf.level]: leaf };
    for (const a of ancestorsOf(nodes, leaf.id)) byLevel[a.level] = a;
    return byLevel;
  };
  for (const leaf of nodes) {
    if (leaf.level !== 'EQUIPMENT' && childrenOf(nodes, leaf.id).length > 0) continue;
    const c = chain(leaf);
    const business = c.BUSINESS;
    if (!business) continue;
    const status = effectiveStatus(nodes, leaf.id);
    const types = leaf.level === 'EQUIPMENT' ? (formTypes[leaf.id] ?? []) : [];
    const base = {
      business: asOption(business),
      category: c.CATEGORY ? asOption(c.CATEGORY) : null,
      process: c.PROCESS ? asOption(c.PROCESS) : null,
      equipment: c.EQUIPMENT ? asOption(c.EQUIPMENT) : null,
      status,
    };
    if (types.length === 0) rows.push({ ...base, key: `${leaf.id}|-`, formType: null });
    else for (const t of types) rows.push({ ...base, key: `${leaf.id}|${t.id}`, formType: t });
  }
  const label = (o: Option | null): string => o?.label ?? '';
  return rows.sort(
    (a, b) =>
      label(a.business).localeCompare(label(b.business), 'es') ||
      label(a.category).localeCompare(label(b.category), 'es') ||
      label(a.process).localeCompare(label(b.process), 'es') ||
      label(a.equipment).localeCompare(label(b.equipment), 'es') ||
      label(a.formType).localeCompare(label(b.formType), 'es'),
  );
}

/**
 * Dentro de un mismo filtro basta cualquiera de los valores; entre filtros se exigen todos.
 * Un filtro sin selección no restringe (CA-BC01-08-007).
 */
export function filterCatalogRows(
  rows: readonly CatalogRow[],
  filters: CatalogFilters,
): CatalogRow[] {
  const pass = (selected: readonly string[], option: Option | null): boolean =>
    selected.length === 0 || (option !== null && selected.includes(option.id));
  return rows.filter(
    (r) =>
      pass(filters.businessIds, r.business) &&
      pass(filters.categoryIds, r.category) &&
      pass(filters.processIds, r.process) &&
      pass(filters.equipmentIds, r.equipment) &&
      pass(filters.formTypeIds, r.formType),
  );
}

export const hasCatalogFilters = (filters: CatalogFilters): boolean =>
  Object.values(filters).some((ids) => ids.length > 0);

/**
 * Etiquetas de las opciones. Dos elementos con el mismo nombre (p. ej. «Equipo 01») se distinguen
 * añadiendo sus ancestros, del más cercano al más lejano, hasta que dejen de coincidir.
 */
function labelled(nodes: readonly StructureNode[], level: Level): Option[] {
  const ofLevel = nodes.filter((n) => n.level === level);
  const names = new Map<string, number>();
  for (const n of ofLevel) names.set(n.name, (names.get(n.name) ?? 0) + 1);
  const path = (n: StructureNode, depth: number): string =>
    [
      n.name,
      ...ancestorsOf(nodes, n.id)
        .slice(0, depth)
        .map((a) => a.name),
    ].join(' · ');
  const options = ofLevel.map((n) => ({ node: n, depth: (names.get(n.name) ?? 0) > 1 ? 1 : 0 }));
  const maxDepth = LEVELS.length - 1;
  for (let guard = 0; guard < maxDepth; guard++) {
    const seen = new Map<string, number>();
    for (const o of options)
      seen.set(path(o.node, o.depth), (seen.get(path(o.node, o.depth)) ?? 0) + 1);
    let changed = false;
    for (const o of options) {
      if ((seen.get(path(o.node, o.depth)) ?? 0) > 1 && o.depth < maxDepth) {
        o.depth += 1;
        changed = true;
      }
    }
    if (!changed) break;
  }
  return options.map((o) => ({ id: o.node.id, label: path(o.node, o.depth) })).sort(byLabel);
}

export function buildCatalogOptions(
  nodes: readonly StructureNode[],
  formTypes: readonly Option[],
): CatalogOptions {
  return {
    businesses: labelled(nodes, 'BUSINESS'),
    categories: labelled(nodes, 'CATEGORY'),
    processes: labelled(nodes, 'PROCESS'),
    equipment: labelled(nodes, 'EQUIPMENT'),
    formTypes: [...formTypes],
  };
}
