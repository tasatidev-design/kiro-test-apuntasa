import { TestBed } from '@angular/core/testing';
import { ReportError } from '../../domain/models/report.model';
import { ReportRepositoryPort } from '../../domain/ports/report.repository.port';
import { REPORTS_MESSAGES as MSG } from '../../domain/reports.messages';
import { defaultFilters, FakeReportRepository } from '../../testing/fixtures';
import { ExportReportUseCase } from './export-report.use-case';
import { SearchReportUseCase } from './search-report.use-case';

describe('Casos de uso de Reportes', () => {
  let repo: FakeReportRepository;

  beforeEach(() => {
    repo = new FakeReportRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: ReportRepositoryPort, useValue: repo },
        SearchReportUseCase,
        ExportReportUseCase,
      ],
    });
  });

  describe('SearchReportUseCase', () => {
    const search = (filters = defaultFilters()) =>
      TestBed.inject(SearchReportUseCase).execute(filters, { page: 1, pageSize: 25 });

    it('devuelve la página y el total del criterio (CA-CD-06-001)', async () => {
      const r = await search();
      expect(r.status).toBe('OK');
      if (r.status === 'OK') expect([r.page.rows.length, r.page.total]).toEqual([25, 60]);
    });

    it('con período invertido no consulta y devuelve MSG-033 (CA-CD-06-006)', async () => {
      const r = await search(defaultFilters({ dateFrom: '2026-09-10', dateTo: '2026-09-08' }));
      expect(r.status).toBe('INVALID');
      if (r.status === 'INVALID') expect(r.errors.dateTo?.message).toBe(MSG.invertedPeriod);
      expect(repo.searches).toHaveLength(0);
    });

    it('con un rango mayor a 12 meses no consulta y pide dividirlo (8.4.2)', async () => {
      const r = await search(defaultFilters({ dateFrom: '2025-01-01', dateTo: '2026-09-08' }));
      expect(r.status).toBe('INVALID');
      expect(repo.searches).toHaveLength(0);
    });

    it('sin fechas no consulta', async () => {
      expect((await search(defaultFilters({ dateFrom: '' }))).status).toBe('INVALID');
    });

    it('un conjunto vacío es OK con total 0, no un error (CA-CD-06-002)', async () => {
      repo.data = [];
      const r = await search();
      expect(r).toMatchObject({ status: 'OK' });
      if (r.status === 'OK') expect(r.page.total).toBe(0);
    });

    it('una falla se informa como MSG-034, distinta de «sin resultados» (CA-CD-06-008)', async () => {
      repo.searchError = new ReportError('FAILED');
      expect(await search()).toEqual({ status: 'ERROR', message: MSG.queryFailed });
    });

    it('una combinación fuera de alcance devuelve MSG-020 (CA-CD-06-007)', async () => {
      repo.searchError = new ReportError('OUT_OF_SCOPE');
      expect(await search()).toEqual({ status: 'ERROR', message: MSG.outOfScope });
    });

    it('una consulta sin permiso devuelve MSG-003', async () => {
      repo.searchError = new ReportError('FORBIDDEN');
      expect(await search()).toEqual({ status: 'ERROR', message: MSG.noPermission });
    });

    it('un error inesperado también se trata como falla de consulta', async () => {
      repo.search = () => Promise.reject(new Error('boom'));
      expect(await search()).toEqual({ status: 'ERROR', message: MSG.queryFailed });
    });
  });

  describe('ExportReportUseCase', () => {
    const run = (overrides: Partial<{ total: number; canExport: boolean }> = {}) =>
      TestBed.inject(ExportReportUseCase).execute({
        filters: defaultFilters(),
        total: 60,
        canExport: true,
        ...overrides,
      });

    it('exporta el criterio completo (CA-CD-06-010)', async () => {
      const r = await run();
      expect(r.status).toBe('OK');
      expect(repo.exports).toEqual([defaultFilters()]);
    });

    it('sin permiso de exportar no genera archivo: MSG-003 (CA-CD-06-005)', async () => {
      expect(await run({ canExport: false })).toEqual({
        status: 'BLOCKED',
        message: MSG.noPermission,
      });
      expect(repo.exports).toHaveLength(0);
    });

    it('sin resultados no genera un archivo vacío: MSG-032 (CA-CD-06-004)', async () => {
      expect(await run({ total: 0 })).toEqual({ status: 'BLOCKED', message: MSG.noResults });
      expect(repo.exports).toHaveLength(0);
    });

    it('si falla la preparación no entrega archivo: MSG-059 (CA-CD-06-009)', async () => {
      repo.exportError = new ReportError('FAILED');
      expect(await run()).toEqual({ status: 'ERROR', message: MSG.exportFailed });
    });

    it('el servidor puede rechazar la descarga directa por falta de permiso', async () => {
      repo.exportError = new ReportError('FORBIDDEN');
      expect(await run()).toEqual({ status: 'ERROR', message: MSG.noPermission });
    });
  });
});
