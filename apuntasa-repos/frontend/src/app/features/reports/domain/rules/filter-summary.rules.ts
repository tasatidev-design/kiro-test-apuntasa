import { ALL, type ReportContext, type ReportFilters } from '../models/report.model';
import { formatIsoDate } from '../../../../shared/util/format';

export interface FilterSummaryItem {
  readonly label: string;
  readonly value: string;
}

const labelOf = (
  contexts: readonly ReportContext[],
  pick: (c: ReportContext) => { id: string; label: string },
  id: string,
  all: string,
): string => (id === ALL ? all : (contexts.map(pick).find((o) => o.id === id)?.label ?? id));

/** Filtros aplicados en texto legible, para el contexto del archivo exportado (8.4.2). */
export function describeFilters(
  filters: ReportFilters,
  contexts: readonly ReportContext[],
): FilterSummaryItem[] {
  return [
    { label: 'Fecha Desde', value: formatIsoDate(filters.dateFrom) },
    { label: 'Fecha Hasta', value: formatIsoDate(filters.dateTo) },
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
  ];
}
