import { TestBed } from '@angular/core/testing';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import { RESULTS_ENTRY_MESSAGES as MSG } from '../../domain/results-entry.messages';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';
import {
  aForm,
  anInspection,
  aQuestion,
  aTextQuestion,
  FakeResultsEntryRepository,
} from '../../testing/fixtures';
import { SaveInspectionUseCase, type SaveInspectionInput } from './save-inspection.use-case';

describe('SaveInspectionUseCase', () => {
  let repo: FakeResultsEntryRepository;
  let useCase: SaveInspectionUseCase;

  const form = aForm([
    aQuestion({ id: 'a', required: true }),
    aQuestion({ id: 'b' }),
    aTextQuestion({ id: 't' }),
  ]);
  const input = (overrides: Partial<SaveInspectionInput> = {}): SaveInspectionInput => ({
    form,
    draft: { a: '92', b: '', t: '' },
    existing: null,
    date: '2026-09-08',
    time: '10:00',
    label: 'Cocina · CTP',
    online: true,
    canRegister: true,
    ...overrides,
  });

  beforeEach(() => {
    repo = new FakeResultsEntryRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: ResultsEntryRepositoryPort, useValue: repo },
        { provide: Clock, useValue: new FixedClock() },
        SaveInspectionUseCase,
      ],
    });
    useCase = TestBed.inject(SaveInspectionUseCase);
  });

  it('guarda una Inspección nueva con sus Respuestas (CA-CD-03-001)', async () => {
    const r = await useCase.execute(input());
    expect(r.status).toBe('SAVED');
    expect(repo.saved).toHaveLength(1);
    expect(repo.saved[0]).toMatchObject({
      mode: 'create',
      formSedeId: 'form-1',
      date: '2026-09-08',
      time: '10:00',
    });
    expect(repo.saved[0]?.answers.map((a) => a.questionId)).toEqual(['a']);
  });

  it('una Inspección existente se actualiza conservando su identidad (CA-CD-04-001)', async () => {
    const existing = anInspection({ a: '91' });
    await useCase.execute(input({ existing }));
    expect(repo.saved[0]?.mode).toBe('update');
  });

  describe('bloqueos de escritura', () => {
    it('día cerrado: no escribe y devuelve MSG-078, también para el Administrador (CA-CD-03-042)', async () => {
      const r = await useCase.execute(input({ date: '2026-09-07' }));
      expect(r).toEqual({ status: 'BLOCKED', reason: MSG.dayClosed });
      expect(repo.saved).toHaveLength(0);
    });

    it('fecha futura: MSG-028 (CA-CD-03-024)', async () => {
      const r = await useCase.execute(input({ date: '2026-09-09' }));
      expect(r).toEqual({ status: 'BLOCKED', reason: MSG.futureDate });
    });

    it('Formulario inactivo: MSG-030 (CA-CD-04-002)', async () => {
      const r = await useCase.execute(input({ form: { ...form, status: 'INACTIVE' } }));
      expect(r).toEqual({ status: 'BLOCKED', reason: MSG.inactiveForm });
    });

    it('sin permiso de registro no escribe (CA-CD-03-009)', async () => {
      const r = await useCase.execute(input({ canRegister: false }));
      expect(r.status).toBe('BLOCKED');
      expect(repo.saved).toHaveLength(0);
      expect(repo.savedLocal).toHaveLength(0);
    });
  });

  describe('validación', () => {
    it('una Respuesta inválida bloquea y no escribe (CA-CD-03-013)', async () => {
      const r = await useCase.execute(input({ draft: { a: '', b: '', t: '' } }));
      expect(r.status).toBe('INVALID');
      expect(repo.saved).toHaveLength(0);
    });

    it('fuera del Rango de Valor bloquea (CA-CD-03-015)', async () => {
      const r = await useCase.execute(input({ draft: { a: '151', b: '', t: '' } }));
      expect(r.status).toBe('INVALID');
    });

    it('fuera de Especificación guarda y avisa (RN-027, CA-CD-03-016)', async () => {
      const r = await useCase.execute(input({ draft: { a: '100', b: '', t: '' } }));
      expect(r).toMatchObject({ status: 'SAVED', hasWarnings: true });
    });

    it('sin ninguna Respuesta válida no crea ni vacía la Inspección: MSG-079 (CA-CD-03-040)', async () => {
      const r = await useCase.execute(
        input({ form: aForm([aQuestion({ id: 'a' })]), draft: { a: '' } }),
      );
      expect(r).toEqual({ status: 'EMPTY' });
      expect(repo.saved).toHaveLength(0);
    });

    it('no se puede vaciar una Inspección existente quitando todas sus Respuestas', async () => {
      const f = aForm([aQuestion({ id: 'a' })]);
      const r = await useCase.execute(
        input({ form: f, draft: { a: '' }, existing: anInspection({ a: '10' }) }),
      );
      expect(r).toEqual({ status: 'EMPTY' });
    });
  });

  describe('confirmación', () => {
    it('identidad ya existente: DUPLICATE sin sobrescribir (CA-CD-03-023)', async () => {
      repo.duplicateOnSave = true;
      expect((await useCase.execute(input())).status).toBe('DUPLICATE');
    });

    it('sin confirmación del servidor no declara éxito (CA-CD-03-025)', async () => {
      repo.failSave = true;
      expect((await useCase.execute(input())).status).toBe('NOT_CONFIRMED');
    });
  });

  describe('sin conexión (RN-048)', () => {
    it('guarda localmente y lo declara como local (CA-CD-03-007)', async () => {
      const r = await useCase.execute(input({ online: false }));
      expect(r).toMatchObject({ status: 'SAVED', local: true });
      expect(repo.savedLocal).toHaveLength(1);
      expect(repo.saved).toHaveLength(0);
      if (r.status === 'SAVED') expect(r.inspection.sync).toBe('PENDING');
    });

    it('no edita un registro ya sincronizado', async () => {
      const synced = anInspection({ a: '91' }, { sync: 'SYNCED' });
      const r = await useCase.execute(input({ online: false, existing: synced }));
      expect(r).toEqual({ status: 'BLOCKED', reason: MSG.syncedEditOffline });
    });

    it('sí corrige una captura local pendiente del día (CA-CD-04-004)', async () => {
      const local = anInspection({ a: '91' }, { sync: 'PENDING' });
      const r = await useCase.execute(input({ online: false, existing: local }));
      expect(r).toMatchObject({ status: 'SAVED', local: true });
    });
  });
});
