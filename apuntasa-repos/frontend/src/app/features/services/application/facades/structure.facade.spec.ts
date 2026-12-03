import { TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { ServicesError, type Level } from '../../domain/models/services.model';
import { ServicesRepositoryPort } from '../../domain/ports/services.repository.port';
import { SERVICES_MESSAGES as MSG } from '../../domain/services.messages';
import { FakeServicesRepository } from '../../testing/fixtures';
import { LoadStructureUseCase } from '../use-cases/load-structure.use-case';
import { SaveStructureUseCase } from '../use-cases/save-structure.use-case';
import { StructureFacade } from './structure.facade';

describe('StructureFacade', () => {
  let repo: FakeServicesRepository;
  let facade: StructureFacade;
  let answer = true;
  const asked: string[] = [];
  const toasts: string[] = [];

  beforeEach(async () => {
    answer = true;
    asked.length = 0;
    toasts.length = 0;
    repo = new FakeServicesRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: ServicesRepositoryPort, useValue: repo },
        {
          provide: ConfirmService,
          useValue: {
            ask: (r: { message: string }) => (asked.push(r.message), Promise.resolve(answer)),
          },
        },
        { provide: ToastService, useValue: { show: (text: string) => toasts.push(text) } },
        LoadStructureUseCase,
        SaveStructureUseCase,
        StructureFacade,
      ],
    });
    facade = TestBed.inject(StructureFacade);
    await facade.load();
  });

  const names = (level: Level) =>
    facade
      .columns()
      .find((c) => c.level === level)
      ?.items.map((i) => i.node.name) ?? [];
  const item = (level: Level, name: string) =>
    facade
      .columns()
      .find((c) => c.level === level)
      ?.items.find((i) => i.node.name === name);
  const idOf = (name: string) => repo.nodes.find((n) => n.name === name)?.id ?? '';

  describe('carga y navegación', () => {
    it('muestra los Negocios y deja los demás niveles esperando un padre', () => {
      expect(facade.state()).toBe('ready');
      expect(names('BUSINESS')).toEqual(['Congelado', 'HyAP', 'Omega']);
      expect(facade.columns()[1]?.needsParent).toBe(true);
      expect(names('CATEGORY')).toEqual([]);
    });

    it('si falla la carga queda en error', async () => {
      repo.failStructure = true;
      await facade.load();
      expect(facade.state()).toBe('error');
    });

    it('seleccionar delimita el nivel siguiente por la cadena padre', () => {
      facade.select('BUSINESS', 'neg-1');
      expect(names('CATEGORY')).toEqual(['Harina']);
      facade.select('CATEGORY', 'cat-1');
      expect(names('PROCESS')).toEqual(['Secado']);
      facade.select('BUSINESS', 'neg-2');
      expect(names('CATEGORY')).toEqual(['Omega']);
      expect(facade.columns()[2]?.needsParent).toBe(true);
    });

    it('volver a pulsar el elemento seleccionado lo deselecciona', () => {
      facade.select('BUSINESS', 'neg-1');
      facade.select('BUSINESS', 'neg-1');
      expect(facade.columns()[1]?.needsParent).toBe(true);
    });

    it('el catálogo corporativo ofrece solo lo no incorporado', () => {
      expect(facade.availableCorporate().map((c) => c.name)).toEqual(['CHD']);
    });
  });

  describe('agregar', () => {
    it('sin padre seleccionado indica el nivel requerido (MSG-061)', () => {
      expect(facade.add('CATEGORY', 'Agua')).toBe(false);
      expect(facade.addErrors().CATEGORY).toBe('Selecciona Negocio para continuar.');
      expect(facade.dirty()).toBe(false);
    });

    it('nombre vacío (MSG-004) y duplicado sin distinguir mayúsculas (MSG-005)', () => {
      facade.select('BUSINESS', 'neg-1');
      facade.add('CATEGORY', '  ');
      expect(facade.addErrors().CATEGORY).toBe(MSG.nameRequired);
      facade.add('CATEGORY', ' HARINA ');
      expect(facade.addErrors().CATEGORY).toBe(MSG.duplicateName);
    });

    it('nombre de más de 120 caracteres (MSG-055)', () => {
      facade.select('BUSINESS', 'neg-1');
      facade.add('CATEGORY', 'x'.repeat(121));
      expect(facade.addErrors().CATEGORY).toBe(
        'El campo Nombre admite como máximo 120 caracteres.',
      );
    });

    it('bajo un padre inactivo se impide (MSG-063)', () => {
      facade.toggleStatus('neg-3');
      facade.select('BUSINESS', 'neg-3');
      facade.add('CATEGORY', 'Hielo');
      expect(facade.addErrors().CATEGORY).toBe(MSG.parentInactive);
    });

    it('agrega a la edición, lo selecciona y marca el cambio como pendiente', () => {
      facade.select('BUSINESS', 'neg-1');
      expect(facade.add('CATEGORY', ' Agua ')).toBe(true);
      expect(item('CATEGORY', 'Agua')?.pending).toBe('NEW');
      expect(facade.dirty()).toBe(true);
      expect(facade.pendingCount()).toBe(1);
      expect(facade.addTokens().CATEGORY).toBe(1);
      expect(repo.saves).toHaveLength(0);
    });

    it('permite construir una cadena nueva completa antes de guardar', () => {
      facade.add('BUSINESS', 'CHD', 'corp-chd');
      expect(facade.add('CATEGORY', 'Hielo')).toBe(true);
      expect(facade.add('PROCESS', 'Fabricación')).toBe(true);
      expect(facade.add('EQUIPMENT', 'Máquina 01')).toBe(true);
      expect(facade.pendingCount()).toBe(4);
    });

    it('un Negocio exige un origen corporativo disponible (CA-016)', () => {
      expect(facade.add('BUSINESS', 'Otro', null)).toBe(false);
      expect(facade.add('BUSINESS', 'HyAP local', 'corp-hyap')).toBe(false);
      expect(facade.addErrors().BUSINESS).toBe(MSG.originTaken);
      expect(facade.add('BUSINESS', 'CHD', 'corp-chd')).toBe(true);
      // Ya incorporado en la edición: no se ofrece de nuevo.
      expect(facade.availableCorporate()).toEqual([]);
    });

    it('limpiar el error al volver a escribir', () => {
      facade.add('CATEGORY', 'Agua');
      facade.clearAddError('CATEGORY');
      expect(facade.addErrors().CATEGORY).toBeUndefined();
    });
  });

  describe('renombrar', () => {
    it('conserva identidad y relaciones y marca el elemento como modificado', () => {
      expect(facade.rename('neg-3', 'Congelados')).toBeNull();
      expect(facade.nodes().find((n) => n.id === 'neg-3')).toMatchObject({
        name: 'Congelados',
        originId: 'corp-congelado',
      });
      expect(item('BUSINESS', 'Congelados')?.pending).toBe('EDITED');
    });

    it('valida igual que un alta: vacío, largo y duplicado', () => {
      expect(facade.rename('neg-3', '')).toBe(MSG.nameRequired);
      expect(facade.rename('neg-3', 'omega')).toBe(MSG.duplicateName);
      expect(facade.rename('neg-3', 'x'.repeat(121))).toContain('120');
      expect(facade.dirty()).toBe(false);
    });

    it('conservar el mismo nombre no es un cambio', () => {
      facade.rename('neg-3', 'Congelado');
      expect(facade.dirty()).toBe(false);
    });
  });

  describe('estado', () => {
    it('inactivar con descendientes activos se rechaza sin cambiar estados (MSG-081)', () => {
      facade.toggleStatus('neg-1');
      expect(item('BUSINESS', 'HyAP')?.error).toBe(MSG.activeDescendants);
      expect(facade.dirty()).toBe(false);
    });

    it('inactivar de abajo hacia arriba, sin cascada', () => {
      for (const id of ['equ-1', 'pro-1', 'cat-1', 'neg-1']) facade.toggleStatus(id);
      expect(facade.pendingCount()).toBe(4);
      expect(facade.nodes().find((n) => n.id === 'neg-2')?.status).toBe('ACTIVE');
    });

    it('reactivar exige los ancestros activos y no reactiva a los hijos', () => {
      for (const id of ['equ-1', 'pro-1', 'cat-1']) facade.toggleStatus(id);
      facade.toggleStatus('pro-1');
      expect(facade.nodes().find((n) => n.id === 'pro-1')?.status).toBe('INACTIVE');
      facade.toggleStatus('cat-1');
      expect(facade.nodes().find((n) => n.id === 'cat-1')?.status).toBe('ACTIVE');
      expect(facade.nodes().find((n) => n.id === 'pro-1')?.status).toBe('INACTIVE');
    });

    it('un hijo ACTIVO de un padre inactivo se ve como no efectivo, no como inactivo', async () => {
      repo.nodes = repo.nodes.map((n) =>
        n.id === 'cat-1' ? { ...n, status: 'INACTIVE' as const } : n,
      );
      await facade.load();
      facade.select('BUSINESS', 'neg-1');
      facade.select('CATEGORY', 'cat-1');
      expect(item('CATEGORY', 'Harina')?.effective).toBe('INACTIVE');
      expect(item('PROCESS', 'Secado')?.effective).toBe('NOT_EFFECTIVE');
      expect(item('PROCESS', 'Secado')?.node.status).toBe('ACTIVE');
    });

    it('un elemento nuevo no cambia de estado: se quita de la edición', () => {
      facade.add('BUSINESS', 'CHD', 'corp-chd');
      const id = facade.nodes().find((n) => n.name === 'CHD')?.id ?? '';
      facade.toggleStatus(id);
      expect(facade.nodes().find((n) => n.id === id)?.status).toBe('ACTIVE');
      facade.removePending(id);
      expect(facade.nodes().find((n) => n.id === id)).toBeUndefined();
      expect(facade.dirty()).toBe(false);
    });

    it('un elemento nuevo con hijos no se puede quitar', () => {
      facade.add('BUSINESS', 'CHD', 'corp-chd');
      facade.add('CATEGORY', 'Hielo');
      const id = facade.nodes().find((n) => n.name === 'CHD')?.id ?? '';
      facade.removePending(id);
      expect(facade.nodes().some((n) => n.name === 'CHD')).toBe(true);
    });
  });

  describe('descartar', () => {
    it('sin cambios no hace nada ni pregunta', async () => {
      expect(await facade.discard()).toBe(false);
      expect(asked).toHaveLength(0);
    });

    it('pide confirmar (MSG-002); continuar editando conserva los cambios (CA-007)', async () => {
      facade.rename('neg-3', 'Otro');
      answer = false;
      expect(await facade.discard()).toBe(false);
      expect(asked).toEqual([MSG.discardChanges]);
      expect(facade.dirty()).toBe(true);
    });

    it('confirmar recupera lo guardado sin tocar registros (CA-006)', async () => {
      facade.rename('neg-3', 'Otro');
      facade.select('BUSINESS', 'neg-1');
      facade.add('CATEGORY', 'Agua');
      expect(await facade.discard()).toBe(true);
      expect(facade.dirty()).toBe(false);
      expect(names('BUSINESS')).toContain('Congelado');
      expect(names('CATEGORY')).toEqual(['Harina']);
      expect(repo.saves).toHaveLength(0);
    });

    it('salir con cambios pide confirmar y sin cambios no pregunta', async () => {
      expect(await facade.confirmLeave()).toBe(true);
      expect(asked).toHaveLength(0);
      facade.rename('neg-3', 'Otro');
      answer = false;
      expect(await facade.confirmLeave()).toBe(false);
    });
  });

  describe('guardar', () => {
    it('sin cambios avisa y no llama al servidor', async () => {
      expect(await facade.save()).toBe(false);
      expect(facade.notice()).toBe(MSG.nothingToSave);
      expect(repo.saves).toHaveLength(0);
    });

    it('confirma, avisa MSG-001 y la estructura mostrada es la confirmada', async () => {
      facade.rename('neg-3', 'Congelados');
      facade.select('BUSINESS', 'neg-1');
      facade.add('CATEGORY', 'Agua');
      expect(await facade.save()).toBe(true);
      expect(toasts).toEqual([MSG.saved]);
      expect(facade.dirty()).toBe(false);
      expect(names('BUSINESS')).toContain('Congelados');
      expect(item('CATEGORY', 'Agua')?.pending).toBeNull();
    });

    it('la selección sigue al elemento nuevo con su identidad definitiva', async () => {
      facade.add('BUSINESS', 'CHD', 'corp-chd');
      facade.add('CATEGORY', 'Hielo');
      await facade.save();
      expect(item('BUSINESS', 'CHD')?.selected).toBe(true);
      expect(item('CATEGORY', 'Hielo')?.selected).toBe(true);
      expect(item('CATEGORY', 'Hielo')?.node.id).not.toMatch(/^new:/);
    });

    it('un rechazo conserva la edición y señala cada elemento con su motivo', async () => {
      facade.rename('neg-3', 'Congelados');
      // Otra persona incorporó antes un Negocio con ese nombre: el servidor lo rechaza.
      repo.nodes = [
        ...repo.nodes,
        {
          id: 'neg-9',
          level: 'BUSINESS',
          parentId: null,
          name: 'congelados',
          status: 'ACTIVE',
          originId: 'corp-chd',
        },
      ];
      expect(await facade.save()).toBe(false);
      expect(facade.notice()).toBe(MSG.saveRejected);
      expect(item('BUSINESS', 'Congelados')?.error).toBe(MSG.duplicateName);
      expect(facade.dirty()).toBe(true);
      expect(toasts).toEqual([]);
    });

    it('sin permiso muestra MSG-003 y no guarda', async () => {
      facade.rename('neg-3', 'Otro');
      TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR');
      expect(await facade.save()).toBe(false);
      expect(facade.notice()).toBe(MSG.noPermission);
      expect(repo.saves).toHaveLength(0);
    });

    it('un guardado incierto avisa MSG-006 y al reintentar verifica antes de repetir', async () => {
      facade.rename('neg-3', 'Congelados');
      repo.saveError = new ServicesError('FAILED');
      expect(await facade.save()).toBe(false);
      expect(facade.notice()).toBe(MSG.saveUncertain);
      expect(facade.uncertain()).toBe(true);
      expect(facade.dirty()).toBe(true);

      repo.applied.set(
        repo.saves[0]?.operationId ?? '',
        repo.nodes.map((n) => (n.id === 'neg-3' ? { ...n, name: 'Congelados' } : n)),
      );
      repo.saveError = null;
      expect(await facade.save()).toBe(true);
      expect(repo.lookups).toHaveLength(1);
      expect(repo.saves).toHaveLength(1);
      expect(facade.uncertain()).toBe(false);
    });

    it('no admite dos guardados a la vez', async () => {
      facade.rename('neg-3', 'Congelados');
      let release: () => void = () => undefined;
      const gate = new Promise<void>((resolve) => (release = resolve));
      const original = repo.saveStructure.bind(repo);
      repo.saveStructure = async (c) => (await gate, original(c));
      const first = facade.save();
      await vi.waitFor(() => expect(facade.saving()).toBe(true));
      expect(await facade.save()).toBe(false);
      release();
      await first;
      expect(repo.saves).toHaveLength(1);
    });

    it('cada guardado usa una operación distinta', async () => {
      facade.rename('neg-3', 'Congelados');
      await facade.save();
      facade.rename('neg-3', 'Congelados 2');
      await facade.save();
      expect(new Set(repo.saves.map((s) => s.operationId)).size).toBe(2);
    });
  });

  it('un rol sin administración solo consulta', () => {
    TestBed.inject(CurrentUserStore).setRole('EDITOR');
    expect(facade.canAdminister()).toBe(false);
    expect(facade.add('BUSINESS', 'CHD', 'corp-chd')).toBe(false);
    facade.toggleStatus(idOf('Congelado'));
    expect(facade.rename('neg-3', 'X')).toBe(MSG.noPermission);
    expect(facade.dirty()).toBe(false);
  });
});
