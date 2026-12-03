import { anEntry, aStructure } from '../../testing/fixtures';
import { SERVICES_MESSAGES as MSG } from '../services.messages';
import {
  buildAuditEntry,
  EMPTY_AUDIT_FILTERS,
  matchesAudit,
  validateAuditDates,
} from './audit.rules';
import { renameNode, setStatus } from './structure-draft.rules';

describe('audit.rules', () => {
  describe('filtros', () => {
    const entry = anEntry({ timestamp: '2026-09-01 10:30' });
    const match = (partial: Partial<typeof EMPTY_AUDIT_FILTERS>) =>
      matchesAudit(entry, { ...EMPTY_AUDIT_FILTERS, ...partial });

    it('sin filtros incluye todo', () => expect(match({})).toBe(true));

    it('filtra por fecha, con los extremos incluidos', () => {
      expect(match({ dateFrom: '2026-09-01', dateTo: '2026-09-01' })).toBe(true);
      expect(match({ dateFrom: '2026-09-02' })).toBe(false);
      expect(match({ dateTo: '2026-08-31' })).toBe(false);
    });

    it('filtra por entidad, objeto y actor sin distinguir mayúsculas', () => {
      expect(match({ entity: 'PROCESS' })).toBe(true);
      expect(match({ entity: 'EQUIPMENT' })).toBe(false);
      expect(match({ objectId: 'PRO-1' })).toBe(true);
      expect(match({ objectId: 'secado' })).toBe(true);
      expect(match({ objectId: 'otro' })).toBe(false);
      expect(match({ actor: 'karem' })).toBe(true);
      expect(match({ actor: 'sergio' })).toBe(false);
    });

    it('entidad y objeto deben coincidir en el mismo evento', () => {
      const mixed = anEntry({
        events: [
          {
            entity: 'PROCESS',
            objectId: 'pro-1',
            objectName: 'Secado',
            field: 'Nombre',
            previous: 'a',
            next: 'b',
          },
          {
            entity: 'EQUIPMENT',
            objectId: 'equ-1',
            objectName: 'Secador 01',
            field: 'Nombre',
            previous: 'a',
            next: 'b',
          },
        ],
      });
      expect(
        matchesAudit(mixed, { ...EMPTY_AUDIT_FILTERS, entity: 'EQUIPMENT', objectId: 'pro-1' }),
      ).toBe(false);
      expect(
        matchesAudit(mixed, { ...EMPTY_AUDIT_FILTERS, entity: 'EQUIPMENT', objectId: 'equ-1' }),
      ).toBe(true);
    });

    it('Fecha Desde posterior a Fecha Hasta es inválido', () => {
      expect(
        validateAuditDates({
          ...EMPTY_AUDIT_FILTERS,
          dateFrom: '2026-09-02',
          dateTo: '2026-09-01',
        }),
      ).toBe(MSG.dateRange);
      expect(validateAuditDates({ ...EMPTY_AUDIT_FILTERS, dateFrom: '2026-09-01' })).toBeNull();
    });
  });

  describe('evidencia de un guardado', () => {
    const base = aStructure();
    const entry = (
      after: typeof base,
      changes: Parameters<typeof buildAuditEntry>[0]['changes'],
      idMap = {},
    ) =>
      buildAuditEntry({
        id: 'a',
        timestamp: '2026-09-08 09:00',
        actor: 'Usuario actual',
        before: base,
        after,
        changes,
        idMap,
      });

    it('un renombrado registra valor anterior y nuevo del mismo cambio (CA-014)', () => {
      const e = entry(renameNode(base, 'pro-1', 'Secado 2'), {
        operationId: 'o',
        created: [],
        renamed: [{ id: 'pro-1', name: 'Secado 2' }],
        statusChanges: [],
      });
      expect(e.action).toBe('Cambio de nombre');
      expect(e.events).toEqual([
        {
          entity: 'PROCESS',
          objectId: 'pro-1',
          objectName: 'Secado 2',
          field: 'Nombre',
          previous: 'Secado',
          next: 'Secado 2',
        },
      ]);
    });

    it('inactivar y reactivar nombran la acción', () => {
      const off = entry(setStatus(base, 'neg-3', 'INACTIVE'), {
        operationId: 'o',
        created: [],
        renamed: [],
        statusChanges: [{ id: 'neg-3', status: 'INACTIVE' }],
      });
      expect(off.action).toBe('Inactivación');
      expect(off.events[0]).toMatchObject({
        field: 'Estado',
        previous: 'Activo',
        next: 'Inactivo',
      });
    });

    it('un alta registra el nombre y el estado inicial con la identidad definitiva', () => {
      const e = entry(
        base,
        {
          operationId: 'o',
          created: [
            {
              tempId: 'new:1',
              level: 'CATEGORY',
              parentId: 'neg-1',
              name: ' Agua ',
              originId: null,
            },
          ],
          renamed: [],
          statusChanges: [],
        },
        { 'new:1': 'cat-9' },
      );
      expect(e.action).toBe('Alta de elemento');
      expect(e.events.map((x) => [x.objectId, x.field, x.previous, x.next])).toEqual([
        ['cat-9', 'Nombre', null, 'Agua'],
        ['cat-9', 'Estado', null, 'Activo'],
      ]);
    });

    it('varios tipos de cambio en un guardado son una sola operación con varios eventos (CA-BC05-02-001)', () => {
      const after = setStatus(renameNode(base, 'pro-1', 'Secado 2'), 'neg-3', 'INACTIVE');
      const e = entry(after, {
        operationId: 'o',
        created: [],
        renamed: [{ id: 'pro-1', name: 'Secado 2' }],
        statusChanges: [{ id: 'neg-3', status: 'INACTIVE' }],
      });
      expect(e.action).toBe('Actualización de estructura');
      expect(e.events).toHaveLength(2);
    });
  });
});
