import { TestBed } from '@angular/core/testing';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { FormError } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import {
  aDetail,
  aForm,
  aQuestion,
  defaultFilters,
  FakeFormRepository,
} from '../../testing/fixtures';
import { ChangeFormStatusUseCase } from './change-form-status.use-case';
import { ExportFormsUseCase } from './export-forms.use-case';
import { GetFormDetailUseCase } from './get-form-detail.use-case';
import { SearchFormsUseCase } from './search-forms.use-case';

describe('casos de uso de Formularios', () => {
  let repo: FakeFormRepository;

  beforeEach(() => {
    repo = new FakeFormRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: FormRepositoryPort, useValue: repo },
        SearchFormsUseCase,
        GetFormDetailUseCase,
        ChangeFormStatusUseCase,
        ExportFormsUseCase,
      ],
    });
  });

  describe('SearchFormsUseCase', () => {
    it('devuelve la página y el total del criterio', async () => {
      const result = await TestBed.inject(SearchFormsUseCase).execute(defaultFilters(), {
        page: 2,
        pageSize: 25,
      });
      expect(result.status).toBe('OK');
      if (result.status === 'OK') {
        expect(result.page.rows).toHaveLength(25);
        expect(result.page.total).toBe(60);
      }
    });

    it('una falla no se presenta como «sin coincidencias»', async () => {
      repo.searchError = new FormError('FAILED');
      const result = await TestBed.inject(SearchFormsUseCase).execute(defaultFilters(), {
        page: 1,
        pageSize: 25,
      });
      expect(result).toEqual({ status: 'ERROR', message: MSG.queryFailed });
    });

    it('sin permiso en el servidor muestra MSG-003', async () => {
      repo.searchError = new FormError('FORBIDDEN');
      const result = await TestBed.inject(SearchFormsUseCase).execute(defaultFilters(), {
        page: 1,
        pageSize: 25,
      });
      expect(result).toEqual({ status: 'ERROR', message: MSG.noPermission });
    });
  });

  describe('GetFormDetailUseCase', () => {
    it('recupera la definición sin modificar nada', async () => {
      repo.details.set(
        'f1',
        aDetail({ id: 'f1', questions: [aQuestion(), aQuestion({ id: 'q2' })] }),
      );
      const result = await TestBed.inject(GetFormDetailUseCase).execute('f1');
      expect(result.status).toBe('OK');
      if (result.status === 'OK') expect(result.form.questions).toHaveLength(2);
      expect(repo.statusChanges).toHaveLength(0);
    });

    it('un Formulario inexistente es NOT_FOUND, no un error genérico', async () => {
      const result = await TestBed.inject(GetFormDetailUseCase).execute('no-existe');
      expect(result).toEqual({ status: 'NOT_FOUND', message: MSG.notFound });
    });
  });

  describe('ChangeFormStatusUseCase', () => {
    const run = (id: string, status: 'ACTIVE' | 'INACTIVE', canAdminister = true) =>
      TestBed.inject(ChangeFormStatusUseCase).execute({ id, status, canAdminister });

    it('sin permiso se bloquea con MSG-003 y no llama al servidor', async () => {
      const result = await run('f1', 'INACTIVE', false);
      expect(result).toEqual({ status: 'BLOCKED', message: MSG.noPermission });
      expect(repo.statusChanges).toHaveLength(0);
    });

    it('inactiva un Formulario', async () => {
      const result = await run('f1', 'INACTIVE');
      expect(result.status).toBe('OK');
      expect(repo.forms.find((f) => f.id === 'f1')?.status).toBe('INACTIVE');
    });

    it('reactiva si cumple estructura, Sedes y nombre', async () => {
      repo.forms = [aForm({ id: 'a', status: 'INACTIVE' })];
      const result = await run('a', 'ACTIVE');
      expect(result.status).toBe('OK');
    });

    it('rechaza con MSG-015 y nombra al Formulario que ya está activo (RN-038)', async () => {
      repo.forms = [
        aForm({ id: 'a', status: 'INACTIVE', name: 'Nuevo' }),
        aForm({ id: 'b', status: 'ACTIVE', name: 'Vigente' }),
      ];
      const result = await run('a', 'ACTIVE');
      expect(result).toEqual({
        status: 'REJECTED',
        message: MSG.overlap,
        detail: '«Vigente» ya está activo en Callao.',
      });
    });

    it('rechaza con MSG-005 el nombre duplicado entre ACTIVOS, aunque las Sedes sean distintas', async () => {
      repo.forms = [
        aForm({
          id: 'a',
          status: 'INACTIVE',
          name: 'Control',
          sites: [{ id: 's2', label: 'Chimbote' }],
        }),
        aForm({ id: 'b', status: 'ACTIVE', name: 'control' }),
      ];
      const result = await run('a', 'ACTIVE');
      expect(result).toEqual({ status: 'REJECTED', message: MSG.duplicateName, detail: null });
    });

    it('rechaza con MSG-080 una estructura sin Pregunta que admita respuesta (RN-045)', async () => {
      repo.forms = [aForm({ id: 'a', status: 'INACTIVE' })];
      repo.details.set(
        'a',
        aDetail({
          id: 'a',
          status: 'INACTIVE',
          questions: [aQuestion({ kind: 'TITLE', unit: null, value: null, spec: null })],
        }),
      );
      const result = await run('a', 'ACTIVE');
      expect(result).toEqual({ status: 'REJECTED', message: MSG.invalidStructure, detail: null });
    });

    it('una falla del servidor se informa sin presentarla como conflicto', async () => {
      repo.statusError = new FormError('FAILED');
      const result = await run('f1', 'INACTIVE');
      expect(result).toEqual({ status: 'ERROR', message: MSG.statusFailed });
    });
  });

  describe('ExportFormsUseCase', () => {
    const run = (total: number, canExport = true) =>
      TestBed.inject(ExportFormsUseCase).execute({ filters: defaultFilters(), total, canExport });

    it('sin permiso no genera archivo (CA-BC02-01-027)', async () => {
      expect(await run(10, false)).toEqual({ status: 'BLOCKED', message: MSG.noPermission });
      expect(repo.exports).toHaveLength(0);
    });

    it('sin coincidencias no genera archivo y muestra MSG-016', async () => {
      expect(await run(0)).toEqual({ status: 'BLOCKED', message: MSG.noMatches });
      expect(repo.exports).toHaveLength(0);
    });

    it('exporta con el criterio recibido', async () => {
      const result = await run(10);
      expect(result.status).toBe('OK');
      expect(repo.exports).toEqual([defaultFilters()]);
    });

    it('si falla la exportación informa el error', async () => {
      repo.exportError = new FormError('FAILED');
      expect(await run(10)).toEqual({ status: 'ERROR', message: MSG.exportFailed });
    });
  });
});
