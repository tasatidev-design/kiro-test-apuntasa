/**
 * Filtros dependientes por «facetas»: cada lista se calcula con el resto de las selecciones
 * aplicadas, de modo que nunca se ofrece una combinación inexistente. Genérico sobre el tipo de
 * elemento (una fila del alcance) y las claves de filtro.
 */

/** Valor que significa «sin restricción» (Todos / Todas). */
export const ALL = 'ALL';

export interface FacetOption {
  readonly id: string;
  readonly label: string;
}

export type FacetAccessors<C, K extends string> = Readonly<Record<K, (item: C) => FacetOption>>;
export type FacetSelection<K extends string> = Readonly<Record<K, string>>;

const keysOf = <C, K extends string>(accessors: FacetAccessors<C, K>): K[] =>
  Object.keys(accessors) as K[];

function matches<C, K extends string>(
  item: C,
  selection: FacetSelection<K>,
  accessors: FacetAccessors<C, K>,
  except?: K,
): boolean {
  return keysOf(accessors).every(
    (key) => key === except || selection[key] === ALL || accessors[key](item).id === selection[key],
  );
}

/** Opciones de cada faceta limitadas por las demás selecciones, ordenadas por etiqueta. */
export function facetOptions<C, K extends string>(
  items: readonly C[],
  selection: FacetSelection<K>,
  accessors: FacetAccessors<C, K>,
): Record<K, FacetOption[]> {
  const result = {} as Record<K, FacetOption[]>;
  for (const key of keysOf(accessors)) {
    const byId = new Map<string, FacetOption>();
    for (const item of items) {
      if (matches(item, selection, accessors, key)) {
        const option = accessors[key](item);
        byId.set(option.id, option);
      }
    }
    result[key] = [...byId.values()].sort((a, b) => a.label.localeCompare(b.label, 'es'));
  }
  return result;
}

/** `true` si alguna fila del alcance cumple la selección completa. */
export function facetWithinScope<C, K extends string>(
  items: readonly C[],
  selection: FacetSelection<K>,
  accessors: FacetAccessors<C, K>,
): boolean {
  return items.some((item) => matches(item, selection, accessors));
}

/**
 * Devuelve a «Todos» lo que dejó de ser coherente tras un cambio. La faceta cambiada por el
 * usuario (`pinned`) prevalece; las demás se conservan en orden mientras exista una fila que las
 * admita todas juntas.
 */
export function facetNormalize<C, K extends string>(
  items: readonly C[],
  selection: FacetSelection<K>,
  accessors: FacetAccessors<C, K>,
  pinned?: K,
): Record<K, string> {
  const keys = keysOf(accessors);
  const order = pinned ? [pinned, ...keys.filter((k) => k !== pinned)] : keys;
  const kept = Object.fromEntries(keys.map((k) => [k, ALL])) as Record<K, string>;
  for (const key of order) {
    const candidate = selection[key];
    if (candidate === ALL) continue;
    const trial = { ...kept, [key]: candidate };
    if (facetWithinScope(items, trial, accessors)) kept[key] = candidate;
  }
  return kept;
}
