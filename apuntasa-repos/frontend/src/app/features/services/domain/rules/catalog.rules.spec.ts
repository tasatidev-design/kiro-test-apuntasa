import { aNode, aStructure } from '../../testing/fixtures';
import {
  buildCatalogOptions,
  buildCatalogRows,
  EMPTY_CATALOG_FILTERS,
  filterCatalogRows,
  hasCatalogFilters,
} from './catalog.rules';

const CTP = { id: 'CTP', label: 'CTP' };
const CTQ = { id: 'CTQ', label: 'CTQ' };
const types = { 'equ-1': [CTP, CTQ] };

describe('catalog.rules', () => {
  describe('relaciones existentes', () => {
    it('una fila por cadena hasta su último elemento; Equipo se repite por Tipo', () => {
      const rows = buildCatalogRows(aStructure(), types);
      expect(
        rows.map((r) => [r.business.label, r.equipment?.label ?? '—', r.formType?.label ?? '—']),
      ).toEqual([
        ['Congelado', '—', '—'],
        ['HyAP', 'Secador 01', 'CTP'],
        ['HyAP', 'Secador 01', 'CTQ'],
        ['Omega', 'Equipo Omega 01', '—'],
      ]);
    });

    it('un Negocio sin descendientes aparece con los niveles inferiores vacíos', () => {
      const row = buildCatalogRows(aStructure(), {}).find((r) => r.business.label === 'Congelado');
      expect(row).toMatchObject({ category: null, process: null, equipment: null, formType: null });
    });

    it('no relaciona Proceso con Tipo: el Tipo solo acompaña al Equipo (RN-036)', () => {
      const rows = buildCatalogRows(aStructure(), types);
      expect(rows.filter((r) => r.formType && !r.equipment)).toEqual([]);
    });

    it('distingue un elemento inactivo de uno no efectivo por su padre', () => {
      const nodes = aStructure().map((n) =>
        n.id === 'cat-1' ? { ...n, status: 'INACTIVE' as const } : n,
      );
      const hyap = buildCatalogRows(nodes, {}).find((r) => r.business.label === 'HyAP');
      expect(hyap?.status).toBe('NOT_EFFECTIVE');
      const category = buildCatalogRows(
        nodes.filter((n) => !['pro-1', 'equ-1'].includes(n.id)),
        {},
      ).find((r) => r.category?.label === 'Harina');
      expect(category?.status).toBe('INACTIVE');
    });
  });

  describe('filtros de selección múltiple (CA-BC01-08-007)', () => {
    const rows = buildCatalogRows(aStructure(), types);
    const run = (partial: Partial<typeof EMPTY_CATALOG_FILTERS>) =>
      filterCatalogRows(rows, { ...EMPTY_CATALOG_FILTERS, ...partial }).map(
        (r) => `${r.business.label}/${r.formType?.label ?? '-'}`,
      );

    it('sin selección no restringe', () => {
      expect(run({})).toHaveLength(4);
      expect(hasCatalogFilters(EMPTY_CATALOG_FILTERS)).toBe(false);
    });

    it('dentro de un filtro basta cualquiera de los valores', () => {
      expect(run({ businessIds: ['neg-1', 'neg-3'] })).toEqual([
        'Congelado/-',
        'HyAP/CTP',
        'HyAP/CTQ',
      ]);
    });

    it('entre filtros se exigen todos', () => {
      expect(run({ businessIds: ['neg-1', 'neg-2'], formTypeIds: ['CTQ'] })).toEqual(['HyAP/CTQ']);
    });

    it('filtrar por un nivel excluye las cadenas que no llegan a él', () => {
      expect(run({ equipmentIds: ['equ-1', 'equ-2'] })).toEqual([
        'HyAP/CTP',
        'HyAP/CTQ',
        'Omega/-',
      ]);
    });

    it('filtros sin coincidencias dejan el conjunto vacío, sin generar relaciones', () => {
      expect(run({ businessIds: ['neg-3'], formTypeIds: ['CTP'] })).toEqual([]);
    });
  });

  describe('opciones', () => {
    it('el catálogo transversal de Tipos se ofrece completo, sin exigir Proceso (CA-005)', () => {
      const o = buildCatalogOptions(aStructure(), [CTP, CTQ]);
      expect(o.formTypes).toEqual([CTP, CTQ]);
      expect(o.businesses.map((b) => b.label)).toEqual(['Congelado', 'HyAP', 'Omega']);
    });

    it('dos elementos con el mismo nombre se distinguen con sus ancestros', () => {
      const nodes = [
        ...aStructure(),
        aNode({ id: 'pro-3', level: 'PROCESS', name: 'PAMA', parentId: 'cat-1' }),
        aNode({ id: 'equ-a', level: 'EQUIPMENT', name: 'Equipo 01', parentId: 'pro-3' }),
        aNode({ id: 'equ-b', level: 'EQUIPMENT', name: 'Equipo 01', parentId: 'pro-1' }),
      ];
      const labels = buildCatalogOptions(nodes, []).equipment.map((e) => e.label);
      expect(labels).toContain('Equipo 01 · PAMA');
      expect(labels).toContain('Equipo 01 · Secado');
      expect(labels).toContain('Secador 01');
    });
  });
});
