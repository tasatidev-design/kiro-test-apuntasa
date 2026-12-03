import {
  ALL,
  facetNormalize,
  facetOptions,
  type FacetAccessors,
  type FacetOption,
} from '../../../../shared/util/facets';
import type { EquipmentRef } from '../models/form.model';
import type { FormDraft } from '../models/form-draft.model';
import { distinguishEquipment } from './form-filter.rules';

export type CascadeKey = 'businessId' | 'categoryId' | 'processId' | 'equipmentId';
type Selection = Readonly<Record<CascadeKey, string>>;

const ACCESSORS: FacetAccessors<EquipmentRef, CascadeKey> = {
  businessId: (r) => r.business,
  categoryId: (r) => r.category,
  processId: (r) => r.process,
  equipmentId: (r) => r.equipment,
};

/** El borrador usa `''` para «sin elegir»; las facetas usan `ALL`. */
const toFacets = (s: Selection): Selection => ({
  businessId: s.businessId || ALL,
  categoryId: s.categoryId || ALL,
  processId: s.processId || ALL,
  equipmentId: s.equipmentId || ALL,
});
const fromFacets = (s: Selection): Selection => ({
  businessId: s.businessId === ALL ? '' : s.businessId,
  categoryId: s.categoryId === ALL ? '' : s.categoryId,
  processId: s.processId === ALL ? '' : s.processId,
  equipmentId: s.equipmentId === ALL ? '' : s.equipmentId,
});

export interface CascadeOptions {
  readonly businesses: readonly FacetOption[];
  readonly categories: readonly FacetOption[];
  readonly processes: readonly FacetOption[];
  readonly equipment: readonly FacetOption[];
}

type CascadeSelection = Pick<FormDraft, CascadeKey>;

/** Cada selector solo ofrece relaciones existentes dadas las demás elecciones (FP-01 paso 4). */
export function cascadeOptions(
  refs: readonly EquipmentRef[],
  selection: CascadeSelection,
): CascadeOptions {
  const o = facetOptions(refs, toFacets(selection), ACCESSORS);
  return {
    businesses: o.businessId,
    categories: o.categoryId,
    processes: o.processId,
    equipment: distinguishEquipment(refs, o.equipmentId),
  };
}

/** Aplica una elección; lo que deja de ser coherente vuelve a «sin elegir». */
export function selectCascade(
  refs: readonly EquipmentRef[],
  draft: FormDraft,
  key: CascadeKey,
  value: string,
): FormDraft {
  const next = facetNormalize(
    refs,
    toFacets({ ...selection(draft), [key]: value || ALL }),
    ACCESSORS,
    key,
  );
  const plain = fromFacets(next);
  // Otro Negocio tiene otras Sedes: las aplicaciones elegidas ya no son válidas.
  const siteIds = plain.businessId === draft.businessId ? draft.siteIds : [];
  return { ...draft, ...plain, siteIds };
}

const selection = (d: FormDraft): Selection => ({
  businessId: d.businessId,
  categoryId: d.categoryId,
  processId: d.processId,
  equipmentId: d.equipmentId,
});
