import { TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConnectionStore } from '../../../../core/connectivity/connection.store';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import { RESULTS_ENTRY_MESSAGES as MSG } from '../../domain/results-entry.messages';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';
import {
  aChoiceQuestion,
  aForm,
  anInspection,
  aQuestion,
  FakeResultsEntryRepository,
} from '../../testing/fixtures';
import { ListPendingCapturesUseCase } from '../use-cases/list-pending-captures.use-case';
import { LoadAccessScopeUseCase } from '../use-cases/load-access-scope.use-case';
import { LoadDayInspectionsUseCase } from '../use-cases/load-day-inspections.use-case';
import { LoadProcessSetupUseCase } from '../use-cases/load-process-setup.use-case';
import { LoadProcessesUseCase } from '../use-cases/load-processes.use-case';
import { ResolveFormUseCase } from '../use-cases/resolve-form.use-case';
import { SaveInspectionUseCase } from '../use-cases/save-inspection.use-case';
import { SyncPendingCapturesUseCase } from '../use-cases/sync-pending-captures.use-case';
import { OfflineSyncFacade } from './offline-sync.facade';
import { ResultsEntryFacade } from './results-entry.facade';

const TODAY = '2026-09-08';

describe('ResultsEntryFacade', () => {
  let repo: FakeResultsEntryRepository;
  let facade: ResultsEntryFacade;
  let confirm: ConfirmService;

  const form = aForm([
    aQuestion({ id: 'a', name: 'Temperatura', required: true }),
    aQuestion({
      id: 'b',
      name: 'Presión',
      required: false,
      limits: { valueMin: 0, valueMax: 10, specMin: null, specMax: null },
    }),
    aChoiceQuestion({ id: 'c' }),
  ]);

  beforeEach(() => {
    localStorage.clear();
    repo = new FakeResultsEntryRepository();
    repo.resolution = { kind: 'single', form };
    TestBed.configureTestingModule({
      providers: [
        { provide: ResultsEntryRepositoryPort, useValue: repo },
        { provide: Clock, useValue: new FixedClock() },
        LoadAccessScopeUseCase,
        LoadProcessesUseCase,
        LoadProcessSetupUseCase,
        ResolveFormUseCase,
        LoadDayInspectionsUseCase,
        SaveInspectionUseCase,
        ListPendingCapturesUseCase,
        SyncPendingCapturesUseCase,
        OfflineSyncFacade,
        ResultsEntryFacade,
      ],
    });
    facade = TestBed.inject(ResultsEntryFacade);
    confirm = TestBed.inject(ConfirmService);
  });

  async function openWorkspace(): Promise<void> {
    await facade.init();
    facade.selectBusiness('b1');
    await facade.selectSite('s1');
    await facade.openProcess({ id: 'p1', label: 'Cocina - Prensa' });
  }

  describe('contexto', () => {
    it('al iniciar carga el alcance y deja el contexto listo (CU-BC03-01 paso 1)', async () => {
      expect(facade.contextState()).toBe('loading');
      await facade.init();
      expect(facade.contextState()).toBe('ready');
      expect(facade.businesses().map((b) => b.label)).toEqual(['HyAP', 'Omega']);
    });

    it('un Editor sin asignaciones ingresa sin datos (MSG-031, CA-CD-03-029)', async () => {
      TestBed.inject(CurrentUserStore).setRole('EDITOR');
      repo.scope = { businesses: [] };
      await facade.init();
      expect(facade.contextState()).toBe('no-scope');
      expect(facade.noScopeMessage).toBe(MSG.noScopeAssigned);
    });

    it('el Administrador accede integralmente aun sin asignaciones', async () => {
      repo.scope = { businesses: [] };
      await facade.init();
      expect(facade.contextState()).toBe('ready');
    });

    it('elegir Negocio habilita sus Sedes y limpia las dependientes', async () => {
      await facade.init();
      facade.selectBusiness('b1');
      expect(facade.sites().map((s) => s.label)).toEqual(['Callao', 'Pisco']);
      await facade.selectSite('s1');
      expect(facade.visibleGroups()).toHaveLength(2);
      facade.selectBusiness('b2');
      expect(facade.siteId()).toBe('');
      expect(facade.visibleGroups()).toHaveLength(0);
    });

    it('elegir Sede carga todas sus categorías y el filtro las acota', async () => {
      await facade.init();
      facade.selectBusiness('b1');
      await facade.selectSite('s1');
      expect(facade.categories().map((c) => c.label)).toEqual(['Harina', 'Agua']);
      facade.setCategoryFilter('agua');
      expect(facade.visibleGroups().map((g) => g.category.label)).toEqual(['Agua']);
    });

    it('la etiqueta de contexto une Negocio y Sede', async () => {
      await facade.init();
      facade.selectBusiness('b1');
      await facade.selectSite('s1');
      expect(facade.contextBadge()).toBe('HyAP · Callao');
    });
  });

  describe('captura', () => {
    it('al abrir un Proceso toma el primer Equipo y Tipo, la fecha de hoy y resuelve el Formulario', async () => {
      await openWorkspace();
      expect(facade.screen()).toBe('workspace');
      expect(facade.equipmentId()).toBe('e1');
      expect(facade.formTypeId()).toBe('CTP');
      expect(facade.date()).toBe(TODAY);
      expect(facade.form()?.formSedeId).toBe('form-1');
      expect(facade.workspaceState()).toBe('ready');
    });

    it('resuelve el Formulario por Equipo + Negocio/Sede + Tipo, sin pedir nombre (RN-017)', async () => {
      await openWorkspace();
      expect(repo.lookups[0]).toEqual({
        businessId: 'b1',
        siteId: 's1',
        processId: 'p1',
        equipmentId: 'e1',
        formTypeId: 'CTP',
      });
    });

    it('abrir un Proceso no crea Inspecciones (RN-011)', async () => {
      await openWorkspace();
      expect(repo.saved).toHaveLength(0);
      expect(repo.savedLocal).toHaveLength(0);
    });

    it('sin Formulario activo bloquea la captura con MSG-021 (CA-CD-03-011)', async () => {
      repo.resolution = { kind: 'none' };
      await openWorkspace();
      expect(facade.form()).toBeNull();
      expect(facade.formNotice()).toBe(MSG.noActiveForm);
    });

    it('con más de un Formulario activo no elige ninguno: MSG-022 (CA-CD-03-012)', async () => {
      repo.resolution = { kind: 'ambiguous' };
      await openWorkspace();
      expect(facade.form()).toBeNull();
      expect(facade.formNotice()).toBe(MSG.ambiguousForm);
    });

    it('una Hora sin registro presenta campos vacíos sin crear nada (CA-CD-03-003)', async () => {
      await openWorkspace();
      await facade.selectHour('09:00');
      expect(facade.draft()).toEqual({ a: '', b: '', c: '' });
      expect(facade.currentInspection()).toBeNull();
      expect(facade.dirty()).toBe(false);
      expect(repo.saved).toHaveLength(0);
    });

    it('una Hora guardada recupera exclusivamente sus valores (CA-CD-03-005)', async () => {
      repo.inspections = [
        anInspection({ a: '91.5' }, { time: '08:00' }),
        anInspection({ a: '93.0' }, { time: '09:00' }),
      ];
      await openWorkspace();
      await facade.selectHour('08:00');
      expect(facade.draft()['a']).toBe('91.5');
      await facade.selectHour('09:00');
      expect(facade.draft()['a']).toBe('93.0');
      await facade.selectHour('08:00');
      expect(facade.draft()['a']).toBe('91.5');
    });

    it('marca como registradas solo las Horas con Respuestas vigentes', async () => {
      repo.inspections = [
        anInspection({ a: '91' }, { time: '08:00' }),
        anInspection({ a: null }, { time: '09:00' }),
      ];
      await openWorkspace();
      expect([...facade.registeredTimes()]).toEqual(['08:00']);
    });

    it('las Horas guardadas con minutos aparecen como intermedias en orden cronológico', async () => {
      repo.inspections = [anInspection({ a: '91' }, { time: '08:30' })];
      await openWorkspace();
      const times = facade.slots().map((s) => s.time);
      expect(times.indexOf('08:30')).toBe(times.indexOf('08:00') + 1);
    });

    it('con el día actual la grilla se ancla en la hora actual (12:30 de Lima)', async () => {
      await openWorkspace();
      expect(facade.hourAnchor()).toBe('12:00');
    });

    it('los cambios de Equipo y Tipo recuperan el Formulario correspondiente', async () => {
      await openWorkspace();
      await facade.selectEquipment('e2');
      expect(repo.lookups.at(-1)?.equipmentId).toBe('e2');
      await facade.selectFormType('CTQ');
      expect(repo.lookups.at(-1)?.formTypeId).toBe('CTQ');
    });
  });

  describe('Nueva Inspección', () => {
    beforeEach(async () => {
      repo.inspections = [anInspection({ a: '91' }, { time: '08:00' })];
      await openWorkspace();
    });

    it('prepara una Hora nueva sin crear filas hasta Guardar (CA-CD-03-004)', async () => {
      const r = await facade.createInspection('10:30');
      expect(r).toEqual({ ok: true });
      expect(facade.selectedTime()).toBe('10:30');
      expect(facade.slots().find((s) => s.time === '10:30')?.intermediate).toBe(true);
      expect(facade.draft()).toEqual({ a: '', b: '', c: '' });
      expect(repo.saved).toHaveLength(0);
    });

    it('si la Hora ya tiene Inspección, recupera la existente (FA-01.3)', async () => {
      await facade.createInspection('08:00');
      expect(facade.selectedTime()).toBe('08:00');
      expect(facade.draft()['a']).toBe('91');
    });

    it('rechaza una hora vacía o inválida', async () => {
      expect(await facade.createInspection('')).toMatchObject({ ok: false });
      expect(await facade.createInspection('25:61')).toMatchObject({ ok: false });
    });

    it('en una fecha futura no permite preparar captura: MSG-028', async () => {
      await facade.setDate('2026-09-09');
      expect(await facade.createInspection('10:00')).toEqual({ ok: false, error: MSG.futureDate });
    });

    it('en un día cerrado no permite capturas nuevas: MSG-078 (CA-CD-03-042)', async () => {
      await facade.setDate('2026-09-07');
      expect(await facade.createInspection('10:00')).toEqual({ ok: false, error: MSG.dayClosed });
    });
  });

  describe('cambios sin guardar (MSG-002)', () => {
    beforeEach(async () => {
      repo.inspections = [
        anInspection({ a: '91' }, { time: '08:00' }),
        anInspection({ a: '93' }, { time: '09:00' }),
      ];
      await openWorkspace();
      await facade.selectHour('08:00');
      facade.setAnswer('a', '95');
    });

    it('detecta el cambio como pendiente de guardar', () => {
      expect(facade.dirty()).toBe(true);
    });

    it('al cambiar de Hora pide confirmar y, si se continúa editando, conserva la captura (CA-CD-03-037)', async () => {
      const pending = facade.selectHour('09:00');
      expect(confirm.request()?.message).toBe(MSG.discardChanges);
      confirm.resolve(false);
      await pending;
      expect(facade.selectedTime()).toBe('08:00');
      expect(facade.draft()['a']).toBe('95');
    });

    it('al confirmar el descarte retira solo los cambios locales y navega (CA-CD-03-036)', async () => {
      const pending = facade.selectHour('09:00');
      confirm.resolve(true);
      await pending;
      expect(facade.selectedTime()).toBe('09:00');
      expect(facade.draft()['a']).toBe('93');
      expect(repo.saved).toHaveLength(0);
    });

    it('también protege el cambio de Fecha, Equipo, Tipo y volver al contexto', async () => {
      for (const action of [
        () => facade.setDate('2026-09-07'),
        () => facade.selectEquipment('e2'),
        () => facade.selectFormType('CTQ'),
        () => facade.back(),
      ]) {
        const pending = action();
        expect(confirm.request()).not.toBeNull();
        confirm.resolve(false);
        await pending;
        expect(facade.draft()['a']).toBe('95');
        expect(facade.screen()).toBe('workspace');
      }
    });

    it('sin cambios no pregunta nada', async () => {
      const discard = facade.selectHour('09:00');
      confirm.resolve(true);
      await discard;
      expect(facade.dirty()).toBe(false);
      await facade.selectHour('08:00');
      expect(confirm.request()).toBeNull();
      expect(facade.selectedTime()).toBe('08:00');
    });
  });

  describe('guardar', () => {
    beforeEach(async () => {
      await openWorkspace();
      await facade.createInspection('10:00');
    });

    it('guarda, confirma con MSG-017 y deja la Hora como registrada (CA-CD-03-001)', async () => {
      facade.setAnswer('a', '92');
      await facade.save();
      expect(repo.saved).toHaveLength(1);
      expect(TestBed.inject(ToastService).current()).toMatchObject({
        text: MSG.saved,
        kind: 'success',
      });
      expect(facade.registeredTimes().has('10:00')).toBe(true);
      expect(facade.dirty()).toBe(false);
      expect(facade.currentInspection()?.sync).toBe('SYNCED');
    });

    it('con errores bloquea, señala el primer campo y no escribe (CA-CD-03-013)', async () => {
      await facade.save();
      expect(repo.saved).toHaveLength(0);
      expect(facade.visibleIssues()['a']?.errors).toEqual([MSG.required]);
      expect(facade.focusRequest()?.questionId).toBe('a');
    });

    it('un valor fuera del Rango de Valor se señala y conserva el resto de la captura (CA-CD-03-015)', async () => {
      facade.setAnswer('a', '999');
      facade.setAnswer('b', '5');
      await facade.save();
      expect(repo.saved).toHaveLength(0);
      expect(facade.visibleIssues()['a']?.errors).toHaveLength(1);
      expect(facade.draft()['b']).toBe('5');
    });

    it('fuera de Especificación avisa pero guarda (RN-027)', async () => {
      facade.setAnswer('a', '100');
      expect(facade.visibleIssues()['a']?.warnings).toHaveLength(1);
      await facade.save();
      expect(repo.saved).toHaveLength(1);
      expect(facade.visibleIssues()['a']?.warnings).toHaveLength(1);
    });

    it('no muestra errores de campos que el usuario aún no tocó', () => {
      expect(facade.visibleIssues()['a']?.errors).toEqual([]);
    });

    it('sin ninguna Respuesta válida muestra MSG-079 (CA-CD-03-040)', async () => {
      repo.resolution = { kind: 'single', form: aForm([aQuestion({ id: 'a' })]) };
      await facade.selectFormType('CTQ');
      await facade.createInspection('11:00');
      await facade.save();
      expect(facade.formAlert()).toBe(MSG.atLeastOneAnswer);
    });

    it('sin confirmación del servidor muestra MSG-029 y conserva la captura (CA-CD-03-025)', async () => {
      repo.failSave = true;
      facade.setAnswer('a', '92');
      await facade.save();
      expect(facade.formAlert()).toBe(MSG.saveNotConfirmed);
      expect(facade.draft()['a']).toBe('92');
      expect(facade.dirty()).toBe(true);
      expect(TestBed.inject(ToastService).current()).toBeNull();
    });

    it('si la Hora ya existía en el servidor muestra MSG-027 sin sobrescribir (CA-CD-03-023)', async () => {
      repo.duplicateOnSave = true;
      facade.setAnswer('a', '92');
      await facade.save();
      expect(facade.formAlert()).toBe(MSG.duplicateInspection);
      expect(facade.draft()['a']).toBe('92');
    });

    it('escribir limpia el aviso anterior del formulario', async () => {
      repo.failSave = true;
      facade.setAnswer('a', '92');
      await facade.save();
      facade.setAnswer('a', '93');
      expect(facade.formAlert()).toBeNull();
    });

    it('no permite guardar dos veces a la vez', async () => {
      facade.setAnswer('a', '92');
      await Promise.all([facade.save(), facade.save()]);
      expect(repo.saved).toHaveLength(1);
    });

    it('sin conexión guarda localmente con MSG-019 y queda por sincronizar (CA-CD-03-007)', async () => {
      TestBed.inject(ConnectionStore).setSimulatedOffline(true);
      facade.setAnswer('a', '92');
      await facade.save();
      expect(repo.saved).toHaveLength(0);
      expect(repo.savedLocal).toHaveLength(1);
      expect(TestBed.inject(ToastService).current()?.text).toBe(MSG.savedLocally);
      expect(facade.currentInspection()?.sync).toBe('PENDING');
    });

    it('corregir una Inspección existente la actualiza sin crear otra (CA-CD-04-001)', async () => {
      facade.setAnswer('a', '92');
      await facade.save();
      facade.setAnswer('a', '93');
      await facade.save();
      expect(repo.saved.map((c) => c.mode)).toEqual(['create', 'update']);
      expect(facade.inspections().filter((i) => i.time === '10:00')).toHaveLength(1);
    });
  });

  describe('día y permisos', () => {
    beforeEach(async () => {
      repo.inspections = [anInspection({ a: '91' }, { time: '08:00', date: '2026-09-07' })];
      await openWorkspace();
    });

    it('el día actual es editable con permiso y Formulario activo', async () => {
      await facade.selectHour('08:00').catch(() => undefined);
      expect(facade.editState().editable).toBe(true);
    });

    it('un día anterior es de solo consulta con MSG-078, aun para el Administrador (RN-041)', async () => {
      await facade.setDate('2026-09-07');
      await facade.selectHour('08:00');
      expect(facade.editState()).toEqual({ editable: false, reason: MSG.dayClosed });
      expect(facade.draft()['a']).toBe('91');
    });

    it('una fecha futura no admite captura: MSG-028 (CA-CD-03-024)', async () => {
      await facade.setDate('2026-09-09');
      expect(facade.editState().reason).toBe(MSG.futureDate);
    });

    it('el Visualizador consulta sin registrar (CA-CD-03-028)', () => {
      TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR');
      expect(facade.canRegister()).toBe(false);
      expect(facade.editState().editable).toBe(false);
    });

    it('un Formulario inactivo es de solo lectura con MSG-030', async () => {
      repo.resolution = { kind: 'single', form: { ...form, status: 'INACTIVE' } };
      await facade.selectFormType('CTQ');
      expect(facade.editState()).toEqual({ editable: false, reason: MSG.inactiveForm });
    });
  });

  describe('errores de carga', () => {
    it('si falla recuperar el día muestra estado de error y permite reintentar', async () => {
      repo.failDayLoad = true;
      await openWorkspace();
      expect(facade.workspaceState()).toBe('error');
      repo.failDayLoad = false;
      await facade.retryWorkspace();
      expect(facade.workspaceState()).toBe('ready');
    });
  });
});
