import { REPORT_COLUMNS } from '../../domain/report-columns';
import type { ReportRow } from '../../domain/models/report.model';
import { partitionSheets, sheetName } from '../../domain/rules/export-sheets.rules';
import type { FilterSummaryItem } from '../../domain/rules/filter-summary.rules';
import { formatIsoDate } from '../../../../shared/util/format';
import {
  buildXlsx,
  type Cell,
  type NumberStyle,
  type SheetSpec,
} from '../../../../core/files/xlsx-writer';

const WIDTHS = [12, 8, 12, 14, 14, 20, 18, 20, 26, 14, 10];

const toCells = (row: ReportRow): Cell[] => [
  formatIsoDate(row.date),
  row.time,
  row.business,
  row.site,
  row.category,
  row.process,
  row.equipment,
  row.formType,
  row.question,
  // Numéricas como número real con su formato de decimales; texto y selección como texto.
  row.numeric
    ? { number: row.value, decimals: Math.min(row.decimals, 2) as NumberStyle }
    : row.value,
  row.unit,
];

export interface WorkbookInput {
  readonly rows: readonly ReportRow[];
  readonly filters: readonly FilterSummaryItem[];
  /** Texto de fecha y hora de generación (America/Lima). */
  readonly generatedAt: string;
  /** Solo para pruebas: reduce el máximo de filas por hoja. */
  readonly maxRowsPerSheet?: number;
}

/**
 * Libro del reporte: una o más hojas de datos con las mismas columnas (partidas sin truncar) y
 * una hoja «Contexto» con los filtros aplicados y la fecha de generación (8.4.2).
 */
export function buildReportWorkbook(input: WorkbookInput): Promise<Blob> {
  const slices = partitionSheets(input.rows.length, input.maxRowsPerSheet);
  const dataSheets: SheetSpec[] = slices.map((slice, index) => ({
    name: sheetName(index),
    header: REPORT_COLUMNS,
    widths: WIDTHS,
    rows: input.rows.slice(slice.start, slice.start + slice.count).map(toCells),
  }));
  const context: SheetSpec = {
    name: 'Contexto',
    header: ['Dato', 'Valor'],
    widths: [26, 40],
    rows: [
      ['Reporte', 'NOVA APUNTASA · Descarga de Reportes'],
      ['Fecha de generación', input.generatedAt],
      ...input.filters.map((f): Cell[] => [f.label, f.value]),
      ['Total de registros', String(input.rows.length)],
      ['Hojas de datos', String(dataSheets.length)],
    ],
  };
  return buildXlsx([...dataSheets, context]);
}
