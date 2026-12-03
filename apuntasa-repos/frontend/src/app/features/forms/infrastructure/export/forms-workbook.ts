import { buildXlsx, type Cell, type SheetSpec } from '../../../../core/files/xlsx-writer';
import { formatIsoDate } from '../../../../shared/util/format';
import type { FormSummary } from '../../domain/models/form.model';
import type { FilterSummaryItem } from '../../domain/rules/filter-summary.rules';

export const FORM_EXPORT_COLUMNS = [
  'Nombre',
  'Negocio',
  'Sedes',
  'Categoría',
  'Proceso',
  'Equipo',
  'Tipo de Formulario',
  'Estado',
  'Actualizado por',
  'Fecha de actualización',
] as const;

const WIDTHS = [34, 12, 24, 14, 26, 20, 18, 10, 18, 20];
const STATUS_TEXT = { ACTIVE: 'Activo', INACTIVE: 'Inactivo' } as const;

const toCells = (form: FormSummary): Cell[] => [
  form.name,
  form.business.label,
  form.sites.map((s) => s.label).join(', '),
  form.category.label,
  form.process.label,
  form.equipment.label,
  form.formType.label,
  STATUS_TEXT[form.status],
  form.updatedBy,
  formatIsoDate(form.updatedAt),
];

export interface FormsWorkbookInput {
  readonly forms: readonly FormSummary[];
  readonly filters: readonly FilterSummaryItem[];
  /** Texto de fecha y hora de generación (America/Lima). */
  readonly generatedAt: string;
}

/** Libro del inventario: hoja «Formularios» y hoja «Contexto» con los filtros aplicados. */
export function buildFormsWorkbook(input: FormsWorkbookInput): Promise<Blob> {
  const data: SheetSpec = {
    name: 'Formularios',
    header: FORM_EXPORT_COLUMNS,
    widths: WIDTHS,
    rows: input.forms.map(toCells),
  };
  const context: SheetSpec = {
    name: 'Contexto',
    header: ['Dato', 'Valor'],
    widths: [26, 40],
    rows: [
      ['Reporte', 'NOVA APUNTASA · Gestión de Formularios'],
      ['Fecha de generación', input.generatedAt],
      ...input.filters.map((f): Cell[] => [f.label, f.value]),
      ['Total de formularios', String(input.forms.length)],
    ],
  };
  return buildXlsx([data, context]);
}
