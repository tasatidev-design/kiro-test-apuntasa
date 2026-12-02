import { paginate } from './paginate';

describe('paginate', () => {
  const data = Array.from({ length: 14 }, (_, i) => i + 1);

  it('devuelve la primera página con su rango', () => {
    const p = paginate(data, 1, 10);
    expect(p.items).toHaveLength(10);
    expect([p.from, p.to, p.pages, p.total]).toEqual([1, 10, 2, 14]);
  });

  it('devuelve la última página parcial', () => {
    const p = paginate(data, 2, 10);
    expect(p.items).toEqual([11, 12, 13, 14]);
    expect([p.from, p.to]).toEqual([11, 14]);
  });

  it('ajusta la página fuera de rango', () => {
    expect(paginate(data, 99, 10).page).toBe(2);
    expect(paginate(data, 0, 10).page).toBe(1);
  });

  it('con "all" muestra todo en una página', () => {
    const p = paginate(data, 3, 'all');
    expect([p.items.length, p.pages, p.page]).toEqual([14, 1, 1]);
  });

  it('con lista vacía informa rango 0 y una página', () => {
    const p = paginate([], 1, 10);
    expect([p.from, p.to, p.pages, p.total]).toEqual([0, 0, 1, 0]);
  });
});
