import { defaultFilters, someContexts } from '../../testing/fixtures';
import { describeFilters } from './filter-summary.rules';

describe('describeFilters', () => {
  it('sin filtros todo es «Todos/Todas»', () => {
    const items = describeFilters(defaultFilters(), someContexts());
    expect(items.map((i) => i.label)).toEqual([
      'Nombre de Formulario',
      'Negocio',
      'Sede',
      'Categoría',
      'Proceso',
      'Equipo',
      'Tipo de Formulario',
      'Estado',
      'Actualizado por',
    ]);
    expect(items.every((i) => ['Todos', 'Todas'].includes(i.value))).toBe(true);
  });

  it('traduce ids a etiquetas y estados a texto', () => {
    const items = describeFilters(
      defaultFilters({
        name: ' queque ',
        businessId: 'b2',
        siteId: 's3',
        status: 'INACTIVE',
        updatedBy: 'Sergio',
      }),
      someContexts(),
    );
    const byLabel = Object.fromEntries(items.map((i) => [i.label, i.value]));
    expect(byLabel['Nombre de Formulario']).toBe('queque');
    expect(byLabel['Negocio']).toBe('Omega');
    expect(byLabel['Sede']).toBe('Pucusana');
    expect(byLabel['Estado']).toBe('Inactivo');
    expect(byLabel['Actualizado por']).toBe('Sergio');
  });
});
