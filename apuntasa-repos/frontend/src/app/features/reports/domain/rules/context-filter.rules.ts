import {
  ALL,
  type ContextKey,
  type Option,
  type ReportContext,
  type ReportFilters,
} from '../models/report.model';

export type ContextSelection = Pick<ReportFilters, ContextKey>;

export interface ContextOptions {
  readonly businesses: readonly Option[];
  readonly sites: readonly Option[];
  readonly categories: readonly Option[];
  readonly processes: readonly Option[];
  readonly equipment: readonly Option[];
  readonly formTypes: readonly Option[];
}

export const ALL_CONTEXT: ContextSelection = {
  businessId: ALL,
  siteId: ALL,
  categoryId: ALL,
  processId: ALL,
  equipmentId: ALL,
  formTypeId: ALL,
};

const FIELDS: Record<ContextKey, (c: ReportContext) => Option> = {
  businessId: (c) => c.business,
  siteId: (c) => c.site,
  categoryId: (c) => c.category,
  processId: (c) => c.process,
  equipmentId: (c) => c.equipment,
  formTypeId: (c) => c.formType,
};

const matches = (
  context: ReportContext,
  selection: ContextSelection,
  except?: ContextKey,
): boolean =>
  (Object.keys(FIELDS) as ContextKey[]).every(
    (key) => key === except || selection[key] === ALL || FIELDS[key](context).id === selection[key],
  );

function distinct(contexts: readonly ReportContext[], key: ContextKey): Option[] {
  const byId = new Map<string, Option>();
  for (const context of contexts) {
    const option = FIELDS[key](context);
    byId.set(option.id, option);
  }
  return [...byId.values()].sort((a, b) => a.label.localeCompare(b.label, 'es'));
}

/**
 * Opciones de cada filtro limitadas a combinaciones válidas: cada lista se calcula con el resto
 * de las selecciones aplicadas, de modo que nunca se ofrece una combinación inexistente
 * (por ejemplo, una Sede ajena al Negocio elegido).
 */
export function optionsFor(
  contexts: readonly ReportContext[],
  selection: ContextSelection,
): ContextOptions {
  const available = (key: ContextKey): Option[] =>
    distinct(
      contexts.filter((c) => matches(c, selection, key)),
      key,
    );
  return {
    businesses: available('businessId'),
    sites: available('siteId'),
    categories: available('categoryId'),
    processes: available('processId'),
    equipment: available('equipmentId'),
    formTypes: available('formTypeId'),
  };
}

/**
 * Devuelve a «Todos» las selecciones que dejaron de ser coherentes tras un cambio. El filtro que
 * el usuario acaba de cambiar (`pinned`) prevalece; los demás se conservan en orden mientras
 * exista alguna combinación del alcance que los admita todos juntos.
 */
export function normalizeSelection(
  contexts: readonly ReportContext[],
  selection: ContextSelection,
  pinned?: ContextKey,
): ContextSelection {
  const keys = Object.keys(FIELDS) as ContextKey[];
  const order = pinned ? [pinned, ...keys.filter((k) => k !== pinned)] : keys;
  let kept: ContextSelection = { ...ALL_CONTEXT };
  for (const key of order) {
    const candidate = selection[key];
    if (candidate === ALL) continue;
    const trial = { ...kept, [key]: candidate };
    if (isWithinScope(contexts, trial)) kept = trial;
  }
  return kept;
}

/** `true` si alguna combinación del alcance cumple la selección (si no, está fuera de alcance). */
export function isWithinScope(
  contexts: readonly ReportContext[],
  selection: ContextSelection,
): boolean {
  return contexts.some((c) => matches(c, selection));
}
