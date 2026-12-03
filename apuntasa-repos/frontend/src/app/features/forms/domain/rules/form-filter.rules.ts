import {
  ALL,
  facetNormalize,
  facetOptions,
  facetWithinScope,
  type FacetAccessors,
  type FacetOption,
} from '../../../../shared/util/facets';
import type { FormFilterContext, FormFilters, FormSummary, Option } from '../models/form.model';

export type FormContextKey =
  'businessId' | 'siteId' | 'categoryId' | 'processId' | 'equipmentId' | 'formTypeId';

export type ContextSelection = Readonly<Record<FormContextKey, string>>;

export interface FormContextOptions {
  readonly businesses: readonly FacetOption[];
  readonly sites: readonly FacetOption[];
  readonly categories: readonly FacetOption[];
  readonly processes: readonly FacetOption[];
  readonly equipment: readonly FacetOption[];
  readonly formTypes: readonly FacetOption[];
}

export const ALL_CONTEXT: ContextSelection = {
  businessId: ALL,
  siteId: ALL,
  categoryId: ALL,
  processId: ALL,
  equipmentId: ALL,
  formTypeId: ALL,
};

const ACCESSORS: FacetAccessors<FormFilterContext, FormContextKey> = {
  businessId: (c) => c.business,
  siteId: (c) => c.site,
  categoryId: (c) => c.category,
  processId: (c) => c.process,
  equipmentId: (c) => c.equipment,
  formTypeId: (c) => c.formType,
};

/** Opciones de cada filtro limitadas a combinaciones válidas del alcance. */
export function optionsFor(
  contexts: readonly FormFilterContext[],
  selection: ContextSelection,
): FormContextOptions {
  const o = facetOptions(contexts, selection, ACCESSORS);
  o.equipmentId = distinguishEquipment(contexts, o.equipmentId);
  return {
    businesses: o.businessId,
    sites: o.siteId,
    categories: o.categoryId,
    processes: o.processId,
    equipment: o.equipmentId,
    formTypes: o.formTypeId,
  };
}

/**
 * Dos Equipos pueden llamarse igual en Procesos distintos («Equipo 01»). Cuando sus nombres
 * coinciden dentro de la lista, se les añade el Proceso para poder distinguirlos.
 */
export function distinguishEquipment(
  contexts: readonly { readonly equipment: Option; readonly process: Option }[],
  options: readonly FacetOption[],
): FacetOption[] {
  const counts = new Map<string, number>();
  for (const o of options) counts.set(o.label, (counts.get(o.label) ?? 0) + 1);
  return options
    .map((o) => {
      if ((counts.get(o.label) ?? 0) < 2) return o;
      const process = contexts.find((c) => c.equipment.id === o.id)?.process.label;
      return process ? { ...o, label: `${o.label} · ${process}` } : o;
    })
    .sort((a, b) => a.label.localeCompare(b.label, 'es'));
}
/** Devuelve a «Todos» lo que dejó de ser coherente; prevalece el filtro cambiado. */
export function normalizeSelection(
  contexts: readonly FormFilterContext[],
  selection: ContextSelection,
  pinned?: FormContextKey,
): ContextSelection {
  return facetNormalize(contexts, selection, ACCESSORS, pinned);
}

/** `true` si alguna combinación del alcance cumple la selección. */
export function isWithinScope(
  contexts: readonly FormFilterContext[],
  selection: ContextSelection,
): boolean {
  return facetWithinScope(contexts, selection, ACCESSORS);
}

/** Texto sin mayúsculas ni tildes, para buscar por nombre o usuario. */
export const normalizeText = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

/** `true` si el Formulario cumple todos los filtros. Una Sede aplicada cualquiera basta para el filtro de Sede. */
export function matchesFilters(form: FormSummary, filters: FormFilters): boolean {
  const name = normalizeText(filters.name);
  const updatedBy = normalizeText(filters.updatedBy);
  if (name && !normalizeText(form.name).includes(name)) return false;
  if (updatedBy && !normalizeText(form.updatedBy).includes(updatedBy)) return false;
  if (filters.status !== 'ALL' && form.status !== filters.status) return false;
  if (filters.businessId !== ALL && form.business.id !== filters.businessId) return false;
  if (filters.siteId !== ALL && !form.sites.some((s) => s.id === filters.siteId)) return false;
  if (filters.categoryId !== ALL && form.category.id !== filters.categoryId) return false;
  if (filters.processId !== ALL && form.process.id !== filters.processId) return false;
  if (filters.equipmentId !== ALL && form.equipment.id !== filters.equipmentId) return false;
  if (filters.formTypeId !== ALL && form.formType.id !== filters.formTypeId) return false;
  return true;
}
