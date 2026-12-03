import { pageCount, pageRange, pageTokens } from './page-numbers';

describe('page-numbers', () => {
  it('cuenta páginas y es 0 sin elementos', () => {
    expect(pageCount(0, 25)).toBe(0);
    expect(pageCount(25, 25)).toBe(1);
    expect(pageCount(26, 25)).toBe(2);
  });

  it('con hasta 7 páginas muestra todas', () => {
    expect(pageTokens(3, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(pageTokens(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('con muchas páginas resume con puntos suspensivos', () => {
    expect(pageTokens(1, 20)).toEqual([1, 2, 3, 'ellipsis', 20]);
    expect(pageTokens(10, 20)).toEqual([1, 'ellipsis', 8, 9, 10, 11, 12, 'ellipsis', 20]);
    expect(pageTokens(20, 20)).toEqual([1, 'ellipsis', 18, 19, 20]);
  });

  it('sin páginas no devuelve nada', () => {
    expect(pageTokens(1, 0)).toEqual([]);
  });

  it('calcula el rango mostrado', () => {
    expect(pageRange(1, 25, 60)).toEqual({ from: 1, to: 25 });
    expect(pageRange(3, 25, 60)).toEqual({ from: 51, to: 60 });
    expect(pageRange(1, 25, 0)).toEqual({ from: 0, to: 0 });
  });
});
