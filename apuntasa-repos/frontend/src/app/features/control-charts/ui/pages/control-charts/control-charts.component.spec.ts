import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlChartsFacade } from '../../../application/facades/control-charts.facade';
import { GetChartDetailUseCase } from '../../../application/use-cases/get-chart-detail.use-case';
import { GetChartVariablesUseCase } from '../../../application/use-cases/get-chart-variables.use-case';
import { GetOperationalCatalogUseCase } from '../../../application/use-cases/get-operational-catalog.use-case';
import { CONTROL_CHARTS_MESSAGES as MSG } from '../../../domain/control-charts.messages';
import { ControlChartRepositoryPort } from '../../../domain/ports/control-chart.repository.port';
import { aVariable, FakeControlChartRepository } from '../../../testing/fixtures';
import { ControlChartsComponent } from './control-charts.component';

describe('ControlChartsComponent', () => {
  let repo: FakeControlChartRepository;
  let fixture: ComponentFixture<ControlChartsComponent>;

  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = (selector: string): HTMLElement[] => Array.from(el().querySelectorAll(selector));
  const one = <T extends HTMLElement>(selector: string): T => {
    const found = el().querySelector<T>(selector);
    if (!found) throw new Error(`No se encontró ${selector}`);
    return found;
  };
  const button = (text: string): HTMLButtonElement => {
    const found = all('button').find((b) => b.textContent?.trim().includes(text));
    if (!found) throw new Error(`No se encontró el botón "${text}"`);
    return found as HTMLButtonElement;
  };
  const settle = async (check: () => void): Promise<void> => {
    await vi.waitFor(() => {
      fixture.detectChanges();
      check();
    });
  };
  const select = (label: string): HTMLSelectElement => {
    const field = all('app-select-field').find(
      (f) => f.querySelector('label')?.textContent === label,
    );
    const found = field?.querySelector('select');
    if (!found) throw new Error(`No se encontró el selector "${label}"`);
    return found;
  };
  const choose = (target: HTMLSelectElement | HTMLInputElement, value: string): void => {
    target.value = value;
    target.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  };

  async function create(): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [ControlChartsComponent],
      providers: [
        { provide: ControlChartRepositoryPort, useValue: repo },
        GetOperationalCatalogUseCase,
        GetChartVariablesUseCase,
        GetChartDetailUseCase,
        ControlChartsFacade,
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(ControlChartsComponent);
    fixture.detectChanges();
  }

  beforeEach(() => {
    repo = new FakeControlChartRepository();
    repo.variables = [
      aVariable('v1', [3.7, 3.7, 3.5, 3.8, 3.8, 3.8, 3.9, 3.8, 3.6, 3.5, 3.4, 3.7, 3.7, 4.1]),
      aVariable('v2', [28, 29]),
    ];
  });

  it('muestra "Cargando gráficos…" mientras consulta', async () => {
    await create();
    expect(el().textContent).toContain('Cargando gráficos…');
    await settle(() => expect(all('app-chart-card')).toHaveLength(2));
  });

  it('presenta una tarjeta por Pregunta con indicadores a un decimal y chips de contexto y período', async () => {
    await create();
    await settle(() => expect(all('app-chart-card')).toHaveLength(2));

    expect(one('.summary-title').textContent).toContain('2 variables numéricas encontradas');
    const chips = all('.chip').map((c) => c.textContent?.trim());
    expect(chips).toEqual([
      'Negocio 1 · Sede 1 · Proc 1 · Equipo 1 · CTP',
      '11/04/2026 – 12/04/2026',
    ]);

    const first = all('app-chart-card')[0] as HTMLElement;
    expect(first.textContent).toContain('Variable v1');
    expect(first.textContent).toContain('u · 14 registros');
    const values = Array.from(first.querySelectorAll('.metric-value')).map((v) =>
      v.textContent?.trim(),
    );
    expect(values).toHaveLength(4);
    values.forEach((v) => expect(v).toMatch(/^-?\d+\.\d%?$/));
    expect(first.querySelector('svg')).not.toBeNull();
  });

  it('no asigna diagnósticos automáticos: sin estados Normal, Alerta ni Fuera de control (RN-GRF-006)', async () => {
    await create();
    await settle(() => expect(all('app-chart-card')).toHaveLength(2));
    expect(el().textContent).not.toMatch(/Fuera de control|Alerta|Normal/);
  });

  it('con pocas observaciones avisa MSG-037 sin desviación ni segmentos (CA-CD-07-003)', async () => {
    repo.variables = [aVariable('solo', [5])];
    await create();
    await settle(() => expect(all('app-chart-card')).toHaveLength(1));
    expect(el().textContent).toContain(MSG.singleObservation);
    const card = one('app-chart-card');
    const metrics = Array.from(card.querySelectorAll('.metric-value')).map((m) =>
      m.textContent?.trim(),
    );
    expect(metrics).toEqual(['5.0', '—', '—', '—']);
    const lines = Array.from(card.querySelectorAll('.limit-label')).map((l) =>
      l.textContent?.trim(),
    );
    expect(lines).toEqual(['Prom. 5.0']);
  });

  it('sin datos muestra MSG-036 y no dibuja gráficas (CA-CD-07-002)', async () => {
    repo.variables = [aVariable('v1', [])];
    await create();
    await settle(() => expect(el().textContent).toContain(MSG.noData));
    expect(all('app-chart-card')).toHaveLength(0);
    expect(el().querySelector('svg')).toBeNull();
  });

  it('error de consulta: muestra MSG-039 con "Reintentar" y conserva filtros (CA-CD-07-015)', async () => {
    repo.failVariables = true;
    await create();
    await settle(() => expect(one('[role="alert"]').textContent).toContain(MSG.queryFailed));
    expect(select('Negocio').value).toBe('b1');

    repo.failVariables = false;
    button('Reintentar').click();
    await settle(() => expect(all('app-chart-card')).toHaveLength(2));
  });

  it('cambiar Negocio actualiza las Sedes disponibles sin consultar hasta "Generar gráficos"', async () => {
    await create();
    await settle(() => expect(all('app-chart-card')).toHaveLength(2));
    const queries = repo.queries.length;

    choose(select('Negocio'), 'b2');
    expect(Array.from(select('Sede').options).map((o) => o.textContent?.trim())).toEqual([
      'Sede 3',
    ]);
    expect(repo.queries).toHaveLength(queries);

    button('Generar gráficos').click();
    await settle(() => expect(repo.queries).toHaveLength(queries + 1));
    expect(repo.queries.at(-1)?.businessId).toBe('b2');
  });

  it('período invertido: anuncia MSG-033 con role=alert y no consulta (CA-CD-07-014)', async () => {
    await create();
    await settle(() => expect(all('app-chart-card')).toHaveLength(2));
    const queries = repo.queries.length;

    const from = all('app-date-field')[0]?.querySelector('input') as HTMLInputElement;
    choose(from, '2026-04-30');
    button('Generar gráficos').click();
    fixture.detectChanges();

    expect(one('.field-error').getAttribute('role')).toBe('alert');
    expect(one('.field-error').textContent).toContain(MSG.invertedPeriod);
    expect(repo.queries).toHaveLength(queries);
  });

  it('"Limpiar filtros" restaura los valores iniciales', async () => {
    await create();
    await settle(() => expect(all('app-chart-card')).toHaveLength(2));
    choose(select('Tipo de Formulario'), 'CTQ');
    button('Limpiar filtros').click();
    fixture.detectChanges();
    expect(select('Tipo de Formulario').value).toBe('CTP');
  });

  describe('detalle', () => {
    async function openFirstDetail(): Promise<HTMLDialogElement> {
      await create();
      await settle(() => expect(all('app-chart-card')).toHaveLength(2));
      (all('app-chart-card')[0]?.querySelector('.card-footer button') as HTMLButtonElement).click();
      await settle(() => expect(el().querySelector('.detail-dialog table')).not.toBeNull());
      return one<HTMLDialogElement>('dialog');
    }

    it('abre el detalle con título, contexto, período y 5 indicadores', async () => {
      const dialog = await openFirstDetail();
      expect(dialog.hasAttribute('open')).toBe(true);
      expect(one('.modal-title').textContent).toBe('Variable v1');
      expect(one('.modal-sub').textContent).toContain('11/04/2026 – 12/04/2026');
      expect(dialog.querySelectorAll('.metric')).toHaveLength(5);
    });

    it('lista los registros de origen paginados de 10 en 10 y permite cambiar el tamaño', async () => {
      await openFirstDetail();
      expect(el().querySelectorAll('.detail-dialog tbody tr')).toHaveLength(10);
      expect(one('.detail-table-count').textContent).toContain('Mostrando 1–10 de 14 registros');

      button('Siguiente').click();
      fixture.detectChanges();
      expect(el().querySelectorAll('.detail-dialog tbody tr')).toHaveLength(4);
      expect(el().textContent).toContain('Página 2 de 2');
      expect(button('Siguiente').disabled).toBe(true);

      const size = one<HTMLSelectElement>('#detail-page-size');
      choose(size, 'all');
      expect(el().querySelectorAll('.detail-dialog tbody tr')).toHaveLength(14);
      expect(el().textContent).toContain('Página 1 de 1');
    });

    it('cierra con el botón Cerrar y vuelve a las gráficas', async () => {
      await openFirstDetail();
      button('Cerrar').click();
      fixture.detectChanges();
      expect(el().querySelector('.detail-dialog table')).toBeNull();
      expect(all('app-chart-card')).toHaveLength(2);
    });

    it('si falla muestra MSG-060 con reintento sin perder las gráficas (CA-CD-07-016)', async () => {
      await create();
      await settle(() => expect(all('app-chart-card')).toHaveLength(2));
      repo.failDetail = true;
      (all('app-chart-card')[0]?.querySelector('.card-footer button') as HTMLButtonElement).click();
      await settle(() => expect(el().textContent).toContain(MSG.detailFailed));
      expect(all('app-chart-card')).toHaveLength(2);

      repo.failDetail = false;
      button('Reintentar').click();
      await settle(() => expect(el().querySelector('.detail-dialog table')).not.toBeNull());
    });
  });

  describe('panel de filtros móvil', () => {
    it('se abre desde "Filtros" y se cierra con × y al generar', async () => {
      await create();
      await settle(() => expect(all('app-chart-card')).toHaveLength(2));
      const filters = one('.filters');
      expect(filters.classList.contains('open')).toBe(false);

      button('Filtros').click();
      fixture.detectChanges();
      expect(filters.classList.contains('open')).toBe(true);
      expect(filters.getAttribute('role')).toBe('dialog');

      one('.sheet-close').click();
      fixture.detectChanges();
      expect(filters.classList.contains('open')).toBe(false);

      button('Filtros').click();
      fixture.detectChanges();
      (all('.mobile-actions button').at(-1) as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(filters.classList.contains('open')).toBe(false);
    });
  });
});
