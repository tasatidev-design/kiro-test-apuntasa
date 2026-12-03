import { TestBed } from '@angular/core/testing';
import { strFromU8, unzipSync } from 'fflate';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import { ReportError } from '../../domain/models/report.model';
import { defaultFilters } from '../../testing/fixtures';
import { ReportRepositoryMock } from './report.repository.mock';

describe('ReportRepositoryMock', () => {
  let repo: ReportRepositoryMock;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: Clock, useValue: new FixedClock() }, ReportRepositoryMock],
    });
    repo = TestBed.inject(ReportRepositoryMock);
  });

  const wide = defaultFilters({ dateFrom: '2026-08-10', dateTo: '2026-09-08' });

  it('entrega las combinaciones del alcance', async () => {
    const contexts = await repo.getContexts();
    expect(contexts.length).toBeGreaterThan(20);
    expect(new Set(contexts.map((c) => c.business.label))).toEqual(new Set(['HyAP', 'Omega']));
  });

  it('pagina en el servidor: una página trae solo sus filas y el total del criterio', async () => {
    const first = await repo.search(wide, { page: 1, pageSize: 25 });
    expect(first.rows).toHaveLength(25);
    expect(first.total).toBeGreaterThan(100);
    const second = await repo.search(wide, { page: 2, pageSize: 25 });
    expect(second.total).toBe(first.total);
    expect(second.rows[0]).not.toEqual(first.rows[0]);
  });

  it('ordena de lo más reciente a lo más antiguo', async () => {
    const { rows } = await repo.search(wide, { page: 1, pageSize: 100 });
    const stamps = rows.map((r) => `${r.date} ${r.time}`);
    expect(stamps).toEqual([...stamps].sort().reverse());
  });

  it('respeta el período', async () => {
    const { rows } = await repo.search(
      defaultFilters({ dateFrom: '2026-09-05', dateTo: '2026-09-06' }),
      {
        page: 1,
        pageSize: 100,
      },
    );
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((r) => r.date >= '2026-09-05' && r.date <= '2026-09-06')).toBe(true);
  });

  it('filtra por Negocio y Tipo de Formulario', async () => {
    const everything = await repo.search(wide, { page: 1, pageSize: 100 });
    const omega = await repo.search({ ...wide, businessId: 'omega' }, { page: 1, pageSize: 100 });
    expect(omega.total).toBeGreaterThan(0);
    expect(omega.total).toBeLessThan(everything.total);
    expect(omega.rows.every((r) => r.business === 'Omega')).toBe(true);
    const ctq = await repo.search({ ...wide, formTypeId: 'CTQ' }, { page: 1, pageSize: 100 });
    expect(ctq.total).toBeLessThan(everything.total);
    expect(ctq.rows.every((r) => r.formType === 'CTQ')).toBe(true);
  });

  it('un período sin registros devuelve vacío, no error', async () => {
    const r = await repo.search(defaultFilters({ dateFrom: '2020-01-01', dateTo: '2020-01-02' }), {
      page: 1,
      pageSize: 25,
    });
    expect(r).toEqual({ rows: [], total: 0 });
  });

  it('una Sede ajena al Negocio se rechaza como fuera de alcance (CA-CD-06-007)', async () => {
    await expect(
      repo.search({ ...wide, businessId: 'omega', siteId: 'callao' }, { page: 1, pageSize: 25 }),
    ).rejects.toBeInstanceOf(ReportError);
    await expect(
      repo.search({ ...wide, businessId: 'omega', siteId: 'callao' }, { page: 1, pageSize: 25 }),
    ).rejects.toMatchObject({
      kind: 'OUT_OF_SCOPE',
    });
  });

  it('el Excel contiene todas las coincidencias, más que una página (CA-CD-06-010)', async () => {
    const page = await repo.search(wide, { page: 1, pageSize: 25 });
    const file = await repo.exportAll(wide);
    expect(file.fileName).toBe('NOVA_Descarga_Reportes_2026-08-10_2026-09-08.xlsx');
    const files = unzipSync(new Uint8Array(await file.blob.arrayBuffer()));
    const sheet = strFromU8(files['xl/worksheets/sheet1.xml'] as Uint8Array);
    expect((sheet.match(/<row /g) ?? []).length - 1).toBe(page.total);
    expect(page.total).toBeGreaterThan(25);
  });
});
