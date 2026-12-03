import { strFromU8, unzipSync } from 'fflate';
import { aForm } from '../../testing/fixtures';
import { buildFormsWorkbook, FORM_EXPORT_COLUMNS } from './forms-workbook';

async function unzip(blob: Blob): Promise<Record<string, string>> {
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  return Object.fromEntries(Object.entries(files).map(([n, b]) => [n, strFromU8(b)]));
}

const filters = [
  { label: 'Negocio', value: 'HyAP' },
  { label: 'Estado', value: 'Activo' },
];

describe('buildFormsWorkbook', () => {
  it('escribe las columnas del inventario en orden', async () => {
    const files = await unzip(
      await buildFormsWorkbook({ forms: [aForm()], filters, generatedAt: 'x' }),
    );
    const sheet = files['xl/worksheets/sheet1.xml'] ?? '';
    const positions = FORM_EXPORT_COLUMNS.map((c) => sheet.indexOf(`>${c}<`));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it('une todas las Sedes del Formulario y escribe estado y fecha legibles', async () => {
    const files = await unzip(
      await buildFormsWorkbook({
        forms: [
          aForm({
            sites: [
              { id: 's1', label: 'Callao' },
              { id: 's2', label: 'Chimbote' },
            ],
            status: 'INACTIVE',
            updatedAt: '2026-09-08',
          }),
        ],
        filters,
        generatedAt: 'x',
      }),
    );
    const sheet = files['xl/worksheets/sheet1.xml'] ?? '';
    expect(sheet).toContain('>Callao, Chimbote<');
    expect(sheet).toContain('>Inactivo<');
    expect(sheet).toContain('>08/09/2026<');
  });

  it('contiene todos los Formularios recibidos, no una página', async () => {
    const many = Array.from({ length: 120 }, (_, i) => aForm({ id: `f${i}`, name: `F${i}` }));
    const files = await unzip(await buildFormsWorkbook({ forms: many, filters, generatedAt: 'x' }));
    expect((files['xl/worksheets/sheet1.xml'] ?? '').match(/<row /g)).toHaveLength(121);
  });

  it('la hoja Contexto recoge filtros, fecha de generación y total', async () => {
    const files = await unzip(
      await buildFormsWorkbook({
        forms: [aForm()],
        filters,
        generatedAt: '08/09/2026 10:15 (America/Lima)',
      }),
    );
    const context = files['xl/worksheets/sheet2.xml'] ?? '';
    expect(context).toContain('>Negocio<');
    expect(context).toContain('>HyAP<');
    expect(context).toContain('>08/09/2026 10:15 (America/Lima)<');
    expect(context).toContain('>Total de formularios<');
  });

  it('el texto con símbolos XML no rompe el archivo', async () => {
    const files = await unzip(
      await buildFormsWorkbook({
        forms: [aForm({ name: 'A & B <1>' })],
        filters,
        generatedAt: 'x',
      }),
    );
    expect(files['xl/worksheets/sheet1.xml']).toContain('A &amp; B &lt;1&gt;');
  });
});
