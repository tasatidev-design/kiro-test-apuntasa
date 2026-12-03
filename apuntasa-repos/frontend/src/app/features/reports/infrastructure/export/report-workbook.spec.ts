import { strFromU8, unzipSync } from 'fflate';
import { REPORT_COLUMNS } from '../../domain/report-columns';
import { aRow } from '../../testing/fixtures';
import { buildReportWorkbook } from './report-workbook';

async function unzip(blob: Blob): Promise<Record<string, string>> {
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  return Object.fromEntries(Object.entries(files).map(([n, b]) => [n, strFromU8(b)]));
}

const filters = [
  { label: 'Fecha Desde', value: '01/09/2026' },
  { label: 'Negocio', value: 'HyAP' },
];

describe('buildReportWorkbook', () => {
  it('escribe las 11 columnas en el orden de la pantalla (8.4.2)', async () => {
    const files = await unzip(
      await buildReportWorkbook({ rows: [aRow()], filters, generatedAt: 'x' }),
    );
    const sheet = files['xl/worksheets/sheet1.xml'] ?? '';
    for (const column of REPORT_COLUMNS) expect(sheet).toContain(`>${column}<`);
    const order = REPORT_COLUMNS.map((c) => sheet.indexOf(`>${c}<`));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(REPORT_COLUMNS).toHaveLength(11);
  });

  it('conserva fecha dd/mm/aaaa, hora real y la precisión registrada (CA-CD-06-011)', async () => {
    const files = await unzip(
      await buildReportWorkbook({
        rows: [
          aRow({ date: '2026-09-08', time: '09:30', value: '3.50', decimals: 2, unit: 'bar' }),
        ],
        filters,
        generatedAt: 'x',
      }),
    );
    const sheet = files['xl/worksheets/sheet1.xml'] ?? '';
    expect(sheet).toContain('>08/09/2026<');
    expect(sheet).toContain('>09:30<');
    expect(sheet).toContain('<c r="J2" s="4"><v>3.50</v></c>');
    expect(sheet).toContain('>bar<');
  });

  it('los valores de texto quedan como texto y sin unidad', async () => {
    const files = await unzip(
      await buildReportWorkbook({
        rows: [aRow({ numeric: false, value: 'Sin novedad', unit: '', question: 'Observaciones' })],
        filters,
        generatedAt: 'x',
      }),
    );
    expect(files['xl/worksheets/sheet1.xml']).toContain('>Sin novedad<');
  });

  it('contiene todas las filas, no una página (CA-CD-06-010)', async () => {
    const many = Array.from({ length: 300 }, (_, i) => aRow({ question: `Q${i}` }));
    const files = await unzip(await buildReportWorkbook({ rows: many, filters, generatedAt: 'x' }));
    expect((files['xl/worksheets/sheet1.xml'] ?? '').match(/<row /g)).toHaveLength(301);
  });

  it('reparte en hojas sucesivas sin truncar cuando supera el máximo (CA-CD-06-012)', async () => {
    const data = Array.from({ length: 5 }, (_, i) => aRow({ question: `Q${i}` }));
    const files = await unzip(
      await buildReportWorkbook({ rows: data, filters, generatedAt: 'x', maxRowsPerSheet: 2 }),
    );
    expect(files['xl/workbook.xml']).toContain('name="Reportes"');
    expect(files['xl/workbook.xml']).toContain('name="Reportes 2"');
    expect(files['xl/workbook.xml']).toContain('name="Reportes 3"');
    const dataRows = [1, 2, 3].map(
      (n) => ((files[`xl/worksheets/sheet${n}.xml`] ?? '').match(/<row /g) ?? []).length - 1,
    );
    expect(dataRows).toEqual([2, 2, 1]);
    expect(dataRows.reduce((a, b) => a + b, 0)).toBe(5);
    for (const n of [1, 2, 3]) expect(files[`xl/worksheets/sheet${n}.xml`]).toContain('>Fecha<');
  });

  it('incluye la hoja Contexto con filtros aplicados, fecha de generación y total', async () => {
    const files = await unzip(
      await buildReportWorkbook({
        rows: [aRow(), aRow()],
        filters,
        generatedAt: '08/09/2026 12:30 (America/Lima)',
      }),
    );
    const context = files['xl/worksheets/sheet2.xml'] ?? '';
    expect(files['xl/workbook.xml']).toContain('name="Contexto"');
    expect(context).toContain('>Fecha de generación<');
    expect(context).toContain('>08/09/2026 12:30 (America/Lima)<');
    expect(context).toContain('>Fecha Desde<');
    expect(context).toContain('>HyAP<');
    expect(context).toContain('>Total de registros<');
    expect(context).toContain('>2<');
  });

  it('sin filas produce solo la cabecera y no falla', async () => {
    const files = await unzip(await buildReportWorkbook({ rows: [], filters, generatedAt: 'x' }));
    expect((files['xl/worksheets/sheet1.xml'] ?? '').match(/<row /g)).toHaveLength(1);
  });
});
