import { aScope } from '../../testing/fixtures';
import { businessesOf, hasScope, sitesOf } from './access.rules';

describe('access.rules', () => {
  it('lista Negocios y Sedes autorizados', () => {
    expect(businessesOf(aScope()).map((b) => b.label)).toEqual(['HyAP', 'Omega']);
    expect(sitesOf(aScope(), 'b1').map((s) => s.label)).toEqual(['Callao', 'Pisco']);
    expect(sitesOf(aScope(), 'nope')).toEqual([]);
  });

  it('sin asignaciones y sin ser Administrador no hay alcance (MSG-031)', () => {
    expect(hasScope({ businesses: [] }, false)).toBe(false);
    expect(hasScope({ businesses: [{ id: 'b', label: 'B', sites: [] }] }, false)).toBe(false);
  });

  it('el Administrador accede integralmente', () => {
    expect(hasScope({ businesses: [] }, true)).toBe(true);
  });

  it('un Editor con al menos una Sede tiene alcance', () => {
    expect(hasScope(aScope(), false)).toBe(true);
  });
});
