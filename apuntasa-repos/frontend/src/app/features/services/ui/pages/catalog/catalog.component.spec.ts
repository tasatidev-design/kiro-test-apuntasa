import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Viewport } from '../../../../../core/layout/viewport';
import { ServicesRepositoryPort } from '../../../domain/ports/services.repository.port';
import { SERVICES_MESSAGES as MSG } from '../../../domain/services.messages';
import { SERVICES_PROVIDERS } from '../../../infrastructure/providers';
import { FakeServicesRepository } from '../../../testing/fixtures';
import { CatalogComponent } from './catalog.component';

describe('CatalogComponent', () => {
  let repo: FakeServicesRepository;
  let fixture: ComponentFixture<CatalogComponent>;
  const compact = signal(false);
  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = <T extends HTMLElement = HTMLElement>(s: string): T[] =>
    Array.from(el().querySelectorAll<T>(s));
  const rows = (): string[] =>
    all('tbody tr').map((r) =>
      Array.from(r.querySelectorAll('td'))
        .map((c) => c.textContent?.trim())
        .join('|'),
    );
  const settle = async (check: () => void): Promise<void> => {
    await vi.waitFor(() => {
      fixture.detectChanges();
      check();
    });
  };
  const filter = (label: string): HTMLElement =>
    all('app-multi-select-field').find(
      (f) => f.querySelector('label')?.textContent?.trim() === label,
    ) as HTMLElement;
  const pick = (label: string, option: string): void => {
    const field = filter(label);
    if (!field.querySelector('.panel'))
      field.querySelector<HTMLButtonElement>('button.trigger')?.click();
    fixture.detectChanges();
    Array.from(field.querySelectorAll<HTMLLabelElement>('label.option'))
      .find((o) => o.textContent?.trim() === option)
      ?.querySelector('input')
      ?.click();
    fixture.detectChanges();
  };
  const button = (text: string): HTMLButtonElement =>
    all<HTMLButtonElement>('button').find(
      (b) => b.textContent?.trim() === text,
    ) as HTMLButtonElement;

  beforeEach(async () => {
    repo = new FakeServicesRepository();
    compact.set(false);
    await TestBed.configureTestingModule({
      imports: [CatalogComponent],
      providers: [
        ...SERVICES_PROVIDERS,
        { provide: ServicesRepositoryPort, useValue: repo },
        { provide: Viewport, useValue: { compact } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(CatalogComponent);
    fixture.detectChanges();
    await settle(() => expect(all('tbody tr').length).toBeGreaterThan(0));
  });

  it('muestra las relaciones existentes con su Tipo y estado, sin crear combinaciones', () => {
    expect(all('thead th').map((h) => h.textContent?.trim())).toEqual([
      'Negocio',
      'Categoría',
      'Proceso',
      'Equipo',
      'Tipo de Formulario',
      'Estado',
    ]);
    expect(rows()).toEqual([
      'Congelado|—|—|—|—|Activo',
      'HyAP|Harina|Secado|Secador 01|CTP|Activo',
      'Omega|Omega|Proceso Omega|Equipo Omega 01|—|Activo',
    ]);
    expect(el().textContent).toContain('3 relaciones');
  });

  it('el filtro de Tipo ofrece el catálogo transversal completo', () => {
    filter('Tipo de Formulario').querySelector<HTMLButtonElement>('button.trigger')?.click();
    fixture.detectChanges();
    expect(
      Array.from(filter('Tipo de Formulario').querySelectorAll('label.option')).map((o) =>
        o.textContent?.trim(),
      ),
    ).toEqual(['CTP', 'CTQ']);
  });

  it('seleccionar varios valores de un filtro incluye cualquiera de ellos', async () => {
    pick('Negocio', 'HyAP');
    pick('Negocio', 'Omega');
    await settle(() => expect(rows()).toHaveLength(2));
    expect(rows().map((r) => r.split('|')[0])).toEqual(['HyAP', 'Omega']);
  });

  it('entre filtros se exigen todos', async () => {
    pick('Negocio', 'HyAP');
    pick('Tipo de Formulario', 'CTQ');
    await settle(() => expect(el().textContent).toContain(MSG.catalogNoMatches));
    expect(all('tbody tr')).toHaveLength(0);
  });

  it('Limpiar filtros elimina las selecciones y vuelve al conjunto completo', async () => {
    pick('Negocio', 'HyAP');
    await settle(() => expect(rows()).toHaveLength(1));
    button('Limpiar filtros').click();
    await settle(() => expect(rows()).toHaveLength(3));
    expect(button('Limpiar filtros').disabled).toBe(true);
  });

  it('una falla muestra MSG-008 con Reintentar y conserva los filtros', async () => {
    pick('Negocio', 'HyAP');
    await settle(() => expect(rows()).toHaveLength(1));
    repo.failCatalog = true;
    pick('Negocio', 'Omega');
    await settle(() => expect(el().textContent).toContain(MSG.catalogFailed));
    expect(el().textContent).not.toContain(MSG.catalogNoMatches);
    repo.failCatalog = false;
    button('Reintentar').click();
    await settle(() => expect(rows()).toHaveLength(2));
  });

  it('es de solo lectura: sin acciones de edición', () => {
    expect(all('input[type="text"], textarea')).toHaveLength(0);
    expect(
      all('button').some((b) => /agregar|editar|guardar|inactivar/i.test(b.textContent ?? '')),
    ).toBe(false);
  });

  it('en pantalla compacta muestra tarjetas', async () => {
    compact.set(true);
    fixture.detectChanges();
    await settle(() => expect(all('.row-card')).toHaveLength(3));
    expect(all('table')).toHaveLength(0);
  });
});
