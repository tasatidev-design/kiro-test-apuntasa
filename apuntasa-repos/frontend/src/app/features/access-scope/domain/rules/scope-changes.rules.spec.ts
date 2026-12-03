import type { ScopeChangeSet } from '../models/access-scope.model';
import { anAssignment, CATALOG, TODAY } from '../../testing/fixtures';
import { applyScopeChanges } from './scope-changes.rules';

let seq = 0;
const newId = (): string => `n${++seq}`;
const changes = (partial: Partial<ScopeChangeSet>): ScopeChangeSet => ({
  operationId: 'op',
  created: [],
  modified: [],
  ...partial,
});
const created = (overrides = {}) => ({
  tempId: 'new:1',
  businessId: 'b1',
  siteId: 's1',
  formTypeId: 'CTQ',
  start: '2026-09-01',
  end: null,
  ...overrides,
});
const run = (base = [anAssignment()], c: ScopeChangeSet) =>
  applyScopeChanges('u1', base, c, CATALOG, TODAY, newId);
const codes = (r: ReturnType<typeof run>) => r.violations.map((v) => `${v.key}:${v.code}`);

describe('applyScopeChanges (revalidación del servidor)', () => {
  it('crea una asignación con identidad propia, conserva las anteriores y no crea cruces', () => {
    const r = run([anAssignment()], changes({ created: [created()] }));
    expect(r.violations).toEqual([]);
    expect(r.assignments).toHaveLength(2);
    const added = r.assignments.find((a) => a.id === r.idMap['new:1']);
    expect(added).toMatchObject({
      userId: 'u1',
      formType: { id: 'CTQ' },
      site: { id: 's1' },
      start: '2026-09-01',
      end: null,
    });
  });

  it('rechaza una combinación incompleta o incoherente', () => {
    expect(codes(run([], changes({ created: [created({ formTypeId: '' })] })))).toEqual([
      'new:1:COMBINATION_INCOMPLETE',
    ]);
    expect(codes(run([], changes({ created: [created({ siteId: 's3' })] })))).toEqual([
      'new:1:COMBINATION_MISMATCH',
    ]);
  });

  it('rechaza Inicio ausente y Fin anterior al Inicio', () => {
    expect(codes(run([], changes({ created: [created({ start: '' })] })))).toEqual([
      'new:1:START_REQUIRED',
    ]);
    expect(codes(run([], changes({ created: [created({ end: '2026-08-31' })] })))).toEqual([
      'new:1:END_BEFORE_START',
    ]);
  });

  it('rechaza el solape con una vigencia existente de la misma combinación (MSG-046)', () => {
    const r = run([anAssignment()], changes({ created: [created({ formTypeId: 'CTP' })] }));
    expect(codes(r)).toEqual(['new:1:OVERLAP']);
    expect(r.assignments).toHaveLength(1);
  });

  it('rechaza dos altas que se solapan entre sí; solo una prospera', () => {
    const r = run(
      [],
      changes({ created: [created(), created({ tempId: 'new:2', start: '2026-10-01' })] }),
    );
    expect(codes(r)).toEqual(['new:2:OVERLAP']);
    expect(r.assignments).toHaveLength(1);
  });

  it('un período que empieza el día siguiente al cierre de otro no se solapa', () => {
    const base = [anAssignment({ end: '2026-08-31' })];
    const r = run(
      base,
      changes({ created: [created({ formTypeId: 'CTP', start: '2026-09-01' })] }),
    );
    expect(r.violations).toEqual([]);
  });

  it('cerrar una vigencia conserva identidad e Inicio', () => {
    const r = run(
      [anAssignment()],
      changes({
        modified: [{ id: 'a1', start: '2026-01-01', end: '2026-12-31', reason: 'Cierre' }],
      }),
    );
    expect(r.violations).toEqual([]);
    expect(r.assignments[0]).toMatchObject({ id: 'a1', start: '2026-01-01', end: '2026-12-31' });
  });

  it('reescribir el Inicio de una vigencia utilizada se rechaza (MSG-042)', () => {
    const r = run(
      [anAssignment()],
      changes({ modified: [{ id: 'a1', start: '2026-03-01', end: null, reason: 'Corrección' }] }),
    );
    expect(codes(r)).toEqual(['a1:START_USED']);
  });

  it('extender una vigencia hasta solaparse con otra se rechaza', () => {
    const base = [
      anAssignment({ end: '2026-03-31' }),
      anAssignment({ id: 'a2', start: '2026-06-01' }),
    ];
    const r = run(
      base,
      changes({
        modified: [{ id: 'a1', start: '2026-01-01', end: '2026-07-01', reason: 'Extender' }],
      }),
    );
    expect(codes(r)).toEqual(['a1:OVERLAP']);
  });

  it('una asignación inexistente se rechaza', () => {
    expect(
      codes(
        run(
          [],
          changes({ modified: [{ id: 'zzz', start: '2026-01-01', end: null, reason: 'x' }] }),
        ),
      ),
    ).toEqual(['zzz:ASSIGNMENT_MISSING']);
  });

  it('los cambios se evalúan en conjunto: cerrar y volver a asignar la misma combinación en un guardado', () => {
    const r = run(
      [anAssignment()],
      changes({
        modified: [{ id: 'a1', start: '2026-01-01', end: '2026-08-31', reason: 'Cierre' }],
        created: [created({ formTypeId: 'CTP', start: '2026-09-01' })],
      }),
    );
    expect(r.violations).toEqual([]);
    expect(r.assignments).toHaveLength(2);
  });
});
