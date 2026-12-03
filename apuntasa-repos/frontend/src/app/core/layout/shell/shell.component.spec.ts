import { TestBed } from '@angular/core/testing';
import { Router, TitleStrategy, provideRouter } from '@angular/router';
import { CurrentUserStore } from '../../auth/current-user.store';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../app.routes';
import { NAVIGATION } from '../navigation';
import { PageTitleStrategy } from '../page-title.strategy';

describe('ShellComponent', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: TitleStrategy, useExisting: PageTitleStrategy },
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  const root = (): HTMLElement => harness.routeNativeElement?.closest('app-shell') ?? document.body;
  const query = <T extends HTMLElement>(selector: string): T | null =>
    root().querySelector<T>(selector);

  it('muestra las seis vistas principales en el menú', async () => {
    await harness.navigateByUrl('/graficos');
    const labels = Array.from(root().querySelectorAll('.master-nav-item')).map((a) =>
      a.textContent?.trim(),
    );
    expect(labels).toEqual([
      'Gráficos de Control',
      'Ingreso de Resultados',
      'Descarga de Reportes',
      'Gestión de Formularios',
      'Gestión de Servicios',
      'Configurar Accesos',
    ]);
    expect(NAVIGATION[0]?.items).toHaveLength(6);
  });

  it('redirige la raíz a Gráficos de Control', async () => {
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Router).url).toBe('/graficos');
  });

  it('marca la vista activa con aria-current y muestra su título en la barra superior', async () => {
    await harness.navigateByUrl('/reportes');
    const active = query('.master-nav-item.active');
    expect(active?.textContent?.trim()).toBe('Descarga de Reportes');
    expect(active?.getAttribute('aria-current')).toBe('page');
    expect(query('.master-current')?.textContent?.trim()).toBe('Descarga de Reportes');
    expect(document.title).toBe('NOVA · APUNTASA · Descarga de Reportes');
  });

  it('abre y cierra el menú móvil con el botón, el fondo y Escape', async () => {
    await harness.navigateByUrl('/graficos');
    const sidebar = query('.master-sidebar');
    const menu = query<HTMLButtonElement>('.master-menu');

    menu?.click();
    harness.detectChanges();
    expect(sidebar?.classList.contains('open')).toBe(true);
    expect(menu?.getAttribute('aria-expanded')).toBe('true');
    expect(document.body.style.overflow).toBe('hidden');

    query<HTMLElement>('.master-scrim')?.click();
    harness.detectChanges();
    expect(sidebar?.classList.contains('open')).toBe(false);

    menu?.click();
    harness.detectChanges();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    harness.detectChanges();
    expect(sidebar?.classList.contains('open')).toBe(false);
  });

  it('cierra el menú móvil al navegar a otra vista', async () => {
    await harness.navigateByUrl('/graficos');
    query<HTMLButtonElement>('.master-menu')?.click();
    harness.detectChanges();

    query<HTMLAnchorElement>('a[href="/formularios"]')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/formularios');
    expect(query('.master-sidebar')?.classList.contains('open')).toBe(false);
  });

  it('muestra la página 404 para rutas desconocidas', async () => {
    await harness.navigateByUrl('/no-existe');
    expect(query('app-not-found h1')?.textContent).toContain('Página no encontrada');
  });

  describe('permisos por rol (5.0.1, SH-007)', () => {
    const labels = (): string[] =>
      Array.from(root().querySelectorAll('.master-nav-item')).map(
        (a) => a.textContent?.trim() ?? '',
      );

    it('el Administrador ve las seis vistas', async () => {
      await harness.navigateByUrl('/graficos');
      expect(labels()).toHaveLength(6);
    });

    it('el Editor y el Visualizador no ven Formularios, Servicios ni Accesos', async () => {
      for (const role of ['EDITOR', 'VISUALIZADOR'] as const) {
        TestBed.inject(CurrentUserStore).setRole(role);
        await harness.navigateByUrl('/graficos');
        harness.detectChanges();
        expect(labels()).toEqual([
          'Gráficos de Control',
          'Ingreso de Resultados',
          'Descarga de Reportes',
        ]);
      }
    });

    it('abrir por URL una vista administrativa sin permiso lleva a «Sin acceso» con MSG-003', async () => {
      TestBed.inject(CurrentUserStore).setRole('EDITOR');
      await harness.navigateByUrl('/formularios');
      expect(TestBed.inject(Router).url).toBe('/sin-acceso');
      expect(query('app-forbidden [role="alert"]')?.textContent).toContain(
        'No tienes permiso para realizar esta acción.',
      );
    });

    it('las vistas de operación siguen abiertas para el Visualizador', async () => {
      TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR');
      await harness.navigateByUrl('/reportes');
      expect(TestBed.inject(Router).url).toBe('/reportes');
    });
  });
});
