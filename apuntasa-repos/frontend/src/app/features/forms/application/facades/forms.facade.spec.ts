import { TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { FileDownloader } from '../../../../core/files/file-downloader';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { FormError } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { aForm, FakeFormRepository } from '../../testing/fixtures';
import { ChangeFormStatusUseCase } from '../use-cases/change-form-status.use-case';
import { ExportFormsUseCase } from '../use-cases/export-forms.use-case';
import { LoadFormFilterContextsUseCase } from '../use-cases/load-form-filter-contexts.use-case';
import { SearchFormsUseCase } from '../use-cases/search-forms.use-case';
import { FormsFacade } from './forms.facade';

describe('FormsFacade', () => {
  let repo: FakeFormRepository;
  let facade: FormsFacade;
  let answer = true;
  const asked: string[] = [];
  const saved: string[] = [];
  const toasts: string[] = [];

  beforeEach(() => {
    answer = true;
    asked.length = 0;
    saved.length = 0;
    toasts.length = 0;
    repo = new FakeFormRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: FormRepositoryPort, useValue: repo },
        {
          provide: ConfirmService,
          useValue: {
            ask: (request: { message: string }) => {
              asked.push(request.message);
              return Promise.resolve(answer);
            },
          },
        },
        {
          provide: FileDownloader,
          useValue: { save: (_b: Blob, name: string) => saved.push(name) },
        },
        { provide: ToastService, useValue: { show: (text: string) => toasts.push(text) } },
        LoadFormFilterContextsUseCase,
        SearchFormsUseCase,
        ChangeFormStatusUseCase,
        ExportFormsUseCase,
        FormsFacade,
      ],
    });
    facade = TestBed.inject(FormsFacade);
  });

  describe('inicio', () => {
    it('carga el inventario al abrir, sin esperar a Buscar (FP-01 paso 1)', async () => {
      await facade.init();
      expect(facade.state()).toBe('ready');
      expect(facade.resultState()).toBe('data');
      expect(facade.rows()).toHaveLength(25);
      expect(facade.total()).toBe(60);
      expect(repo.searches).toHaveLength(1);
    });

    it('si fallan los filtros muestra error y no consulta', async () => {
      repo.failContexts = true;
      await facade.init();
      expect(facade.state()).toBe('error');
      expect(repo.searches).toHaveLength(0);
    });

    it('un inventario vacío es «sin coincidencias» (MSG-016), no un error', async () => {
      repo.forms = [];
      await facade.init();
      expect(facade.resultState()).toBe('empty');
      expect(facade.message()).toBeNull();
    });

    it('una consulta fallida es error y conserva el mensaje', async () => {
      repo.searchError = new FormError('FAILED');
      await facade.init();
      expect(facade.resultState()).toBe('error');
      expect(facade.message()).toBe(MSG.queryFailed);
    });
  });

  describe('filtros', () => {
    beforeEach(() => facade.init());

    it('las opciones se limitan a combinaciones válidas', () => {
      facade.setContext('businessId', 'b2');
      expect(facade.options().sites.map((s) => s.label)).toEqual(['Pucusana']);
    });

    it('ante un conflicto prevalece el último filtro cambiado', () => {
      facade.setContext('siteId', 's1');
      facade.setContext('businessId', 'b2');
      expect(facade.filters()).toMatchObject({ businessId: 'b2', siteId: 'ALL' });
    });

    it('editar un filtro no consulta; Buscar sí y vuelve a la página 1', async () => {
      await facade.changePage(2);
      facade.setText('name', 'Formulario 00');
      expect(repo.searches).toHaveLength(2);
      expect(facade.stale()).toBe(true);
      await facade.search();
      expect(repo.searches).toHaveLength(3);
      expect(facade.page()).toBe(1);
      expect(facade.stale()).toBe(false);
      expect(facade.total()).toBe(9);
    });

    it('el filtro de Estado se aplica', async () => {
      repo.forms = [aForm({ id: 'a' }), aForm({ id: 'b', status: 'INACTIVE', name: 'Otro' })];
      facade.setStatusFilter('INACTIVE');
      await facade.search();
      expect(facade.rows().map((r) => r.id)).toEqual(['b']);
    });

    it('Limpiar restablece los filtros y vuelve al inventario completo', async () => {
      facade.setText('name', 'zzz');
      await facade.search();
      expect(facade.resultState()).toBe('empty');
      await facade.clear();
      expect(facade.filters().name).toBe('');
      expect(facade.total()).toBe(60);
    });
  });

  describe('paginación', () => {
    beforeEach(() => facade.init());

    it('usa el criterio aplicado, no los filtros que se editan', async () => {
      facade.setText('name', 'zzz');
      await facade.changePage(2);
      expect(repo.searches.at(-1)?.filters.name).toBe('');
      expect(repo.searches.at(-1)?.request).toEqual({ page: 2, pageSize: 25 });
      expect(facade.rows()[0]?.name).toBe('Formulario 026');
    });

    it('cambiar el tamaño vuelve a la página 1', async () => {
      await facade.changePage(2);
      await facade.changePageSize(10);
      expect(facade.page()).toBe(1);
      expect(facade.rows()).toHaveLength(10);
      expect(facade.pageSize()).toBe(10);
    });

    it('una respuesta tardía de una consulta anterior no pisa a la nueva', async () => {
      let release: () => void = () => undefined;
      repo.gate = new Promise((resolve) => (release = resolve));
      const slow = facade.changePage(2);
      repo.gate = null;
      await facade.changePage(3);
      release();
      await slow;
      expect(facade.page()).toBe(3);
    });
  });

  describe('estado del Formulario', () => {
    beforeEach(() => facade.init());

    it('inactivar pide confirmación y, si se cancela, no cambia nada (FA-04)', async () => {
      answer = false;
      await facade.toggleStatus(aForm({ id: 'f1', name: 'Formulario 001' }));
      expect(asked).toHaveLength(1);
      expect(repo.statusChanges).toHaveLength(0);
    });

    it('inactivar confirmado cambia el estado, avisa y refresca la página actual', async () => {
      await facade.changePage(2);
      const before = repo.searches.length;
      await facade.toggleStatus(aForm({ id: 'f30', name: 'Formulario 030' }));
      expect(repo.statusChanges).toEqual([{ id: 'f30', status: 'INACTIVE' }]);
      expect(toasts).toEqual(['Formulario «Formulario 030» inactivado.']);
      expect(repo.searches).toHaveLength(before + 1);
      expect(facade.page()).toBe(2);
    });

    it('reactivar no pide confirmación', async () => {
      repo.forms = [aForm({ id: 'a', status: 'INACTIVE' })];
      await facade.search();
      await facade.toggleStatus(aForm({ id: 'a', status: 'INACTIVE' }));
      expect(asked).toHaveLength(0);
      expect(toasts[0]).toContain('reactivado');
    });

    it('una reactivación rechazada muestra el literal y el conflicto, sin refrescar', async () => {
      repo.forms = [
        aForm({ id: 'a', status: 'INACTIVE', name: 'Nuevo' }),
        aForm({ id: 'b', name: 'Vigente' }),
      ];
      await facade.search();
      const before = repo.searches.length;
      await facade.toggleStatus(aForm({ id: 'a', status: 'INACTIVE', name: 'Nuevo' }));
      expect(facade.message()).toBe(MSG.overlap);
      expect(facade.detail()).toBe('«Vigente» ya está activo en Callao.');
      expect(repo.searches).toHaveLength(before);
    });

    it('el aviso anterior se limpia al intentar de nuevo', async () => {
      repo.statusError = new FormError('FAILED');
      await facade.toggleStatus(aForm({ id: 'f1' }));
      expect(facade.message()).toBe(MSG.statusFailed);
      repo.statusError = null;
      await facade.toggleStatus(aForm({ id: 'f1' }));
      expect(facade.message()).toBeNull();
    });

    it('no admite una segunda acción mientras hay una en curso', async () => {
      let release: () => void = () => undefined;
      const original = repo.changeStatus.bind(repo);
      const gate = new Promise<void>((resolve) => (release = resolve));
      repo.changeStatus = async (id, status) => {
        await gate;
        return original(id, status);
      };
      const first = facade.toggleStatus(aForm({ id: 'f1' }));
      await vi.waitFor(() => expect(facade.busyId()).toBe('f1'));
      await facade.toggleStatus(aForm({ id: 'f2' }));
      release();
      await first;
      expect(repo.statusChanges.map((c) => c.id)).toEqual(['f1']);
      expect(facade.busyId()).toBeNull();
    });

    it('sin permiso de administración no actúa', async () => {
      TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR');
      await facade.toggleStatus(aForm({ id: 'f1' }));
      expect(asked).toHaveLength(0);
      expect(repo.statusChanges).toHaveLength(0);
    });
  });

  describe('exportación', () => {
    beforeEach(() => facade.init());

    it('descarga el criterio aplicado completo y avisa', async () => {
      await facade.download();
      expect(repo.exports).toHaveLength(1);
      expect(saved).toEqual(['formularios.xlsx']);
      expect(toasts).toEqual([MSG.fileReady]);
    });

    it('con filtros editados sin buscar la descarga queda deshabilitada (criterio vencido)', () => {
      expect(facade.canDownload()).toBe(true);
      facade.setText('name', 'x');
      expect(facade.canDownload()).toBe(false);
    });

    it('sin coincidencias no se puede descargar', async () => {
      repo.forms = [];
      await facade.search();
      expect(facade.canDownload()).toBe(false);
    });

    it('exporta con el criterio de la última búsqueda', async () => {
      facade.setText('name', 'Formulario 00');
      await facade.search();
      facade.setText('name', 'otro');
      await facade.download();
      expect(repo.exports[0]?.name).toBe('Formulario 00');
    });

    it('si falla informa el error y no descarga', async () => {
      repo.exportError = new FormError('FAILED');
      await facade.download();
      expect(saved).toHaveLength(0);
      expect(facade.message()).toBe(MSG.exportFailed);
      expect(facade.exporting()).toBe(false);
    });
  });
});
