import type { ChartFilters } from '../models/control-chart.model';
import { aCatalog } from '../../testing/fixtures';
import { contextLabel, normalizeFilters, optionsFor } from './filter-cascade.rules';

const catalog = aCatalog();
const base: ChartFilters = {
  businessId: 'b1',
  siteId: 's2',
  categoryId: 'c2',
  processId: 'p3',
  equipmentId: 'e4',
  formTypeId: 'CTQ',
  dateFrom: '2026-04-11',
  dateTo: '2026-04-12',
};

describe('filter-cascade.rules', () => {
  it('ofrece Sedes y Categorías del Negocio; la Sede no es padre de la Categoría', () => {
    const o = optionsFor(catalog, base);
    expect(o.sites.map((s) => s.id)).toEqual(['s1', 's2']);
    expect(o.categories.map((c) => c.id)).toEqual(['c1', 'c2']);
  });

  it('cambiar la Sede no altera Categoría, Proceso ni Equipo', () => {
    const next = normalizeFilters(catalog, { ...base, siteId: 's1' });
    expect([next.categoryId, next.processId, next.equipmentId]).toEqual(['c2', 'p3', 'e4']);
  });

  it('cambiar el Negocio reajusta Sede, Categoría, Proceso y Equipo al primero disponible', () => {
    const next = normalizeFilters(catalog, { ...base, businessId: 'b2' });
    expect([next.siteId, next.categoryId, next.processId, next.equipmentId]).toEqual([
      's3',
      'c3',
      'p4',
      'e5',
    ]);
  });

  it('cambiar la Categoría reajusta Proceso y Equipo', () => {
    const next = normalizeFilters(catalog, { ...base, categoryId: 'c1' });
    expect([next.processId, next.equipmentId]).toEqual(['p1', 'e1']);
  });

  it('cambiar el Proceso reajusta el Equipo', () => {
    const next = normalizeFilters(catalog, { ...base, categoryId: 'c1', processId: 'p2' });
    expect(next.equipmentId).toBe('e3');
  });

  it('conserva selecciones válidas y el período', () => {
    const next = normalizeFilters(catalog, base);
    expect(next).toEqual(base);
  });

  it('arma el texto de contexto: Negocio · Sede · Proceso · Equipo · Tipo', () => {
    expect(contextLabel(catalog, base)).toBe('Negocio 1 · Sede 2 · Proc 3 · Equipo 4 · CTQ');
  });
});
