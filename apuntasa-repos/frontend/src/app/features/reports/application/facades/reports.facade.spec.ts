import { TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { FileDownloader } from '../../../../core/files/file-downloader';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import { ReportError } from '../../domain/models/report.model';
import { ReportRepositoryPort } from '../../domain/ports/report.repository.port';
import { REPORTS_MESSAGES as MSG } from '../../domain/reports.messages';
import { FakeReportRepository, rows } from '../../testing/fixtures';
import { ExportReportUseCase } from '../use-cases/export-report.use-case';
import { LoadReportContextsUseCase } from '../use-cases/load-report-contexts.use-case';
import { SearchReportUseCase } from '../use-cases/search-report.use-case';
import { ReportsFacade } from './reports.facade';

describe('ReportsFacade', () => {
  let repo: FakeReportRepository;
  let facade: ReportsFacade;
  const saved: { fileName: string }[] = [];

  beforeEach(() => {
    saved.length = 0;
    repo = new FakeReportRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: ReportRepositoryPort, useValue: repo },
        { provide: Clock, useValue: new FixedClock() },
        {
          provide: FileDownloader,
          useValue: { save: (_b: Blob, fileName: string) => saved.push({ fileName }) },
        },
        LoadReportContextsUseCase,
        SearchReportUseCase,
        ExportReportUseCase,
        ReportsFacade,
      ],
    });
    facade = TestBed.inject(ReportsFacade);
  });

  describe('inicio', () => {
    it('propone hoy y los 7 días previos y no consulta hasta Buscar', async () => {
      await facade.init();
      expect(facade.state()).toBe('ready');
      expect(facade.filters()).toMatchObject({
        dateFrom: '2026-09-01',
        dateTo: '2026-09-08',
        businessId: 'ALL',
      });
      expect(facade.resultState()).toBe('idle');
      expect(repo.searches).toHaveLength(0);
    });

    it('un Editor sin alcance ve MSG-031 (CA-CD-06-017)', async () => {
      TestBed.inject(CurrentUserStore).setRole('EDITOR');
      repo.contexts = [];
      await facade.init();
      expect(facade.state()).toBe('no-scope');
      expect(facade.noScopeMessage).toBe(MSG.noScopeAssigned);
    });

    it('si falla cargar los filtros, estado de error', async () => {
      repo.failContexts = true;
      await facade.init();
      expect(facade.state()).toBe('error');
    });

    it('las opciones ofrecen solo combinaciones del alcance', async () => {
      await facade.init();
      facade.setContext('businessId', 'b2');
      expect(facade.options().sites.map((s) => s.label)).toEqual(['Pucusana']);
    });

    it('ante un conflicto de filtros gana el que se acaba de cambiar', async () => {
      await facade.init();
      facade.setContext('siteId', 's1');
      facade.setContext('businessId', 'b2');
      expect(facade.filters()).toMatchObject({ businessId: 'b2', siteId: 'ALL' });
    });
  });

  describe('buscar', () => {
    beforeEach(() => facade.init());

    it('presenta la primera página y el total del criterio (CA-CD-06-001)', async () => {
      await facade.search();
      expect(facade.resultState()).toBe('data');
      expect(facade.rows()).toHaveLength(25);
      expect(facade.total()).toBe(60);
      expect(facade.page()).toBe(1);
    });

    it('un conjunto vacío es «empty», con descarga deshabilitada (CA-CD-06-002)', async () => {
      repo.data = [];
      await facade.search();
      expect(facade.resultState()).toBe('empty');
      expect(facade.canDownload()).toBe(false);
    });

    it('período invertido: no consulta, marca Fecha Hasta y conserva filtros (CA-CD-06-006)', async () => {
      facade.setDate('dateFrom', '2026-09-10');
      await facade.search();
      expect(repo.searches).toHaveLength(0);
      expect(facade.periodErrors().dateTo?.message).toBe(MSG.invertedPeriod);
      expect(facade.filters().dateFrom).toBe('2026-09-10');
      expect(facade.resultState()).toBe('idle');
    });

    it('corregir una fecha limpia el error de período', async () => {
      facade.setDate('dateFrom', '2026-09-10');
      await facade.search();
      facade.setDate('dateFrom', '2026-09-01');
      expect(facade.periodErrors()).toEqual({});
    });

    it('un fallo es «error» con MSG-034, conserva filtros y no simula un vacío (CA-CD-06-008)', async () => {
      facade.setContext('businessId', 'b1');
      repo.searchError = new ReportError('FAILED');
      await facade.search();
      expect(facade.resultState()).toBe('error');
      expect(facade.message()).toBe(MSG.queryFailed);
      expect(facade.filters().businessId).toBe('b1');
      expect(facade.total()).toBe(0);
    });

    it('reintentar con los mismos filtros se recupera', async () => {
      repo.searchError = new ReportError('FAILED');
      await facade.search();
      repo.searchError = null;
      await facade.search();
      expect(facade.resultState()).toBe('data');
      expect(facade.message()).toBeNull();
    });

    it('fuera de alcance: MSG-020 (CA-CD-06-007)', async () => {
      repo.searchError = new ReportError('OUT_OF_SCOPE');
      await facade.search();
      expect(facade.message()).toBe(MSG.outOfScope);
    });

    it('ignora una respuesta antigua que llega tras una consulta más reciente', async () => {
      let release: () => void = () => undefined;
      repo.gate = new Promise<void>((r) => (release = r));
      repo.data = rows(5);
      const slow = facade.search();
      repo.gate = null;
      repo.data = rows(12);
      await facade.search();
      release();
      await slow;
      expect(facade.total()).toBe(12);
    });
  });

  describe('paginación', () => {
    beforeEach(async () => {
      await facade.init();
      await facade.search();
    });

    it('cambia de página con el mismo criterio (CA-CD-06-013)', async () => {
      await facade.changePage(3);
      expect(facade.page()).toBe(3);
      expect(facade.rows()).toHaveLength(10);
      expect(repo.searches.at(-1)?.request).toEqual({ page: 3, pageSize: 25 });
    });

    it('el tamaño de página vuelve a la primera y admite 10, 25, 50 y 100', async () => {
      await facade.changePage(2);
      await facade.changePageSize(10);
      expect(facade.pageSize()).toBe(10);
      expect(facade.page()).toBe(1);
      expect(facade.rows()).toHaveLength(10);
    });

    it('paginar usa el criterio de la última búsqueda, no los filtros editados', async () => {
      facade.setContext('businessId', 'b2');
      await facade.changePage(2);
      expect(repo.searches.at(-1)?.filters.businessId).toBe('ALL');
    });
  });

  describe('invalidar y limpiar', () => {
    beforeEach(async () => {
      await facade.init();
      await facade.search();
    });

    it('cambiar un filtro invalida la descarga hasta volver a buscar (8.4.2)', async () => {
      expect(facade.canDownload()).toBe(true);
      facade.setContext('businessId', 'b1');
      expect(facade.stale()).toBe(true);
      expect(facade.canDownload()).toBe(false);
      await facade.search();
      expect(facade.stale()).toBe(false);
      expect(facade.canDownload()).toBe(true);
    });

    it('cambiar una fecha también invalida la descarga', () => {
      facade.setDate('dateTo', '2026-09-07');
      expect(facade.canDownload()).toBe(false);
    });

    it('«Limpiar filtros» restablece criterios y resultados sin consultar (CA-CD-06-003)', () => {
      const before = repo.searches.length;
      facade.setContext('businessId', 'b1');
      facade.clear();
      expect(facade.filters().businessId).toBe('ALL');
      expect(facade.resultState()).toBe('idle');
      expect(facade.total()).toBe(0);
      expect(facade.canDownload()).toBe(false);
      expect(repo.searches).toHaveLength(before);
    });
  });

  describe('actualizar y permisos', () => {
    beforeEach(() => facade.init());

    it('Administrador y Editor actualizan; se repite el criterio vigente (CA-CD-06-015)', async () => {
      await facade.search();
      facade.setContext('businessId', 'b2');
      const before = repo.searches.length;
      await facade.refresh();
      expect(repo.searches).toHaveLength(before + 1);
      expect(repo.searches.at(-1)?.filters.businessId).toBe('ALL');
    });

    it('el Visualizador no actualiza pero sí descarga (CA-CD-06-014)', async () => {
      TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR');
      await facade.search();
      const before = repo.searches.length;
      await facade.refresh();
      expect(repo.searches).toHaveLength(before);
      expect(facade.canUpdate()).toBe(false);
      expect(facade.canDownload()).toBe(true);
    });
  });

  describe('descarga', () => {
    beforeEach(async () => {
      await facade.init();
      await facade.search();
    });

    it('exporta el criterio vigente, entrega el archivo y confirma con MSG-035 (CA-CD-06-010)', async () => {
      await facade.download();
      expect(repo.exports).toHaveLength(1);
      expect(saved).toEqual([{ fileName: 'reporte.xlsx' }]);
      expect(TestBed.inject(ToastService).current()).toMatchObject({
        text: MSG.fileReady,
        kind: 'success',
      });
    });

    it('no permite dos descargas a la vez', async () => {
      await Promise.all([facade.download(), facade.download()]);
      expect(repo.exports).toHaveLength(1);
    });

    it('si falla la preparación no entrega archivo y muestra MSG-059 (CA-CD-06-009)', async () => {
      repo.exportError = new ReportError('FAILED');
      await facade.download();
      expect(saved).toHaveLength(0);
      expect(facade.message()).toBe(MSG.exportFailed);
      expect(facade.canDownload()).toBe(true);
    });

    it('queda de nuevo disponible tras terminar', async () => {
      await facade.download();
      expect(facade.exporting()).toBe(false);
      expect(facade.canDownload()).toBe(true);
    });
  });
});
