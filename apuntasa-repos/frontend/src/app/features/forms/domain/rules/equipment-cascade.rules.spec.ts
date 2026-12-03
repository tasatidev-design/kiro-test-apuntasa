import { aDraft, someCatalog } from '../../testing/fixtures';
import { cascadeOptions, selectCascade } from './equipment-cascade.rules';

const refs = someCatalog().equipment;
const blank = aDraft({
  businessId: '',
  categoryId: '',
  processId: '',
  equipmentId: '',
  siteIds: [],
});
const labels = (list: readonly { label: string }[]) => list.map((o) => o.label);

describe('equipment-cascade.rules', () => {
  it('sin elecciones ofrece todos los Negocios y Equipos', () => {
    const o = cascadeOptions(refs, blank);
    expect(labels(o.businesses)).toEqual(['HyAP', 'Omega']);
    expect(labels(o.equipment)).toEqual(['Equipo Omega 01', 'Secador 01']);
  });

  it('elegir Negocio restringe Categoría, Proceso y Equipo (FP-01 paso 4)', () => {
    const d = selectCascade(refs, blank, 'businessId', 'b2');
    const o = cascadeOptions(refs, d);
    expect(labels(o.categories)).toEqual(['Omega']);
    expect(labels(o.processes)).toEqual(['Proceso Omega']);
    expect(labels(o.equipment)).toEqual(['Equipo Omega 01']);
  });

  it('cambiar de Negocio limpia la cadena y las Sedes de aplicación', () => {
    const full = aDraft({
      businessId: 'b1',
      categoryId: 'c1',
      processId: 'p1',
      equipmentId: 'e1',
      siteIds: ['s1'],
    });
    const d = selectCascade(refs, full, 'businessId', 'b2');
    expect(d).toMatchObject({ businessId: 'b2', categoryId: '', processId: '', equipmentId: '' });
    expect(d.siteIds).toEqual([]);
  });

  it('volver a elegir el mismo Negocio conserva las Sedes', () => {
    const full = aDraft({
      businessId: 'b1',
      categoryId: 'c1',
      processId: 'p1',
      equipmentId: 'e1',
      siteIds: ['s1'],
    });
    expect(selectCascade(refs, full, 'businessId', 'b1').siteIds).toEqual(['s1']);
  });

  it('elegir un Equipo conserva su cadena coherente', () => {
    const d = selectCascade(refs, blank, 'equipmentId', 'e1');
    expect(d.equipmentId).toBe('e1');
    expect(d.businessId).toBe('');
  });

  it('volver a «Seleccione» deja el campo vacío', () => {
    const d = selectCascade(refs, selectCascade(refs, blank, 'businessId', 'b1'), 'businessId', '');
    expect(d.businessId).toBe('');
  });
});
