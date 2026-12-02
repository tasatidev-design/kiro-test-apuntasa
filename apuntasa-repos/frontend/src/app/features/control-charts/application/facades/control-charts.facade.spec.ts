import { TestBed } from '@angular/core/testing';
import { CONTROL_CHARTS_MESSAGES as MSG } from '../../domain/control-charts.messages';
import { ControlChartRepositoryPort } from '../../domain/ports/control-chart.repository.port';
import { aVariable, FakeControlChartRepository } from '../../testing/fixtures';
import { GetChartDetailUseCase } from '../use-cases/get-chart-detail.use-case';
import { GetChartVariablesUseCase } from '../use-cases/get-chart-variables.use-case';
import { GetOperationalCatalogUseCase } from '../use-cases/get-operational-catalog.use-case';
import { ControlChartsFacade } from './control-charts.facade';

describe('ControlChartsFacade', () => {
  let repo: FakeControlChartRepository;
  let facade: ControlChartsFacade;

  beforeEach(() => {
    repo = new FakeControlChartRepository();
    repo.variables = [aVariable('v1', [1, 2, 3, 4]), aVariable('v2', [10, 12])];
    TestBed.configureTestingModule({
      providers: [
        { provide: ControlChartRepositoryPort, useValue: repo },
        GetOperationalCatalogUseCase,
        GetChartVariablesUseCase,
        GetChartDetailUseCase,
        ControlChartsFacade,
      ],
    });
    facade = TestBed.inject(ControlChartsFacade);
  });

  it('al iniciar carga el catálogo, fija filtros por defecto y genera los gráficos', async () => {
    expect(facade.status()).toBe('loading');
    await facade.init();
    expect(facade.status()).toBe('data');
    expect(facade.charts()).toHaveLength(2);
    expect(facade.filters()).toMatchObject({
      businessId: 'b1',
      siteId: 's1',
      equipmentId: 'e1',
      dateFrom: '2026-04-11',
      dateTo: '2026-04-12',
    });
    expect(facade.appliedContext()).toBe('Negocio 1 · Sede 1 · Proc 1 · Equipo 1 · CTP');
  });

  it('cambiar un filtro no consulta; solo "Generar" lo hace', async () => {
    await facade.init();
    const before = repo.queries.length;
    facade.setFilter('formTypeId', 'CTQ');
    facade.setFilter('dateTo', '2026-04-13');
    expect(repo.queries).toHaveLength(before);
    await facade.generate();
    expect(repo.queries).toHaveLength(before + 1);
    expect(repo.queries.at(-1)).toMatchObject({ formTypeId: 'CTQ', dateTo: '2026-04-13' });
  });

  it('período invertido: no consulta y muestra MSG-033 conservando los filtros (CA-CD-07-014)', async () => {
    await facade.init();
    const before = repo.queries.length;
    facade.setFilter('dateFrom', '2026-04-20');
    await facade.generate();
    expect(repo.queries).toHaveLength(before);
    expect(facade.validationError()).toBe(MSG.invertedPeriod);
    expect(facade.filters().dateFrom).toBe('2026-04-20');
    expect(facade.status()).toBe('data');
  });

  it('corregir el período limpia el mensaje de validación', async () => {
    await facade.init();
    facade.setFilter('dateFrom', '2026-04-20');
    await facade.generate();
    facade.setFilter('dateFrom', '2026-04-10');
    expect(facade.validationError()).toBeNull();
  });

  it('sin observaciones en ninguna variable pasa a estado vacío (CA-CD-07-002)', async () => {
    repo.variables = [aVariable('v1', []), aVariable('v2', [])];
    await facade.init();
    expect(facade.status()).toBe('empty');
  });

  it('error de consulta: estado error, conserva filtros y no muestra datos simulados (CA-CD-07-015)', async () => {
    await facade.init();
    facade.setFilter('formTypeId', 'CTQ');
    repo.failVariables = true;
    await facade.generate();
    expect(facade.status()).toBe('error');
    expect(facade.errorMessage).toBe(MSG.queryFailed);
    expect(facade.filters().formTypeId).toBe('CTQ');
  });

  it('reintentar tras un error repite la consulta con los mismos filtros y se recupera', async () => {
    await facade.init();
    facade.setFilter('formTypeId', 'CTQ');
    repo.failVariables = true;
    await facade.generate();
    repo.failVariables = false;
    await facade.generate();
    expect(facade.status()).toBe('data');
    expect(repo.queries.at(-1)).toMatchObject({ formTypeId: 'CTQ' });
  });

  it('falla del catálogo: estado error', async () => {
    repo.failCatalog = true;
    await facade.init();
    expect(facade.status()).toBe('error');
  });

  it('ignora una respuesta antigua que llega después de una consulta más reciente', async () => {
    await facade.init();
    let release: () => void = () => undefined;
    repo.gate = new Promise<void>((resolve) => (release = resolve));
    repo.variables = [aVariable('viejo', [1, 2])];
    const slow = facade.generate();
    repo.gate = null;
    repo.variables = [aVariable('nuevo', [5, 6])];
    await facade.generate();
    release();
    await slow;
    expect(facade.charts().map((c) => c.id)).toEqual(['nuevo']);
  });

  it('limpiar filtros restaura los valores por defecto sin consultar', async () => {
    await facade.init();
    const before = repo.queries.length;
    facade.setFilter('businessId', 'b2');
    facade.setFilter('formTypeId', 'CTQ');
    facade.reset();
    expect(facade.filters()).toMatchObject({ businessId: 'b1', formTypeId: 'CTP' });
    expect(repo.queries).toHaveLength(before);
  });

  describe('detalle', () => {
    it('abre el detalle con los registros de origen de esa Pregunta (CA-CD-07-017)', async () => {
      await facade.init();
      await facade.openDetail('v1');
      const d = facade.detail();
      expect(d.status).toBe('ready');
      if (d.status === 'ready') {
        expect(d.chart.id).toBe('v1');
        expect(d.chart.observations).toHaveLength(4);
      }
    });

    it('si falla conserva los gráficos y ofrece reintento con MSG-060 (CA-CD-07-016)', async () => {
      await facade.init();
      repo.failDetail = true;
      await facade.openDetail('v1');
      expect(facade.detail().status).toBe('error');
      expect(facade.charts()).toHaveLength(2);
      repo.failDetail = false;
      await facade.openDetail('v1');
      expect(facade.detail().status).toBe('ready');
    });

    it('cerrar vuelve a las gráficas y descarta una respuesta pendiente', async () => {
      await facade.init();
      const pending = facade.openDetail('v1');
      facade.closeDetail();
      await pending;
      expect(facade.detail().status).toBe('closed');
    });
  });
});
