import { someContexts } from '../../testing/fixtures';
import { ALL_CONTEXT, isWithinScope, normalizeSelection, optionsFor } from './context-filter.rules';

const contexts = someContexts();
const labels = (list: readonly { label: string }[]): string[] => list.map((o) => o.label);

describe('context-filter.rules', () => {
  it('sin selección ofrece todas las opciones del alcance, ordenadas', () => {
    const o = optionsFor(contexts, ALL_CONTEXT);
    expect(labels(o.businesses)).toEqual(['HyAP', 'Omega']);
    expect(labels(o.sites)).toEqual(['Callao', 'Chimbote', 'Pucusana']);
    expect(labels(o.formTypes)).toEqual(['CTP', 'CTQ']);
  });

  it('elegir Negocio restringe Sedes, Procesos y Equipos a ese Negocio', () => {
    const o = optionsFor(contexts, { ...ALL_CONTEXT, businessId: 'b2' });
    expect(labels(o.sites)).toEqual(['Pucusana']);
    expect(labels(o.processes)).toEqual(['Proceso Omega']);
    expect(labels(o.equipment)).toEqual(['Equipo Omega 01']);
  });

  it('nunca ofrece una Sede ajena al Negocio elegido (CA-CD-06-007)', () => {
    const o = optionsFor(contexts, { ...ALL_CONTEXT, businessId: 'b1' });
    expect(labels(o.sites)).not.toContain('Pucusana');
  });

  it('elegir una Sede restringe también el Negocio y el Tipo disponibles', () => {
    const o = optionsFor(contexts, { ...ALL_CONTEXT, siteId: 's2' });
    expect(labels(o.businesses)).toEqual(['HyAP']);
    expect(labels(o.formTypes)).toEqual(['CTP']);
  });

  it('la lista de un filtro no se restringe por su propia selección', () => {
    const o = optionsFor(contexts, { ...ALL_CONTEXT, siteId: 's1' });
    expect(labels(o.sites)).toEqual(['Callao', 'Chimbote', 'Pucusana']);
  });

  it('ante un conflicto prevalece el filtro que el usuario acaba de cambiar', () => {
    const conflict = { ...ALL_CONTEXT, businessId: 'b2', siteId: 's1' };
    const byBusiness = normalizeSelection(contexts, conflict, 'businessId');
    expect([byBusiness.businessId, byBusiness.siteId]).toEqual(['b2', 'ALL']);
    const bySite = normalizeSelection(contexts, conflict, 'siteId');
    expect([bySite.businessId, bySite.siteId]).toEqual(['ALL', 's1']);
  });

  it('normalizeSelection conserva una selección coherente', () => {
    const selection = { ...ALL_CONTEXT, businessId: 'b1', siteId: 's1', formTypeId: 'CTQ' };
    expect(normalizeSelection(contexts, selection)).toEqual(selection);
  });

  it('isWithinScope detecta combinaciones inexistentes', () => {
    expect(isWithinScope(contexts, { ...ALL_CONTEXT, businessId: 'b1', siteId: 's1' })).toBe(true);
    expect(isWithinScope(contexts, { ...ALL_CONTEXT, businessId: 'b2', siteId: 's1' })).toBe(false);
  });
});
