import { aForm, someContexts } from '../../testing/fixtures';
import {
  ALL_CONTEXT,
  isWithinScope,
  matchesFilters,
  normalizeSelection,
  normalizeText,
  optionsFor,
} from './form-filter.rules';
import type { FormFilters } from '../models/form.model';

const none: FormFilters = {
  name: '',
  updatedBy: '',
  status: 'ALL',
  ...ALL_CONTEXT,
};
const contexts = someContexts();
const labels = (list: readonly { label: string }[]): string[] => list.map((o) => o.label);

describe('form-filter.rules · contexto', () => {
  it('ofrece solo combinaciones válidas del alcance', () => {
    const o = optionsFor(contexts, { ...ALL_CONTEXT, businessId: 'b2' });
    expect(labels(o.sites)).toEqual(['Pucusana']);
    expect(labels(o.equipment)).toEqual(['Equipo Omega 01']);
  });

  it('ante un conflicto prevalece el filtro cambiado', () => {
    const next = normalizeSelection(
      contexts,
      { ...ALL_CONTEXT, businessId: 'b2', siteId: 's1' },
      'businessId',
    );
    expect([next.businessId, next.siteId]).toEqual(['b2', 'ALL']);
  });

  it('detecta combinaciones fuera del alcance', () => {
    expect(isWithinScope(contexts, { ...ALL_CONTEXT, businessId: 'b2', siteId: 's1' })).toBe(false);
  });
});

describe('form-filter.rules · Equipos con el mismo nombre', () => {
  it('añade el Proceso cuando dos Equipos se llaman igual', () => {
    const base = someContexts()[0]!;
    const twin = {
      ...base,
      process: { id: 'p9', label: 'Descarga' },
      equipment: { id: 'e9', label: base.equipment.label },
    };
    const o = optionsFor([base, twin], ALL_CONTEXT);
    expect(labels(o.equipment)).toEqual(['Secador 01 · Descarga', 'Secador 01 · Secado']);
  });

  it('deja el nombre solo cuando es único', () => {
    expect(labels(optionsFor(someContexts(), ALL_CONTEXT).equipment)).toEqual([
      'Equipo Omega 01',
      'Secador 01',
    ]);
  });
});

describe('form-filter.rules · coincidencias', () => {
  const form = aForm({ name: 'Control de Temperatura Secado', updatedBy: 'Karem Dextre' });

  it('sin filtros coincide todo', () => {
    expect(matchesFilters(form, none)).toBe(true);
  });

  it('busca por nombre sin distinguir mayúsculas ni tildes', () => {
    expect(matchesFilters(form, { ...none, name: 'temperatura' })).toBe(true);
    expect(matchesFilters(form, { ...none, name: 'TEMPERATÚRA' })).toBe(true);
    expect(matchesFilters(form, { ...none, name: 'presión' })).toBe(false);
  });

  it('busca por Actualizado por', () => {
    expect(matchesFilters(form, { ...none, updatedBy: 'dextre' })).toBe(true);
    expect(matchesFilters(form, { ...none, updatedBy: 'sergio' })).toBe(false);
  });

  it('filtra por estado', () => {
    expect(matchesFilters(form, { ...none, status: 'ACTIVE' })).toBe(true);
    expect(matchesFilters(form, { ...none, status: 'INACTIVE' })).toBe(false);
  });

  it('la Sede coincide si el Formulario aplica en alguna de sus Sedes', () => {
    const multi = aForm({
      sites: [
        { id: 's1', label: 'Callao' },
        { id: 's2', label: 'Chimbote' },
      ],
    });
    expect(matchesFilters(multi, { ...none, siteId: 's2' })).toBe(true);
    expect(matchesFilters(multi, { ...none, siteId: 's3' })).toBe(false);
  });

  it('filtra por Negocio, Equipo y Tipo', () => {
    expect(
      matchesFilters(form, { ...none, businessId: 'b1', equipmentId: 'e1', formTypeId: 'CTP' }),
    ).toBe(true);
    expect(matchesFilters(form, { ...none, formTypeId: 'CTQ' })).toBe(false);
    expect(matchesFilters(form, { ...none, businessId: 'b2' })).toBe(false);
  });

  it('normalizeText quita tildes y espacios', () => {
    expect(normalizeText('  Presión ')).toBe('presion');
  });
});
