import { aDetail, aForm, aQuestion } from '../../testing/fixtures';
import {
  findDuplicateName,
  findOverlap,
  hasValidStructure,
  overlappingSites,
  validateActivation,
} from './form-activation.rules';

const callao = { id: 's1', label: 'Callao' };
const chimbote = { id: 's2', label: 'Chimbote' };
const pisco = { id: 's3', label: 'Pisco' };

describe('superposición de Formularios activos (RN-038, RN-039)', () => {
  const target = aForm({ id: 'T', sites: [callao, chimbote], status: 'INACTIVE' });

  it('detecta otro activo del mismo Equipo y Tipo en una Sede compartida (CA-BC02-01-024)', () => {
    const other = aForm({ id: 'O', sites: [chimbote, pisco] });
    expect(overlappingSites(target, other)).toEqual([chimbote]);
    expect(findOverlap(target, [other])?.other.id).toBe('O');
  });

  it('Sedes disjuntas no se superponen aunque sean el mismo Equipo y Tipo (CA-BC02-01-025)', () => {
    expect(findOverlap(target, [aForm({ id: 'O', sites: [pisco] })])).toBeNull();
  });

  it('otro Equipo u otro Tipo no se superpone', () => {
    expect(
      findOverlap(target, [
        aForm({ id: 'O', sites: [callao], equipment: { id: 'e9', label: 'X' } }),
      ]),
    ).toBeNull();
    expect(
      findOverlap(target, [
        aForm({ id: 'O', sites: [callao], formType: { id: 'CTQ', label: 'CTQ' } }),
      ]),
    ).toBeNull();
  });

  it('un Formulario inactivo no se considera', () => {
    expect(
      findOverlap(target, [aForm({ id: 'O', sites: [callao], status: 'INACTIVE' })]),
    ).toBeNull();
  });

  it('no se compara consigo mismo', () => {
    expect(findOverlap(target, [target])).toBeNull();
  });
});

describe('nombre duplicado entre activos (CA-BC02-01-043)', () => {
  const target = aForm({ id: 'T', name: 'Control Cocina', sites: [callao], status: 'INACTIVE' });

  it('mismo Equipo, Tipo y nombre se rechaza aunque las Sedes sean disjuntas', () => {
    const other = aForm({
      id: 'O',
      name: '  control   cocina'.replace(/\s+/g, ' ').trim(),
      sites: [pisco],
    });
    expect(findDuplicateName(target, [other])?.id).toBe('O');
  });

  it('ignora mayúsculas y tildes', () => {
    expect(
      findDuplicateName(aForm({ id: 'T', name: 'Presión' }), [aForm({ id: 'O', name: 'PRESION' })])
        ?.id,
    ).toBe('O');
  });

  it('un nombre distinto o un Equipo distinto está permitido', () => {
    expect(findDuplicateName(target, [aForm({ id: 'O', name: 'Otro' })])).toBeNull();
    expect(
      findDuplicateName(target, [
        aForm({ id: 'O', name: 'Control Cocina', equipment: { id: 'e9', label: 'X' } }),
      ]),
    ).toBeNull();
  });
});

describe('estructura mínima para activar (RN-045, CA-BC02-01-044)', () => {
  const answerable = aQuestion({ id: 'q1', kind: 'NUMERIC' });
  const title = aQuestion({ id: 't', kind: 'TITLE' });

  it('válida con una Sede y una Pregunta visible que admite Respuesta', () => {
    expect(hasValidStructure(aDetail({ questions: [title, answerable] }))).toBe(true);
  });

  it('sin Sedes no es válida', () => {
    expect(hasValidStructure(aDetail({ sites: [], questions: [answerable] }))).toBe(false);
  });

  it('un Título/División no cuenta como Pregunta que admite Respuesta', () => {
    expect(hasValidStructure(aDetail({ questions: [title] }))).toBe(false);
  });

  it('una Pregunta oculta en una Sede deja a esa Sede sin captura', () => {
    const hiddenInChimbote = aQuestion({
      id: 'q1',
      overrides: [{ siteId: 's2', hidden: true, spec: null }],
    });
    expect(
      hasValidStructure(aDetail({ sites: [callao, chimbote], questions: [hiddenInChimbote] })),
    ).toBe(false);
    expect(hasValidStructure(aDetail({ sites: [callao], questions: [hiddenInChimbote] }))).toBe(
      true,
    );
  });

  it('una opcional visible satisface la condición estructural', () => {
    expect(hasValidStructure(aDetail({ questions: [aQuestion({ required: false })] }))).toBe(true);
  });
});

describe('validateActivation', () => {
  const target = aDetail({ id: 'T', status: 'INACTIVE', sites: [callao] });

  it('OK cuando no hay conflictos', () => {
    expect(validateActivation(target, []).status).toBe('OK');
  });

  it('prioriza la estructura inválida', () => {
    const bad = aDetail({ id: 'T', status: 'INACTIVE', sites: [] });
    expect(validateActivation(bad, [aForm({ id: 'O', sites: [callao] })]).status).toBe(
      'INVALID_STRUCTURE',
    );
  });

  it('luego la superposición por Sede', () => {
    const r = validateActivation(target, [aForm({ id: 'O', sites: [callao] })]);
    expect(r.status).toBe('OVERLAP');
    if (r.status === 'OVERLAP') expect(r.sites).toEqual([callao]);
  });

  it('y por último el nombre duplicado', () => {
    const r = validateActivation(target, [aForm({ id: 'O', name: target.name, sites: [pisco] })]);
    expect(r.status).toBe('DUPLICATE_NAME');
  });
});
