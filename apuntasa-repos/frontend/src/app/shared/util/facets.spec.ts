import { ALL, facetNormalize, facetOptions, facetWithinScope, type FacetAccessors } from './facets';

interface Row {
  readonly biz: string;
  readonly site: string;
  readonly type: string;
}
type Key = 'biz' | 'site' | 'type';

const rows: Row[] = [
  { biz: 'HyAP', site: 'Callao', type: 'CTP' },
  { biz: 'HyAP', site: 'Callao', type: 'CTQ' },
  { biz: 'HyAP', site: 'Chimbote', type: 'CTQ' },
  { biz: 'Omega', site: 'Pucusana', type: 'CTQ' },
];
const accessors: FacetAccessors<Row, Key> = {
  biz: (r) => ({ id: r.biz, label: r.biz }),
  site: (r) => ({ id: r.site, label: r.site }),
  type: (r) => ({ id: r.type, label: r.type }),
};
const all = { biz: ALL, site: ALL, type: ALL };
const ids = (list: readonly { id: string }[]): string[] => list.map((o) => o.id);

describe('facets', () => {
  it('sin selección ofrece todo, ordenado y sin repetidos', () => {
    const o = facetOptions(rows, all, accessors);
    expect(ids(o.biz)).toEqual(['HyAP', 'Omega']);
    expect(ids(o.site)).toEqual(['Callao', 'Chimbote', 'Pucusana']);
    expect(ids(o.type)).toEqual(['CTP', 'CTQ']);
  });

  it('cada faceta se limita por las demás pero no por la suya', () => {
    const o = facetOptions(rows, { ...all, biz: 'Omega', site: 'Callao' }, accessors);
    expect(ids(o.biz)).toEqual(['HyAP']);
    expect(ids(o.site)).toEqual(['Pucusana']);
  });

  it('detecta combinaciones fuera del alcance', () => {
    expect(facetWithinScope(rows, { ...all, biz: 'HyAP', site: 'Callao' }, accessors)).toBe(true);
    expect(facetWithinScope(rows, { ...all, biz: 'Omega', site: 'Callao' }, accessors)).toBe(false);
  });

  it('ante un conflicto prevalece la faceta fijada', () => {
    const conflict = { ...all, biz: 'Omega', site: 'Callao' };
    expect(facetNormalize(rows, conflict, accessors, 'biz')).toEqual({
      biz: 'Omega',
      site: ALL,
      type: ALL,
    });
    expect(facetNormalize(rows, conflict, accessors, 'site')).toEqual({
      biz: ALL,
      site: 'Callao',
      type: ALL,
    });
  });

  it('conserva una selección coherente', () => {
    const ok = { biz: 'HyAP', site: 'Callao', type: 'CTQ' };
    expect(facetNormalize(rows, ok, accessors)).toEqual(ok);
  });
});
