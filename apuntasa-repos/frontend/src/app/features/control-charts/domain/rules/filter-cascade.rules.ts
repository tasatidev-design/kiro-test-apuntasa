import type {
  BusinessNode,
  CategoryNode,
  ChartFilters,
  ContextOption,
  OperationalCatalog,
  ProcessNode,
} from '../models/control-chart.model';

export interface FilterOptions {
  readonly businesses: readonly ContextOption[];
  readonly sites: readonly ContextOption[];
  readonly categories: readonly ContextOption[];
  readonly processes: readonly ContextOption[];
  readonly equipment: readonly ContextOption[];
  readonly formTypes: readonly ContextOption[];
}

export type CascadeKey = 'businessId' | 'categoryId' | 'processId';

const EMPTY: readonly ContextOption[] = [];

function findBusiness(catalog: OperationalCatalog, id: string): BusinessNode | undefined {
  return catalog.businesses.find((b) => b.id === id);
}

function findCategory(business: BusinessNode | undefined, id: string): CategoryNode | undefined {
  return business?.categories.find((c) => c.id === id);
}

function findProcess(category: CategoryNode | undefined, id: string): ProcessNode | undefined {
  return category?.processes.find((p) => p.id === id);
}

/** Opciones disponibles de cada filtro según la selección actual. */
export function optionsFor(catalog: OperationalCatalog, filters: ChartFilters): FilterOptions {
  const business = findBusiness(catalog, filters.businessId);
  const category = findCategory(business, filters.categoryId);
  const process = findProcess(category, filters.processId);
  return {
    businesses: catalog.businesses,
    sites: business?.sites ?? EMPTY,
    categories: business?.categories ?? EMPTY,
    processes: category?.processes ?? EMPTY,
    equipment: process?.equipment ?? EMPTY,
    formTypes: catalog.formTypes,
  };
}

function firstId(options: readonly ContextOption[], keep: string): string {
  return options.some((o) => o.id === keep) ? keep : (options[0]?.id ?? '');
}

/**
 * Reajusta los filtros dependientes tras un cambio. Negocio determina Sedes y Categorías;
 * Categoría determina Procesos; Proceso determina Equipos. La Sede NO es padre de la Categoría.
 */
export function normalizeFilters(catalog: OperationalCatalog, filters: ChartFilters): ChartFilters {
  const businessId = firstId(catalog.businesses, filters.businessId);
  let next: ChartFilters = { ...filters, businessId };
  const opts = optionsFor(catalog, next);
  next = { ...next, siteId: firstId(opts.sites, next.siteId) };
  next = { ...next, categoryId: firstId(opts.categories, next.categoryId) };
  const opts2 = optionsFor(catalog, next);
  next = { ...next, processId: firstId(opts2.processes, next.processId) };
  const opts3 = optionsFor(catalog, next);
  next = { ...next, equipmentId: firstId(opts3.equipment, next.equipmentId) };
  return { ...next, formTypeId: firstId(catalog.formTypes, next.formTypeId) };
}

/** Texto de contexto para chips y detalle: `Negocio · Sede · Proceso · Equipo · Tipo`. */
export function contextLabel(catalog: OperationalCatalog, filters: ChartFilters): string {
  const o = optionsFor(catalog, filters);
  const label = (list: readonly ContextOption[], id: string): string =>
    list.find((x) => x.id === id)?.label ?? '';
  return [
    label(o.businesses, filters.businessId),
    label(o.sites, filters.siteId),
    label(o.processes, filters.processId),
    label(o.equipment, filters.equipmentId),
    label(o.formTypes, filters.formTypeId),
  ]
    .filter(Boolean)
    .join(' · ');
}
