import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../../core/auth/current-user.store';
import { FileDownloader } from '../../../../../core/files/file-downloader';
import { Viewport } from '../../../../../core/layout/viewport';
import { ToastService } from '../../../../../core/layout/toast/toast.service';
import { Clock } from '../../../../../core/time/clock';
import { FixedClock } from '../../../../../core/time/fixed-clock.testing';
import { ReportError } from '../../../domain/models/report.model';
import { ReportRepositoryPort } from '../../../domain/ports/report.repository.port';
import { REPORTS_MESSAGES as MSG } from '../../../domain/reports.messages';
import { REPORTS_PROVIDERS } from '../../../infrastructure/providers';
import { FakeReportRepository, rows } from '../../../testing/fixtures';
import { ReportsComponent } from './reports.component';

describe('ReportsComponent', () => {
  let repo: FakeReportRepository;
  let fixture: ComponentFixture<ReportsComponent>;
  let compact = signal(false);
  const saved: string[] = [];

  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = (selector: string): HTMLElement[] =>
    Array.from(el().querySelectorAll<HTMLElement>(selector));
  const filtersPanel = (): HTMLElement => el().querySelector('app-report-filters') as HTMLElement;
  const button = (scope: ParentNode, text: string): HTMLButtonElement => {
    const found = Array.from(scope.querySelectorAll('button')).find((b) =>
      b.textContent?.trim().includes(text),
    );
    if (!found) throw new Error(`No se encontró el botón "${text}"`);
    return found;
  };
  const hasButton = (scope: ParentNode, text: string): boolean =>
    Array.from(scope.querySelectorAll('button')).some((b) => b.textContent?.trim().includes(text));
  const settle = async (check: () => void): Promise<void> => {
    await vi.waitFor(() => {
      fixture.detectChanges();
      check();
    });
  };
  const choose = (select: HTMLSelectElement, value: string): void => {
    select.value = value;
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  };
  const selectByLabel = (label: string): HTMLSelectElement => {
    const field = all('app-select-field').find(
      (f) => f.querySelector('label')?.textContent?.trim() === label,
    );
    const found = field?.querySelector('select');
    if (!found) throw new Error(`No se encontró el selector "${label}"`);
    return found;
  };
  const dateInput = (label: string): HTMLInputElement => {
    const field = all('app-date-field').find(
      (f) => f.querySelector('label')?.textContent?.trim() === label,
    );
    return field?.querySelector('input') as HTMLInputElement;
  };
  const setDate = (label: string, value: string): void => {
    const input = dateInput(label);
    input.value = value;
    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  };

  async function create(beforeRender: () => void = () => undefined): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [ReportsComponent],
      providers: [
        ...REPORTS_PROVIDERS,
        { provide: ReportRepositoryPort, useValue: repo },
        { provide: Clock, useValue: new FixedClock() },
        { provide: Viewport, useValue: { compact } },
        {
          provide: FileDownloader,
          useValue: { save: (_b: Blob, name: string) => saved.push(name) },
        },
      ],
    }).compileComponents();
    beforeRender();
    fixture = TestBed.createComponent(ReportsComponent);
    fixture.detectChanges();
    await settle(() => expect(el().textContent).not.toContain('Cargando filtros'));
  }

  const search = async (): Promise<void> => {
    button(filtersPanel(), 'Buscar').click();
    await settle(() => expect(all('app-report-results tbody tr').length).toBeGreaterThan(0));
  };

  beforeEach(() => {
    repo = new FakeReportRepository();
    compact = signal(false);
    saved.length = 0;
  });

  describe('estado inicial', () => {
    beforeEach(() => create());

    it('no consulta hasta pulsar Buscar y pide configurar filtros', () => {
      expect(repo.searches).toHaveLength(0);
      expect(el().textContent).toContain(MSG.idle);
      expect(el().textContent).toContain('0 registros');
    });

    it('propone hoy y los 7 días previos', () => {
      expect(dateInput('Fecha Desde').value).toBe('2026-09-01');
      expect(dateInput('Fecha Hasta').value).toBe('2026-09-08');
    });

    it('la descarga está deshabilitada sin búsqueda con resultados (CA-CD-06-004)', () => {
      expect(button(filtersPanel(), 'Descargar Excel').disabled).toBe(true);
    });

    it('ofrece Todos/Todas como primera opción de cada filtro', () => {
      expect(selectByLabel('Negocio').options[0]?.textContent?.trim()).toBe('Todos');
      expect(selectByLabel('Sede').options[0]?.textContent?.trim()).toBe('Todas');
    });
  });

  describe('consulta', () => {
    beforeEach(() => create());

    it('muestra las 11 columnas, la primera página y el total (CA-CD-06-001)', async () => {
      await search();
      expect(all('app-report-results thead th').map((h) => h.textContent?.trim())).toEqual([
        'Fecha',
        'Hora',
        'Negocio',
        'Sede',
        'Categoría',
        'Proceso',
        'Equipo',
        'Tipo de Formulario',
        'Pregunta',
        'Valor',
        'Unidad',
      ]);
      expect(all('app-report-results tbody tr')).toHaveLength(25);
      expect(el().querySelector('.count')?.textContent?.trim()).toBe('60 registros');
      expect(el().textContent).toContain('Mostrando 1–25 de 60');
    });

    it('presenta fecha dd/mm/aaaa y valor con su unidad en columnas separadas', async () => {
      await search();
      const cells = all('app-report-results tbody tr')[0]?.querySelectorAll('td') ?? [];
      expect(cells[0]?.textContent?.trim()).toBe('08/09/2026');
      expect(cells[9]?.textContent?.trim()).toBe('0');
    });

    it('cambia de página y de tamaño conservando el criterio (CA-CD-06-013)', async () => {
      await search();
      (
        el().querySelector(
          'app-pagination button[aria-label="Página siguiente"]',
        ) as HTMLButtonElement
      ).click();
      await settle(() => expect(el().textContent).toContain('Mostrando 26–50 de 60'));
      const size = el().querySelector('app-pagination select') as HTMLSelectElement;
      choose(size, '10');
      await settle(() => expect(all('app-report-results tbody tr')).toHaveLength(10));
      expect(el().textContent).toContain('Mostrando 1–10 de 60');
    });

    it('sin coincidencias muestra MSG-032 y mantiene la descarga deshabilitada (CA-CD-06-002)', async () => {
      repo.data = [];
      button(filtersPanel(), 'Buscar').click();
      await settle(() => expect(el().textContent).toContain(MSG.noResults));
      expect(button(filtersPanel(), 'Descargar Excel').disabled).toBe(true);
    });

    it('un fallo muestra MSG-034 con Reintentar, distinto de «sin resultados» (CA-CD-06-008)', async () => {
      repo.searchError = new ReportError('FAILED');
      button(filtersPanel(), 'Buscar').click();
      await settle(() =>
        expect(el().querySelector('[role="alert"]')?.textContent).toContain(MSG.queryFailed),
      );
      expect(el().textContent).not.toContain(MSG.noResults);
      repo.searchError = null;
      button(el(), 'Reintentar').click();
      await settle(() => expect(all('app-report-results tbody tr').length).toBeGreaterThan(0));
    });

    it('Fecha Desde posterior a Fecha Hasta: MSG-033 bajo el campo y no consulta (CA-CD-06-006)', async () => {
      setDate('Fecha Desde', '2026-09-10');
      button(filtersPanel(), 'Buscar').click();
      await settle(() => expect(el().querySelector('.field-error')).not.toBeNull());
      const error = el().querySelector('.field-error');
      expect(error?.textContent).toContain(MSG.invertedPeriod);
      expect(error?.getAttribute('role')).toBe('alert');
      expect(repo.searches).toHaveLength(0);
    });

    it('un rango mayor a 12 meses pide dividir la consulta', async () => {
      setDate('Fecha Desde', '2025-01-01');
      button(filtersPanel(), 'Buscar').click();
      await settle(() => expect(el().querySelector('.field-error')).not.toBeNull());
      expect(el().querySelector('.field-error')?.textContent).toContain('12 meses');
      expect(repo.searches).toHaveLength(0);
    });

    it('Limpiar filtros restablece criterios y resultados sin consultar (CA-CD-06-003)', async () => {
      await search();
      choose(selectByLabel('Negocio'), 'b2');
      button(filtersPanel(), 'Limpiar filtros').click();
      fixture.detectChanges();
      expect(selectByLabel('Negocio').value).toBe('ALL');
      expect(el().textContent).toContain(MSG.idle);
      expect(repo.searches).toHaveLength(1);
    });

    it('los filtros dependientes solo ofrecen combinaciones válidas (CA-CD-06-007)', () => {
      choose(selectByLabel('Negocio'), 'b2');
      expect(Array.from(selectByLabel('Sede').options).map((o) => o.textContent?.trim())).toEqual([
        'Todas',
        'Pucusana',
      ]);
    });

    it('cambiar un filtro avisa que hay que buscar de nuevo y deshabilita la descarga', async () => {
      await search();
      expect(button(filtersPanel(), 'Descargar Excel').disabled).toBe(false);
      choose(selectByLabel('Negocio'), 'b1');
      await settle(() => expect(el().textContent).toContain(MSG.stale));
      expect(button(filtersPanel(), 'Descargar Excel').disabled).toBe(true);
    });
  });

  describe('descarga', () => {
    beforeEach(() => create());

    it('entrega el archivo y confirma con MSG-035 (CA-CD-06-010)', async () => {
      await search();
      button(filtersPanel(), 'Descargar Excel').click();
      await settle(() => expect(saved).toEqual(['reporte.xlsx']));
      expect(TestBed.inject(ToastService).current()?.text).toBe(MSG.fileReady);
    });

    it('si falla la preparación muestra MSG-059 y no entrega archivo (CA-CD-06-009)', async () => {
      await search();
      repo.exportError = new ReportError('FAILED');
      button(filtersPanel(), 'Descargar Excel').click();
      await settle(() =>
        expect(el().querySelector('[role="alert"]')?.textContent).toContain(MSG.exportFailed),
      );
      expect(saved).toHaveLength(0);
    });
  });

  describe('permisos y alcance', () => {
    it('Administrador y Editor ven «Actualizar registros»; actualizar repite la consulta (CA-CD-06-015)', async () => {
      await create();
      await search();
      const before = repo.searches.length;
      button(filtersPanel(), 'Actualizar registros').click();
      await settle(() => expect(repo.searches).toHaveLength(before + 1));
    });

    it('el Visualizador no ve «Actualizar registros» pero sí descarga (CA-CD-06-014)', async () => {
      await create(() => TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR'));
      await search();
      expect(hasButton(filtersPanel(), 'Actualizar registros')).toBe(false);
      expect(button(filtersPanel(), 'Descargar Excel').disabled).toBe(false);
    });

    it('un Editor sin alcance ve MSG-031 y ningún filtro (CA-CD-06-017)', async () => {
      repo.contexts = [];
      await create(() => TestBed.inject(CurrentUserStore).setRole('EDITOR'));
      await settle(() => expect(el().textContent).toContain(MSG.noScopeAssigned));
      expect(all('app-report-filters')).toHaveLength(0);
    });
  });

  describe('presentación compacta', () => {
    it('muestra una tarjeta por Inspección con su lista Pregunta/Valor en lugar de la tabla', async () => {
      compact = signal(true);
      repo.data = rows(6);
      await create();
      button(filtersPanel(), 'Buscar').click();
      await settle(() => expect(all('app-report-results .group').length).toBeGreaterThan(0));
      expect(all('app-report-results table')).toHaveLength(0);
      expect(all('app-report-results .group')).toHaveLength(1);
      expect(all('app-report-results .item')).toHaveLength(6);
      expect(el().textContent).toContain('6 registros');
    });
  });
});
