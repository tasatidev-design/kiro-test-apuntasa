import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CurrentUserStore } from '../../../../../core/auth/current-user.store';
import { FileDownloader } from '../../../../../core/files/file-downloader';
import { ConfirmService } from '../../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../../core/layout/toast/toast.service';
import { Viewport } from '../../../../../core/layout/viewport';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import { FormError } from '../../../domain/models/form.model';
import { FormRepositoryPort } from '../../../domain/ports/form.repository.port';
import { FORMS_PROVIDERS } from '../../../infrastructure/providers';
import { aForm, FakeFormRepository } from '../../../testing/fixtures';
import { FormsComponent } from './forms.component';

describe('FormsComponent', () => {
  let repo: FakeFormRepository;
  let fixture: ComponentFixture<FormsComponent>;
  const compact = signal(false);
  let answer = true;
  const saved: string[] = [];
  const toasts: string[] = [];

  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = (selector: string): HTMLElement[] =>
    Array.from(el().querySelectorAll<HTMLElement>(selector));
  const buttons = (text: string): HTMLButtonElement[] =>
    Array.from(el().querySelectorAll('button')).filter((b) => b.textContent?.includes(text));
  const button = (text: string): HTMLButtonElement => {
    const found = buttons(text)[0];
    if (!found) throw new Error(`No se encontró el botón "${text}"`);
    return found;
  };
  const settle = async (check: () => void): Promise<void> => {
    await vi.waitFor(() => {
      fixture.detectChanges();
      check();
    });
  };
  const selectByLabel = (label: string): HTMLSelectElement => {
    const field = all('app-select-field').find(
      (f) => f.querySelector('label')?.textContent?.trim() === label,
    );
    const found = field?.querySelector('select');
    if (!found) throw new Error(`No se encontró el selector "${label}"`);
    return found;
  };
  const type = (id: string, value: string): void => {
    const input = el().querySelector<HTMLInputElement>(`#${id}`);
    if (!input) throw new Error(`No se encontró #${id}`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };

  async function create(beforeRender: () => void = () => undefined): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [FormsComponent],
      providers: [
        provideRouter([]),
        ...FORMS_PROVIDERS,
        { provide: FormRepositoryPort, useValue: repo },
        { provide: Viewport, useValue: { compact } },
        { provide: ConfirmService, useValue: { ask: () => Promise.resolve(answer) } },
        { provide: ToastService, useValue: { show: (text: string) => toasts.push(text) } },
        {
          provide: FileDownloader,
          useValue: { save: (_b: Blob, name: string) => saved.push(name) },
        },
      ],
    }).compileComponents();
    beforeRender();
    fixture = TestBed.createComponent(FormsComponent);
    fixture.detectChanges();
  }

  beforeEach(() => {
    repo = new FakeFormRepository();
    compact.set(false);
    answer = true;
    saved.length = 0;
    toasts.length = 0;
  });

  it('muestra el inventario al abrir, sin pulsar Buscar', async () => {
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
    expect(el().querySelector('.count')?.textContent).toContain('60 formularios');
    expect(all('thead th').map((th) => th.textContent?.trim())).toEqual([
      '#',
      'Nombre',
      'Negocio',
      'Sedes',
      'Categoría',
      'Proceso',
      'Equipo',
      'Tipo',
      'Actualizado por',
      'Fecha actualización',
      'Estado',
      'Acciones',
    ]);
  });

  it('numera las filas según la página', async () => {
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
    expect(all('tbody tr')[0]?.querySelector('td')?.textContent).toBe('1');
    button('›').click();
    await settle(() => expect(all('tbody tr')[0]?.querySelector('td')?.textContent).toBe('26'));
  });

  it('muestra todas las Sedes del Formulario en una sola celda', async () => {
    repo.forms = [
      aForm({
        sites: [
          { id: 's1', label: 'Callao' },
          { id: 's2', label: 'Chimbote' },
        ],
      }),
    ];
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(1));
    expect(all('tbody td')[3]?.textContent).toBe('Callao, Chimbote');
  });

  it('sin coincidencias muestra MSG-016', async () => {
    repo.forms = [];
    await create();
    await settle(() => expect(el().textContent).toContain(MSG.noMatches));
  });

  it('una consulta fallida muestra el error con Reintentar y no «sin coincidencias»', async () => {
    repo.searchError = new FormError('FAILED');
    await create();
    await settle(() =>
      expect(el().querySelector('[role="alert"]')?.textContent).toContain(MSG.queryFailed),
    );
    expect(el().textContent).not.toContain(MSG.noMatches);
    repo.searchError = null;
    button('Reintentar').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
  });

  it('filtra por nombre al pulsar Buscar y avisa si los filtros están desactualizados', async () => {
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
    type('forms-name', 'Formulario 00');
    expect(el().textContent).toContain(MSG.stale);
    button('Buscar').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(9));
    expect(el().textContent).not.toContain(MSG.stale);
  });

  it('Enter en el nombre también busca', async () => {
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
    type('forms-name', 'Formulario 05');
    el()
      .querySelector('#forms-name')
      ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await settle(() => expect(all('tbody tr')).toHaveLength(10));
  });

  it('filtra por Estado', async () => {
    repo.forms = [aForm({ id: 'a' }), aForm({ id: 'b', name: 'Otro', status: 'INACTIVE' })];
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(2));
    const select = selectByLabel('Estado');
    select.value = 'INACTIVE';
    select.dispatchEvent(new Event('change'));
    button('Buscar').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(1));
    expect(all('tbody tr')[0]?.textContent).toContain('Otro');
  });

  it('Limpiar filtros restablece el inventario completo', async () => {
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
    type('forms-name', 'zzz');
    button('Buscar').click();
    await settle(() => expect(el().textContent).toContain(MSG.noMatches));
    button('Limpiar filtros').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
  });

  it('cada fila ofrece Ver, Editar e Inactivar con enlaces a su Formulario', async () => {
    repo.forms = [aForm({ id: 'abc', name: 'Mi Formulario' })];
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(1));
    const row = all('tbody tr')[0] as HTMLElement;
    const links = Array.from(row.querySelectorAll('a')).map((a) => [
      a.textContent?.trim(),
      a.getAttribute('href'),
    ]);
    expect(links).toEqual([
      ['Ver', '/abc'],
      ['Editar', '/abc/editar'],
    ]);
    expect(row.querySelector('button')?.textContent?.trim()).toBe('Inactivar');
  });

  it('los Formularios inactivos ofrecen Reactivar', async () => {
    repo.forms = [aForm({ status: 'INACTIVE' })];
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(1));
    expect(all('tbody tr button')[0]?.textContent?.trim()).toBe('Reactivar');
    expect(all('tbody .tag')[1]?.textContent?.trim()).toBe('Inactivo');
  });

  it('Inactivar confirmado cambia el estado y avisa', async () => {
    repo.forms = [aForm({ id: 'a', name: 'Mi Formulario' })];
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(1));
    all('tbody tr button')[0]?.click();
    await settle(() => expect(toasts).toEqual(['Formulario «Mi Formulario» inactivado.']));
    await settle(() => expect(all('tbody tr button')[0]?.textContent?.trim()).toBe('Reactivar'));
  });

  it('Inactivar cancelado no cambia nada', async () => {
    answer = false;
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
    all('tbody tr button')[0]?.click();
    await new Promise((r) => setTimeout(r, 20));
    expect(repo.statusChanges).toHaveLength(0);
  });

  it('una reactivación rechazada muestra el literal del catálogo y el conflicto', async () => {
    repo.forms = [
      aForm({ id: 'a', name: 'Nuevo', status: 'INACTIVE' }),
      aForm({ id: 'b', name: 'Vigente' }),
    ];
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(2));
    const row = all('tbody tr').find((r) => r.textContent?.includes('Nuevo'));
    row?.querySelector('button')?.click();
    await settle(() =>
      expect(el().querySelector('[role="alert"]')?.textContent).toContain(MSG.overlap),
    );
    expect(el().textContent).toContain('«Vigente» ya está activo en Callao.');
  });

  it('Exportar descarga el archivo del criterio aplicado', async () => {
    await create();
    await settle(() => expect(button('Exportar Formularios').disabled).toBe(false));
    button('Exportar Formularios').click();
    await settle(() => expect(saved).toEqual(['formularios.xlsx']));
  });

  it('Exportar queda deshabilitado sin coincidencias', async () => {
    repo.forms = [];
    await create();
    await settle(() => expect(el().textContent).toContain(MSG.noMatches));
    expect(button('Exportar Formularios').disabled).toBe(true);
  });

  it('ofrece «+ Nuevo Formulario» como enlace', async () => {
    await create();
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
    const link = all('a').find((a) => a.textContent?.includes('Nuevo Formulario'));
    expect(link?.getAttribute('href')).toBe('/nuevo');
  });

  it('un rol sin administración no ve Editar, Inactivar, Nuevo ni Exportar', async () => {
    await create(() => TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR'));
    await settle(() => expect(all('tbody tr')).toHaveLength(25));
    expect(buttons('Inactivar')).toHaveLength(0);
    expect(all('a').filter((a) => a.textContent?.includes('Editar'))).toHaveLength(0);
    expect(all('a').filter((a) => a.textContent?.includes('Nuevo Formulario'))).toHaveLength(0);
    expect(buttons('Exportar')).toHaveLength(0);
    expect(all('a').filter((a) => a.textContent?.trim() === 'Ver').length).toBe(25);
  });

  it('en pantalla compacta muestra tarjetas en vez de tabla', async () => {
    compact.set(true);
    repo.forms = [aForm({ name: 'Mi Formulario' })];
    await create();
    await settle(() => expect(all('.form-card')).toHaveLength(1));
    expect(all('table')).toHaveLength(0);
    expect(all('.form-card')[0]?.textContent).toContain('Mi Formulario');
  });
});
