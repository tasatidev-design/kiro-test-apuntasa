import { TestBed } from '@angular/core/testing';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { FormError } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { patchQuestion } from '../../domain/rules/form-draft.rules';
import { errorKeys } from '../../domain/rules/form-draft.validation';
import { aDetail, aDraft, aForm, FakeFormRepository } from '../../testing/fixtures';
import { LoadFormEditorUseCase } from './load-form-editor.use-case';
import { SaveFormUseCase } from './save-form.use-case';

describe('casos de uso del editor', () => {
  let repo: FakeFormRepository;

  beforeEach(() => {
    repo = new FakeFormRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: FormRepositoryPort, useValue: repo },
        LoadFormEditorUseCase,
        SaveFormUseCase,
      ],
    });
  });

  describe('LoadFormEditorUseCase', () => {
    const load = (id: string | null) => TestBed.inject(LoadFormEditorUseCase).execute(id);

    it('un Formulario nuevo trae solo el catálogo', async () => {
      const result = await load(null);
      expect(result.status).toBe('OK');
      if (result.status === 'OK') {
        expect(result.form).toBeNull();
        expect(result.catalog.units.length).toBeGreaterThan(0);
      }
    });

    it('editar trae también la definición', async () => {
      repo.details.set('f1', aDetail({ id: 'f1', name: 'Existente' }));
      const result = await load('f1');
      expect(result.status === 'OK' && result.form?.name).toBe('Existente');
    });

    it('un Formulario inexistente es NOT_FOUND', async () => {
      expect(await load('zzz')).toEqual({ status: 'NOT_FOUND', message: MSG.notFound });
    });

    it('si falla el catálogo informa el error', async () => {
      repo.failCatalog = true;
      expect(await load(null)).toEqual({ status: 'ERROR', message: MSG.editorLoadFailed });
    });
  });

  describe('SaveFormUseCase', () => {
    const run = (overrides: Partial<Parameters<SaveFormUseCase['execute']>[0]> = {}) =>
      TestBed.inject(SaveFormUseCase).execute({
        draft: aDraft(),
        canAdminister: true,
        verifyFirst: false,
        ...overrides,
      });

    it('guarda una definición válida y envía el borrador convertido (MSG-009)', async () => {
      const result = await run();
      expect(result.status).toBe('OK');
      expect(repo.saves).toHaveLength(1);
      expect(repo.saves[0]).toMatchObject({ operationId: 'op-1', name: 'Control de Temperatura' });
    });

    it('sin permiso se bloquea con MSG-003 y no llama al servidor (CA-028)', async () => {
      expect(await run({ canAdminister: false })).toEqual({
        status: 'BLOCKED',
        message: MSG.noPermission,
      });
      expect(repo.saves).toHaveLength(0);
    });

    it('una definición inválida no se envía y devuelve los errores por campo', async () => {
      const result = await run({ draft: aDraft({ name: '' }) });
      expect(result.status).toBe('INVALID');
      if (result.status === 'INVALID') expect(result.errors[errorKeys.name]).toBe(MSG.required);
      expect(repo.saves).toHaveLength(0);
    });

    it('rango inválido se rechaza antes de enviar', async () => {
      const draft = aDraft();
      const bad = patchQuestion(draft, draft.questions[0]!.key, { value: { min: 5, max: 1 } });
      const result = await run({ draft: bad });
      expect(result.status).toBe('INVALID');
      expect(repo.saves).toHaveLength(0);
    });

    describe('rechazos del servidor', () => {
      it('superposición (MSG-015) bajo Sedes y nombrando al Formulario vigente', async () => {
        repo.saveResult = {
          status: 'OVERLAP',
          other: aForm({ name: 'Vigente' }),
          sites: [{ id: 's1', label: 'Callao' }],
        };
        expect(await run()).toEqual({
          status: 'REJECTED',
          errors: { [errorKeys.sites]: MSG.overlap },
          message: null,
          detail: '«Vigente» ya está activo en Callao.',
        });
      });

      it('nombre duplicado (MSG-005) bajo el Nombre', async () => {
        repo.saveResult = { status: 'DUPLICATE_NAME', other: aForm() };
        const result = await run();
        expect(result).toMatchObject({
          status: 'REJECTED',
          errors: { [errorKeys.name]: MSG.duplicateName },
        });
      });

      it('estructura inválida (MSG-080)', async () => {
        repo.saveResult = { status: 'INVALID_STRUCTURE' };
        expect(await run()).toMatchObject({
          errors: { [errorKeys.structure]: MSG.invalidStructure },
        });
      });

      it('definición con resultados (MSG-010)', async () => {
        repo.saveResult = { status: 'LOCKED' };
        expect(await run()).toMatchObject({ status: 'REJECTED', message: MSG.lockedDefinition });
      });

      it('cambio de Equipo (MSG-082) bajo Equipo', async () => {
        repo.saveResult = { status: 'EQUIPMENT_LOCKED' };
        expect(await run()).toMatchObject({
          errors: { [errorKeys.equipment]: MSG.equipmentLocked },
        });
      });

      it('eliminar con Respuestas (MSG-064 y MSG-065)', async () => {
        repo.saveResult = { status: 'RESPONSES', element: 'QUESTION' };
        expect(await run()).toMatchObject({ message: MSG.questionHasResponses });
        repo.saveResult = { status: 'RESPONSES', element: 'OPTION' };
        expect(await run()).toMatchObject({ message: MSG.optionHasResponses });
      });
    });

    describe('guardado sin confirmación (FE-06)', () => {
      it('una falla desconocida es incierta (MSG-066), no un éxito ni un rechazo', async () => {
        repo.saveError = new FormError('FAILED');
        expect(await run()).toEqual({ status: 'UNCERTAIN', message: MSG.saveUncertain });
      });

      it('sin permiso en el servidor es MSG-003', async () => {
        repo.saveError = new FormError('FORBIDDEN');
        expect(await run()).toEqual({ status: 'BLOCKED', message: MSG.noPermission });
      });

      it('antes de repetir verifica la operación y no guarda dos veces si ya se aplicó', async () => {
        repo.saveError = new FormError('FAILED');
        await run();
        repo.applied.set('op-1', aDetail({ id: 'nuevo' }));
        repo.saveError = null;
        const result = await run({ verifyFirst: true });
        expect(result.status).toBe('OK');
        expect(repo.lookups).toEqual(['op-1']);
        expect(repo.saves).toHaveLength(1);
      });

      it('si la operación no se aplicó, la repite con la misma identidad', async () => {
        repo.saveError = new FormError('FAILED');
        await run();
        repo.saveError = null;
        const result = await run({ verifyFirst: true });
        expect(result.status).toBe('OK');
        expect(repo.saves.map((s) => s.operationId)).toEqual(['op-1', 'op-1']);
      });

      it('si no puede verificar, no repite el guardado', async () => {
        repo.lookupError = new Error('sin red');
        const result = await run({ verifyFirst: true });
        expect(result).toEqual({ status: 'UNCERTAIN', message: MSG.saveUncertain });
        expect(repo.saves).toHaveLength(0);
      });
    });
  });
});
