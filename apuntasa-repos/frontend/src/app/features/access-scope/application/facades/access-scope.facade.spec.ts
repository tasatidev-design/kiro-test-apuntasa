import { TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import { ACCESS_MESSAGES as MSG } from '../../domain/access-scope.messages';
import { AccessScopeError } from '../../domain/models/access-scope.model';
import { AccessScopeRepositoryPort } from '../../domain/ports/access-scope.repository.port';
import {
  FakeAccessScopeRepository,
  USER_ADMIN,
  USER_OPERATOR,
  USER_VIEWER,
} from '../../testing/fixtures';
import {
  LoadAssignmentsUseCase,
  LoadScopeCatalogUseCase,
  SaveScopeUseCase,
  SearchUsersUseCase,
} from '../use-cases/access-scope-use-cases';
import { AccessScopeFacade } from './access-scope.facade';

describe('AccessScopeFacade', () => {
  let repo: FakeAccessScopeRepository;
  let facade: AccessScopeFacade;
  let answer = true;
  const asked: string[] = [];
  const toasts: string[] = [];

  beforeEach(async () => {
    answer = true;
    asked.length = 0;
    toasts.length = 0;
    repo = new FakeAccessScopeRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: AccessScopeRepositoryPort, useValue: repo },
        { provide: Clock, useValue: new FixedClock() },
        {
          provide: ConfirmService,
          useValue: {
            ask: (r: { message: string }) => (asked.push(r.message), Promise.resolve(answer)),
          },
        },
        { provide: ToastService, useValue: { show: (t: string) => toasts.push(t) } },
        SearchUsersUseCase,
        LoadScopeCatalogUseCase,
        LoadAssignmentsUseCase,
        SaveScopeUseCase,
        AccessScopeFacade,
      ],
    });
    facade = TestBed.inject(AccessScopeFacade);
    await facade.init();
  });

  /** Completa el formulario: Negocio(s), Sede(s) y Tipo(s) con casillas, más la vigencia. */
  const fill = (
    types: string[],
    start = '2026-09-01',
    end = '',
    scope: { businesses?: string[]; sites?: string[] } = {},
  ) => {
    for (const b of scope.businesses ?? ['b1']) facade.toggleBusiness(b);
    for (const site of scope.sites ?? ['s1']) facade.toggleSite(site);
    for (const t of types) facade.toggleFormType(t);
    facade.setStart(start);
    facade.setEnd(end);
  };
  const row = (key: string) => facade.rows().find((r) => r.key === key);

  describe('carga y búsqueda', () => {
    it('carga el catálogo y lista los Usuarios existentes', () => {
      expect(facade.catalogState()).toBe('ready');
      expect(facade.usersState()).toBe('ready');
      expect(facade.users()).toHaveLength(3);
      expect(facade.selected()).toBeNull();
    });

    it('busca por nombre o identificador', async () => {
      await facade.search('kdextre');
      expect(facade.users().map((u) => u.username)).toEqual(['KDEXTRE']);
      expect(facade.query()).toBe('kdextre');
    });

    it('si falla la búsqueda queda en error', async () => {
      repo.failUsers = true;
      await facade.search('x');
      expect(facade.usersState()).toBe('error');
    });

    it('si falla el catálogo queda en error', async () => {
      repo.failCatalog = true;
      await facade.init();
      expect(facade.catalogState()).toBe('error');
    });
  });

  describe('destinatario', () => {
    it('al seleccionar un Usuario recupera sus asignaciones, vigentes e históricas', async () => {
      await facade.selectUser(USER_OPERATOR);
      expect(facade.selected()).toBe(USER_OPERATOR);
      expect(
        facade
          .rows()
          .map((r) => r.status)
          .sort(),
      ).toEqual(['CURRENT', 'EXPIRED', 'FUTURE']);
    });

    it('otro Usuario trae solo sus asignaciones, sin arrastrar las anteriores (CA-004)', async () => {
      await facade.selectUser(USER_OPERATOR);
      await facade.selectUser(USER_VIEWER);
      expect(facade.rows()).toHaveLength(1);
      expect(facade.rows()[0]?.business.label).toBe('Omega');
    });

    it('con cambios sin guardar pide confirmar antes de cambiar de Usuario (MSG-002)', async () => {
      await facade.selectUser(USER_OPERATOR);
      fill(['CTQ']);
      facade.addToSummary();
      answer = false;
      expect(await facade.selectUser(USER_VIEWER)).toBe(false);
      expect(asked).toEqual([MSG.discardChanges]);
      expect(facade.selected()).toBe(USER_OPERATOR);
      expect(facade.pendingCount()).toBe(1);
      answer = true;
      expect(await facade.selectUser(USER_VIEWER)).toBe(true);
      expect(facade.pendingCount()).toBe(0);
    });

    it('un Administrador tiene acceso integral', async () => {
      await facade.selectUser(USER_ADMIN);
      expect(facade.integralAccess()).toBe(true);
      await facade.selectUser(USER_OPERATOR);
      expect(facade.integralAccess()).toBe(false);
    });

    it('si fallan las asignaciones queda en error y permite reintentar', async () => {
      repo.failAssignments = true;
      await facade.selectUser(USER_OPERATOR);
      expect(facade.assignmentsState()).toBe('error');
      repo.failAssignments = false;
      await facade.retryAssignments();
      expect(facade.assignmentsState()).toBe('ready');
    });
  });

  describe('formulario (casillas)', () => {
    it('al elegir Negocios se ofrecen las Sedes de todos ellos', () => {
      expect(facade.sites()).toEqual([]);
      facade.toggleBusiness('b1');
      expect(facade.sites().map((x) => x.label)).toEqual(['Callao', 'Chimbote']);
      facade.toggleBusiness('b2');
      expect(facade.sites().map((x) => x.label)).toEqual(['Callao', 'Chimbote', 'Pucusana']);
      expect(facade.sites().find((x) => x.label === 'Pucusana')?.businessId).toBe('b2');
    });

    it('los Tipos se ofrecen solo cuando hay una Sede elegida', () => {
      facade.toggleBusiness('b1');
      expect(facade.formTypes()).toEqual([]);
      facade.toggleSite('s1');
      expect(facade.formTypes().map((t) => t.label)).toEqual(['CTP', 'CTQ', 'Pruebas']);
    });

    it('quitar un Negocio retira sus Sedes elegidas, y sin Sedes se limpian los Tipos', () => {
      facade.toggleBusiness('b1');
      facade.toggleBusiness('b2');
      facade.toggleSite('s1');
      facade.toggleSite('s3');
      facade.toggleFormType('CTP');
      facade.toggleBusiness('b2');
      expect(facade.form().siteIds).toEqual(['s1']);
      expect(facade.form().formTypeIds).toEqual(['CTP']);
      facade.toggleBusiness('b1');
      expect(facade.form().siteIds).toEqual([]);
      expect(facade.form().formTypeIds).toEqual([]);
    });

    it('cada casilla se puede marcar y desmarcar', () => {
      facade.toggleBusiness('b1');
      facade.toggleBusiness('b1');
      expect(facade.form().businessIds).toEqual([]);
      facade.toggleBusiness('b1');
      facade.toggleSite('s1');
      facade.toggleFormType('CTP');
      facade.toggleFormType('CTQ');
      facade.toggleFormType('CTP');
      expect(facade.form().formTypeIds).toEqual(['CTQ']);
    });

    it('el resumen de la selección lista lo elegido en cada nivel', () => {
      facade.toggleBusiness('b1');
      facade.toggleBusiness('b2');
      facade.toggleSite('s1');
      facade.toggleSite('s3');
      facade.toggleFormType('CTP');
      expect(facade.selectionSummary()).toEqual({
        businesses: ['HyAP', 'Omega'],
        sites: ['Callao', 'Pucusana'],
        formTypes: ['CTP'],
      });
    });
  });

  describe('sin Usuario seleccionado', () => {
    it('agregar al resumen señala el campo Usuario (MSG-043) y no agrega nada', () => {
      fill(['CTQ']);
      expect(facade.addToSummary()).toBe(false);
      expect(facade.formErrors().user).toBe(MSG.userRequired);
      expect(facade.dirty()).toBe(false);
    });

    it('Guardar señala el campo Usuario (MSG-043), no abre la confirmación y no llama al servidor (CA-006)', () => {
      facade.beginSave();
      expect(facade.formErrors().user).toBe(MSG.userRequired);
      expect(facade.confirming()).toBe(false);
      expect(repo.saves).toHaveLength(0);
    });

    it('seleccionar un Usuario retira el error y habilita la configuración', async () => {
      facade.beginSave();
      await facade.selectUser(USER_OPERATOR);
      fill(['CTQ']);
      expect(facade.addToSummary()).toBe(true);
      expect(facade.formErrors().user).toBeUndefined();
    });
  });

  describe('agregar al resumen', () => {
    beforeEach(() => facade.selectUser(USER_OPERATOR));

    it('un Negocio elegido sin ninguna de sus Sedes se señala, no se ignora (MSG-044)', () => {
      fill(['CTQ'], '2026-09-01', '', { businesses: ['b1', 'b2'], sites: ['s1'] });
      expect(facade.addToSummary()).toBe(false);
      expect(facade.formErrors().combination).toBe(MSG.combinationIncomplete);
      expect(facade.dirty()).toBe(false);
    });

    it('sin Tipo o sin Sede elegidos la combinación está incompleta (MSG-044)', () => {
      facade.toggleBusiness('b1');
      facade.setStart('2026-09-01');
      expect(facade.addToSummary()).toBe(false);
      facade.toggleSite('s1');
      expect(facade.addToSummary()).toBe(false);
      expect(facade.formErrors().combination).toBe(MSG.combinationIncomplete);
    });

    it('sin Fecha Inicio se señala bajo ese campo (MSG-073)', () => {
      fill(['CTQ'], '');
      expect(facade.addToSummary()).toBe(false);
      expect(facade.formErrors().start).toBe(MSG.startRequired);
    });

    it('Fecha Fin anterior al Inicio se señala bajo Fin (MSG-045)', () => {
      fill(['CTQ'], '2026-09-10', '2026-09-01');
      expect(facade.addToSummary()).toBe(false);
      expect(facade.formErrors().end).toBe(MSG.endBeforeStart);
    });

    it('un solape con una vigencia existente se rechaza (MSG-046)', () => {
      fill(['CTP'], '2026-06-01');
      expect(facade.addToSummary()).toBe(false);
      expect(facade.formErrors().period).toBe(MSG.overlap);
      expect(facade.dirty()).toBe(false);
    });

    it('es todo o nada: si un Tipo se solapa, no se agrega ninguno', () => {
      fill(['CTP', 'CTQ'], '2026-06-01');
      expect(facade.addToSummary()).toBe(false);
      expect(facade.pendingCount()).toBe(0);
    });

    it('un Tipo genera una fila explícita; no se cruzan combinaciones (CA-014)', () => {
      fill(['CTQ', 'PRUEBAS']);
      expect(facade.addToSummary()).toBe(true);
      const fresh = facade.rows().filter((r) => r.pending === 'NEW');
      expect(fresh.map((r) => r.formType.label).sort()).toEqual(['CTQ', 'Pruebas']);
      expect(fresh.every((r) => r.site.label === 'Callao' && r.business.label === 'HyAP')).toBe(
        true,
      );
      expect(facade.pendingCount()).toBe(2);
      expect(repo.saves).toHaveLength(0);
    });

    it('tras agregar conserva Negocio y Sede y limpia Tipos y fechas', () => {
      fill(['CTQ'], '2026-09-01', '2026-12-31');
      facade.addToSummary();
      expect(facade.form()).toMatchObject({
        businessIds: ['b1'],
        siteIds: ['s1'],
        formTypeIds: [],
        start: '',
        end: '',
      });
    });

    it('dos filas nuevas de la misma combinación que se solapan se rechazan', () => {
      fill(['CTQ'], '2026-09-01');
      facade.addToSummary();
      facade.toggleFormType('CTQ');
      facade.setStart('2026-10-01');
      expect(facade.addToSummary()).toBe(false);
      expect(facade.formErrors().period).toBe(MSG.overlap);
    });

    it('editar un campo retira su error', () => {
      fill(['CTQ'], '');
      facade.addToSummary();
      facade.setStart('2026-09-01');
      expect(facade.formErrors().start).toBeUndefined();
    });

    it('quitar una fila nueva no deja rastro', () => {
      fill(['CTQ']);
      facade.addToSummary();
      facade.removeNew(facade.rows()[0]?.key ?? '');
      expect(facade.dirty()).toBe(false);
    });
  });

  describe('modificar vigencia', () => {
    beforeEach(() => facade.selectUser(USER_OPERATOR));
    const close = (overrides = {}) => ({
      start: '2026-01-01',
      end: '2026-12-31',
      reason: 'Cierre por traslado',
      ...overrides,
    });

    it('cerrar una vigencia conserva el Inicio, exige motivo y queda pendiente', () => {
      expect(facade.modifyPeriod('a1', close())).toBeNull();
      expect(row('a1')).toMatchObject({
        pending: 'EDITED',
        end: '2026-12-31',
        original: { start: '2026-01-01', end: null },
        reason: 'Cierre por traslado',
      });
    });

    it('sin motivo se rechaza', () => {
      expect(facade.modifyPeriod('a1', close({ reason: ' ' }))).toBe(MSG.reasonRequired);
      expect(facade.dirty()).toBe(false);
    });

    it('el Inicio de una vigencia utilizada no se reescribe (MSG-042)', () => {
      expect(facade.modifyPeriod('a1', close({ start: '2026-03-01' }))).toBe(MSG.startUsed);
    });

    it('un Fin anterior al Inicio se rechaza (MSG-045)', () => {
      expect(facade.modifyPeriod('a1', close({ end: '2025-12-31' }))).toBe(MSG.endBeforeStart);
    });

    it('extender hasta solaparse con otra vigencia se rechaza (MSG-046)', () => {
      repo.assignments.push({
        ...repo.assignments[0]!,
        id: 'a9',
        start: '2026-12-01',
        end: null,
        userId: 'u1',
      });
      return facade.retryAssignments().then(() => {
        expect(
          facade.modifyPeriod('a2', { start: '2025-06-01', end: '2026-12-15', reason: 'x' }),
        ).toBeNull();
        expect(facade.modifyPeriod('a1', close({ end: '2026-12-31' }))).toBe(MSG.overlap);
      });
    });

    it('dejar los mismos valores no es un cambio; restablecer lo deshace', () => {
      facade.modifyPeriod('a1', close());
      facade.revertModification('a1');
      expect(facade.dirty()).toBe(false);
      expect(
        facade.modifyPeriod('a1', { start: '2026-01-01', end: null, reason: 'nada' }),
      ).toBeNull();
      expect(facade.dirty()).toBe(false);
    });

    it('una asignación inexistente se rechaza', () => {
      expect(facade.modifyPeriod('zzz', close())).toBe(MSG.assignmentMissing);
    });

    it('al cerrar la vigencia de una asignación, deja de estar vigente', () => {
      facade.modifyPeriod('a1', close({ end: '2026-09-01' }));
      expect(row('a1')?.status).toBe('EXPIRED');
    });
  });

  describe('guardar', () => {
    beforeEach(() => facade.selectUser(USER_OPERATOR));

    it('sin cambios avisa que no hay nada que guardar', () => {
      facade.beginSave();
      expect(facade.notice()).toBe(MSG.nothingToSave);
      expect(facade.confirming()).toBe(false);
    });

    it('con cambios abre la confirmación; cancelar conserva la selección sin guardar (FA-01)', () => {
      fill(['CTQ']);
      facade.addToSummary();
      facade.beginSave();
      expect(facade.confirming()).toBe(true);
      facade.cancelConfirm();
      expect(facade.confirming()).toBe(false);
      expect(facade.pendingCount()).toBe(1);
      expect(repo.saves).toHaveLength(0);
    });

    it('confirmar guarda, avisa MSG-040 y deja la vista con lo confirmado', async () => {
      fill(['CTQ', 'PRUEBAS']);
      facade.addToSummary();
      facade.beginSave();
      expect(await facade.confirmSave()).toBe(true);
      expect(toasts).toEqual([MSG.saved]);
      expect(facade.dirty()).toBe(false);
      expect(facade.rows()).toHaveLength(5);
      expect(facade.rows().every((r) => r.pending === null)).toBe(true);
      expect(facade.confirming()).toBe(false);
    });

    it('guarda cierres y altas en una sola operación', async () => {
      facade.modifyPeriod('a1', { start: '2026-01-01', end: '2026-08-31', reason: 'Cierre' });
      fill(['CTP'], '2026-09-01');
      expect(facade.addToSummary()).toBe(true);
      facade.beginSave();
      await facade.confirmSave();
      expect(repo.saves).toHaveLength(1);
      expect(repo.saves[0]?.changes.modified).toHaveLength(1);
      expect(repo.saves[0]?.changes.created).toHaveLength(1);
    });

    it('un rechazo del servidor conserva la edición y señala la fila', async () => {
      fill(['CTQ']);
      facade.addToSummary();
      // Otra persona asignó antes la misma combinación: el servidor lo rechaza.
      repo.assignments.push({
        ...repo.assignments[0]!,
        id: 'a8',
        formType: { id: 'CTQ', label: 'CTQ' },
        start: '2026-08-01',
        end: null,
      });
      facade.beginSave();
      expect(await facade.confirmSave()).toBe(false);
      expect(facade.notice()).toBe(MSG.saveRejected);
      const fresh = facade.rows().find((r) => r.pending === 'NEW');
      expect(fresh?.error).toBe(MSG.overlap);
      expect(facade.dirty()).toBe(true);
      expect(toasts).toEqual([]);
    });

    it('un guardado incierto avisa MSG-074 y al reintentar verifica antes de repetir', async () => {
      fill(['CTQ']);
      facade.addToSummary();
      facade.beginSave();
      repo.saveError = new AccessScopeError('FAILED');
      expect(await facade.confirmSave()).toBe(false);
      expect(facade.notice()).toBe(MSG.saveUncertain);
      expect(facade.uncertain()).toBe(true);
      expect(facade.dirty()).toBe(true);

      repo.applied.set(repo.saves[0]?.changes.operationId ?? '', [...repo.assignments]);
      repo.saveError = null;
      facade.beginSave();
      expect(await facade.confirmSave()).toBe(true);
      expect(repo.lookups).toHaveLength(1);
      expect(repo.saves).toHaveLength(1);
      expect(facade.uncertain()).toBe(false);
    });

    it('no admite dos guardados a la vez', async () => {
      fill(['CTQ']);
      facade.addToSummary();
      facade.beginSave();
      let release: () => void = () => undefined;
      const gate = new Promise<void>((resolve) => (release = resolve));
      const original = repo.saveScope.bind(repo);
      repo.saveScope = async (u, c) => (await gate, original(u, c));
      const first = facade.confirmSave();
      await vi.waitFor(() => expect(facade.saving()).toBe(true));
      expect(await facade.confirmSave()).toBe(false);
      release();
      await first;
      expect(repo.saves).toHaveLength(1);
    });
  });

  describe('permisos', () => {
    it('sin ALCANCES_ADMINISTRAR solo consulta: no agrega, no guarda (MSG-003)', async () => {
      TestBed.inject(CurrentUserStore).setRole('EDITOR');
      await facade.selectUser(USER_OPERATOR);
      expect(facade.canAdminister()).toBe(false);
      fill(['CTQ']);
      expect(facade.addToSummary()).toBe(false);
      expect(facade.formErrors().combination).toBe(MSG.noPermission);
      facade.beginSave();
      expect(facade.notice()).toBe(MSG.noPermission);
      expect(facade.modifyPeriod('a1', { start: '2026-01-01', end: null, reason: 'x' })).toBe(
        MSG.noPermission,
      );
      expect(repo.saves).toHaveLength(0);
    });
  });

  it('salir con cambios pide confirmar y sin cambios no pregunta', async () => {
    await facade.selectUser(USER_OPERATOR);
    expect(await facade.confirmDiscard()).toBe(true);
    expect(asked).toHaveLength(0);
    fill(['CTQ']);
    facade.addToSummary();
    answer = false;
    expect(await facade.confirmDiscard()).toBe(false);
    answer = true;
    expect(await facade.confirmDiscard()).toBe(true);
    expect(facade.dirty()).toBe(false);
  });
});
