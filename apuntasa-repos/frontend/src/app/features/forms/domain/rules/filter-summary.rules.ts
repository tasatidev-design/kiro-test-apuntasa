import { ALL } from '../../../../shared/util/facets';
import type { FormFilterContext, FormFilters, Option } from '../models/form.model';

export interface FilterSummaryItem {
  readonly label: string;
  readonly value: string;
}

const labelOf = (
  contexts: readonly FormFilterContext[],
  pick: (c: FormFilterContext) => Option,
  id: string,
  all: string,
): string => (id === ALL ? all : (contexts.map(pick).find((o) => o.id === id)?.label ?? id));

const STATUS_LABELS = { ALL: 'Todos', ACTIVE: 'Activo', INACTIVE: 'Inactivo' } as const;

/** Filtros aplicados en texto legible, para el contexto del archivo exportado. */
export function describeFilters(
  filters: FormFilters,
  contexts: readonly FormFilterContext[],
): FilterSummaryItem[] {
  return [
    { label: 'Nombre de Formulario', value: filters.name.trim() || 'Todos' },
    { label: 'Negocio', value: labelOf(contexts, (c) => c.business, filters.businessId, 'Todos') },
    { label: 'Sede', value: labelOf(contexts, (c) => c.site, filters.siteId, 'Todas') },
    {
      label: 'Categoría',
      value: labelOf(contexts, (c) => c.category, filters.categoryId, 'Todas'),
    },
    { label: 'Proceso', value: labelOf(contexts, (c) => c.process, filters.processId, 'Todos') },
    { label: 'Equipo', value: labelOf(contexts, (c) => c.equipment, filters.equipmentId, 'Todos') },
    {
      label: 'Tipo de Formulario',
      value: labelOf(contexts, (c) => c.formType, filters.formTypeId, 'Todos'),
    },
    { label: 'Estado', value: STATUS_LABELS[filters.status] },
    { label: 'Actualizado por', value: filters.updatedBy.trim() || 'Todos' },
  ];
}
