import { strFromU8, unzipSync } from 'fflate';
import { buildXlsx, columnLetter, escapeXml, safeSheetName, XLSX_MIME } from './xlsx-writer';

async function open(sheets: Parameters<typeof buildXlsx>[0]): Promise<Record<string, string>> {
  const blob = await buildXlsx(sheets);
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  return Object.fromEntries(Object.entries(files).map(([name, bytes]) => [name, strFromU8(bytes)]));
}

describe('xlsx-writer', () => {
  it('genera un paquete OOXML válido con sus partes obligatorias y el tipo MIME de XLSX', async () => {
    const blob = await buildXlsx([{ name: 'Reportes', header: ['A'], rows: [['x']] }]);
    expect(blob.type).toBe(XLSX_MIME);
    const files = await open([{ name: 'Reportes', header: ['A'], rows: [['x']] }]);
    expect(Object.keys(files).sort()).toEqual([
      '[Content_Types].xml',
      '_rels/.rels',
      'xl/_rels/workbook.xml.rels',
      'xl/styles.xml',
      'xl/workbook.xml',
      'xl/worksheets/sheet1.xml',
    ]);
  });

  it('el ZIP comienza con la firma PK', async () => {
    const blob = await buildXlsx([{ name: 'Reportes', header: ['A'], rows: [] }]);
    const head = new Uint8Array(await blob.arrayBuffer()).slice(0, 2);
    expect(Array.from(head)).toEqual([0x50, 0x4b]);
  });

  it('escribe cabecera y filas en el orden de las columnas', async () => {
    const files = await open([
      { name: 'Reportes', header: ['Fecha', 'Valor'], rows: [['08/09/2026', 'ok']] },
    ]);
    const xml = files['xl/worksheets/sheet1.xml'] ?? '';
    expect(xml).toContain('<c r="A1" t="inlineStr" s="1">');
    expect(xml).toContain('>Fecha<');
    expect(xml).toContain('<c r="A2" t="inlineStr"><is><t xml:space="preserve">08/09/2026</t>');
    expect(xml).toContain('<dimension ref="A1:B2"/>');
  });

  it('conserva la precisión registrada: el número se escribe tal cual y con su formato de decimales (CA-CD-06-011)', async () => {
    const files = await open([
      {
        name: 'Reportes',
        header: ['Valor'],
        rows: [
          [{ number: '3.50', decimals: 2 }],
          [{ number: '28', decimals: 0 }],
          [{ number: '0', decimals: 1 }],
        ],
      },
    ]);
    const xml = files['xl/worksheets/sheet1.xml'] ?? '';
    expect(xml).toContain('<c r="A2" s="4"><v>3.50</v></c>');
    expect(xml).toContain('<c r="A3" s="2"><v>28</v></c>');
    expect(xml).toContain('<c r="A4" s="3"><v>0</v></c>');
    expect(files['xl/styles.xml']).toContain('formatCode="0.00"');
  });

  it('el texto nunca se interpreta como fórmula ni rompe el XML', async () => {
    const files = await open([
      {
        name: 'Reportes',
        header: ['Texto'],
        rows: [['=SUMA(A1:A2)'], ['<b>&"x"</b>'], ['con\u0001control']],
      },
    ]);
    const xml = files['xl/worksheets/sheet1.xml'] ?? '';
    expect(xml).toContain('t="inlineStr"><is><t xml:space="preserve">=SUMA(A1:A2)</t>');
    expect(xml).not.toContain('<f>');
    expect(xml).toContain('&lt;b&gt;&amp;&quot;x&quot;&lt;/b&gt;');
    expect(xml).not.toContain('\u0001');
  });

  it('admite varias hojas con sus nombres y relaciones', async () => {
    const files = await open([
      { name: 'Reportes', header: ['A'], rows: [] },
      { name: 'Reportes 2', header: ['A'], rows: [] },
      { name: 'Contexto', header: ['Dato'], rows: [] },
    ]);
    const workbook = files['xl/workbook.xml'] ?? '';
    expect(workbook).toContain('name="Reportes"');
    expect(workbook).toContain('name="Reportes 2"');
    expect(workbook).toContain('name="Contexto"');
    expect(files['xl/worksheets/sheet3.xml']).toBeDefined();
    expect(files['xl/_rels/workbook.xml.rels']).toContain('Id="rId4"');
  });

  it('calcula letras de columna y nombres de hoja seguros', () => {
    expect([0, 25, 26, 27, 701, 702].map(columnLetter)).toEqual([
      'A',
      'Z',
      'AA',
      'AB',
      'ZZ',
      'AAA',
    ]);
    expect(safeSheetName('A/B:C?*[x]')).toBe('A B C   x');
    expect(safeSheetName('x'.repeat(40))).toHaveLength(31);
    expect(safeSheetName('   ')).toBe('Hoja');
    expect(escapeXml('<&>')).toBe('&lt;&amp;&gt;');
  });
});
