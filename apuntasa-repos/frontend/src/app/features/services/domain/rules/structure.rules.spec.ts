import { aNode, aStructure } from '../../testing/fixtures';
import { SERVICES_MESSAGES as MSG } from '../services.messages';
import {
  ancestorsOf,
  descendantsOf,
  effectiveStatus,
  messageFor,
  normalizeName,
  validateInactivation,
  validateName,
  validateParent,
  validateReactivation,
} from './structure.rules';

const inactive = (id: string) =>
  aStructure().map((n) => (n.id === id ? { ...n, status: 'INACTIVE' as const } : n));

describe('structure.rules', () => {
  describe('árbol', () => {
    it('recorre descendientes y ancestros', () => {
      expect(descendantsOf(aStructure(), 'neg-1').map((n) => n.id)).toEqual([
        'cat-1',
        'pro-1',
        'equ-1',
      ]);
      expect(ancestorsOf(aStructure(), 'equ-1').map((n) => n.id)).toEqual([
        'pro-1',
        'cat-1',
        'neg-1',
      ]);
      expect(ancestorsOf(aStructure(), 'neg-1')).toEqual([]);
    });

    it('el estado propio y la efectividad por padres son distintos (RN-028)', () => {
      const nodes = inactive('cat-1');
      expect(effectiveStatus(nodes, 'cat-1')).toBe('INACTIVE');
      expect(effectiveStatus(nodes, 'pro-1')).toBe('NOT_EFFECTIVE');
      expect(effectiveStatus(nodes, 'equ-1')).toBe('NOT_EFFECTIVE');
      expect(effectiveStatus(nodes, 'neg-1')).toBe('ACTIVE');
      expect(effectiveStatus(nodes, 'equ-2')).toBe('ACTIVE');
    });
  });

  describe('nombre', () => {
    const name = (
      value: string,
      level = 'EQUIPMENT' as const,
      parent: string | null = 'pro-1',
      exclude: string | null = null,
    ) => validateName(value, level, parent, aStructure(), exclude);

    it('es obligatorio (MSG-004)', () => {
      expect(name('   ')).toBe('NAME_REQUIRED');
      expect(messageFor('NAME_REQUIRED', 'EQUIPMENT')).toBe(MSG.nameRequired);
    });

    it('admite hasta 120 caracteres (MSG-055)', () => {
      expect(name('x'.repeat(120))).toBeNull();
      expect(name('x'.repeat(121))).toBe('NAME_TOO_LONG');
      expect(messageFor('NAME_TOO_LONG', 'EQUIPMENT')).toBe(
        'El campo Nombre admite como máximo 120 caracteres.',
      );
    });

    it('el duplicado se compara sin espacios exteriores ni mayúsculas (CA-BC01-01-015)', () => {
      expect(name('  secador 01 ')).toBe('DUPLICATE_NAME');
      expect(normalizeName('  ÁBC ')).toBe('ábc');
    });

    it('Negocio es único en todo el catálogo', () => {
      expect(validateName('hyap', 'BUSINESS', null, aStructure())).toBe('DUPLICATE_NAME');
    });

    it('en los demás niveles es único solo dentro de su padre', () => {
      // «Omega» existe como Categoría de otro Negocio, pero no bajo HyAP.
      expect(validateName('Omega', 'CATEGORY', 'neg-1', aStructure())).toBeNull();
      expect(validateName('Harina', 'CATEGORY', 'neg-1', aStructure())).toBe('DUPLICATE_NAME');
    });

    it('un inactivo también cuenta para la unicidad', () => {
      const nodes = inactive('equ-1');
      expect(validateName('Secador 01', 'EQUIPMENT', 'pro-1', nodes)).toBe('DUPLICATE_NAME');
    });

    it('renombrar no choca consigo mismo', () => {
      expect(name('Secador 01', 'EQUIPMENT', 'pro-1', 'equ-1')).toBeNull();
    });
  });

  describe('padre', () => {
    it('Negocio no tiene padre operativo', () => {
      expect(validateParent('BUSINESS', null, aStructure())).toBeNull();
    });

    it('los demás niveles exigen padre seleccionado (MSG-061, {nivel requerido})', () => {
      expect(validateParent('CATEGORY', null, aStructure())).toBe('PARENT_REQUIRED');
      expect(messageFor('PARENT_REQUIRED', 'CATEGORY')).toBe('Selecciona Negocio para continuar.');
      expect(messageFor('PARENT_REQUIRED', 'PROCESS')).toBe(
        'Selecciona Categoría de Proceso para continuar.',
      );
      expect(messageFor('PARENT_REQUIRED', 'EQUIPMENT')).toBe('Selecciona Proceso para continuar.');
    });

    it('un padre que ya no existe se rechaza (MSG-062)', () => {
      expect(validateParent('CATEGORY', 'neg-99', aStructure())).toBe('PARENT_MISSING');
      expect(messageFor('PARENT_MISSING', 'CATEGORY')).toBe(MSG.notAvailable);
    });

    it('un padre inactivo, o no efectivo por sus ancestros, no admite altas (MSG-063)', () => {
      expect(validateParent('CATEGORY', 'neg-1', inactive('neg-1'))).toBe('PARENT_INACTIVE');
      expect(validateParent('EQUIPMENT', 'pro-1', inactive('cat-1'))).toBe('PARENT_INACTIVE');
      expect(messageFor('PARENT_INACTIVE', 'CATEGORY')).toBe(MSG.parentInactive);
    });
  });

  describe('estado', () => {
    it('inactivar exige que no queden descendientes activos y no actúa en cascada (MSG-081)', () => {
      expect(validateInactivation(aStructure(), 'neg-1')).toBe('ACTIVE_DESCENDANTS');
      expect(messageFor('ACTIVE_DESCENDANTS', 'BUSINESS')).toBe(MSG.activeDescendants);
      expect(validateInactivation(aStructure(), 'equ-1')).toBeNull();
      expect(validateInactivation(aStructure(), 'neg-3')).toBeNull();
    });

    it('inactivar de abajo hacia arriba es válido', () => {
      const nodes = aStructure().map((n) =>
        ['equ-1', 'pro-1', 'cat-1'].includes(n.id) ? { ...n, status: 'INACTIVE' as const } : n,
      );
      expect(validateInactivation(nodes, 'neg-1')).toBeNull();
    });

    it('reactivar exige todos los ancestros activos', () => {
      const nodes = [...inactive('cat-1')].map((n) =>
        n.id === 'equ-1' ? { ...n, status: 'INACTIVE' as const } : n,
      );
      expect(validateReactivation(nodes, 'equ-1')).toBe('ANCESTOR_INACTIVE');
      expect(validateReactivation(nodes, 'cat-1')).toBeNull();
    });
  });

  it('cada nodo conserva su nivel y padre', () => {
    expect(aNode({ id: 'x', level: 'PROCESS', name: 'X', parentId: 'cat-1' })).toMatchObject({
      status: 'ACTIVE',
      originId: null,
    });
  });
});
