import { ChartQuery } from '../../domain/models/control-chart.model';
import { ControlChartRepositoryMock } from './control-chart.repository.mock';

const query = (overrides: Partial<ChartQuery> = {}): ChartQuery => ({
  businessId: 'hyap',
  siteId: 'vegueta',
  categoryId: 'harina',
  processId: 'cocina-prensa',
  equipmentId: 'cocina',
  formTypeId: 'CTP',
  dateFrom: '2026-04-11',
  dateTo: '2026-04-12',
  ...overrides,
});

describe('ControlChartRepositoryMock', () => {
  const repo = new ControlChartRepositoryMock();

  it('entrega el catálogo operativo con Negocios, Sedes y Tipos', async () => {
    const catalog = await repo.getCatalog();
    expect(catalog.businesses.map((b) => b.label)).toEqual(['HyAP', 'Omega']);
    expect(catalog.formTypes.map((t) => t.id)).toEqual(['CTP', 'CTQ', 'PRUEBAS', 'REG_PROD']);
  });

  it('CTP devuelve 5 variables numéricas con 14 registros en el período del demo', async () => {
    const vars = await repo.getVariables(query());
    expect(vars).toHaveLength(5);
    expect(vars.every((v) => v.observations.length === 14)).toBe(true);
  });

  it('cada Tipo de Formulario determina qué variables se recuperan', async () => {
    expect(await repo.getVariables(query({ formTypeId: 'CTQ' }))).toHaveLength(3);
    expect(await repo.getVariables(query({ formTypeId: 'PRUEBAS' }))).toHaveLength(2);
    expect(await repo.getVariables(query({ formTypeId: 'REG_PROD' }))).toHaveLength(1);
  });

  it('recorta las observaciones al período seleccionado (CA-CD-07-004)', async () => {
    const vars = await repo.getVariables(query({ dateFrom: '2026-04-12', dateTo: '2026-04-12' }));
    expect(vars[0]?.observations).toHaveLength(10);
    expect(vars[0]?.observations.every((o) => o.date === '2026-04-12')).toBe(true);
  });

  it('un período sin registros devuelve las variables sin observaciones', async () => {
    const vars = await repo.getVariables(query({ dateFrom: '2026-05-01', dateTo: '2026-05-02' }));
    expect(vars).toHaveLength(5);
    expect(vars.every((v) => v.observations.length === 0)).toBe(true);
  });

  it('el detalle devuelve solo esa Pregunta y falla si no existe', async () => {
    const detail = await repo.getVariableDetail(query(), 'temp');
    expect(detail.name).toBe('Temperatura cocina');
    await expect(repo.getVariableDetail(query(), 'nope')).rejects.toThrow();
  });
});
