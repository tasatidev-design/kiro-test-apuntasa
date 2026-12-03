import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../../core/layout/toast/toast.service';
import { ServicesRepositoryPort } from '../../../domain/ports/services.repository.port';
import { SERVICES_MESSAGES as MSG } from '../../../domain/services.messages';
import { SERVICES_PROVIDERS } from '../../../infrastructure/providers';
import { FakeServicesRepository } from '../../../testing/fixtures';
import { StructureComponent } from './structure.component';

describe('StructureComponent', () => {
  let repo: FakeServicesRepository;
  let fixture: ComponentFixture<StructureComponent>;
  let answer = true;
  const asked: string[] = [];
  const toasts: string[] = [];

  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = <T extends HTMLElement = HTMLElement>(selector: string): T[] =>
    Array.from(el().querySelectorAll<T>(selector));
  const column = (n: number): HTMLElement => all('app-structure-column')[n - 1] as HTMLElement;
  const names = (n: number): string[] =>
    Array.from(column(n).querySelectorAll('.item-name')).map((b) => b.textContent?.trim() ?? '');
  const button = (scope: ParentNode, text: string): HTMLButtonElement => {
    const found = Array.from(scope.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === text,
    );
    if (!found) throw new Error(`No se encontró el botón "${text}"`);
    return found;
  };
  const settle = async (check: () => void): Promise<void> => {
    await vi.waitFor(() => {
      fixture.detectChanges();
      check();
    });
  };
  const type = (scope: ParentNode, selector: string, value: string): void => {
    const input = scope.querySelector<HTMLInputElement>(selector);
    if (!input) throw new Error(`No se encontró ${selector}`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const select = (n: number, name: string): void => {
    column(n).querySelector<HTMLButtonElement>(`button[aria-label="Seleccionar ${name}"]`)?.click();
    fixture.detectChanges();
  };
  const row = (n: number, name: string): HTMLElement =>
    Array.from(column(n).querySelectorAll<HTMLElement>('.item')).find((i) =>
      i.textContent?.includes(name),
    ) as HTMLElement;

  async function create(beforeRender: () => void = () => undefined): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [StructureComponent],
      providers: [
        ...SERVICES_PROVIDERS,
        { provide: ServicesRepositoryPort, useValue: repo },
        {
          provide: ConfirmService,
          useValue: {
            ask: (r: { message: string }) => (asked.push(r.message), Promise.resolve(answer)),
          },
        },
        { provide: ToastService, useValue: { show: (t: string) => toasts.push(t) } },
      ],
    }).compileComponents();
    beforeRender();
    fixture = TestBed.createComponent(StructureComponent);
    fixture.detectChanges();
    await settle(() => expect(all('app-structure-column')).toHaveLength(4));
  }

  beforeEach(() => {
    repo = new FakeServicesRepository();
    answer = true;
    asked.length = 0;
    toasts.length = 0;
  });

  describe('Administrador', () => {
    beforeEach(() => create());

    it('muestra los cuatro niveles; los inferiores esperan una selección', () => {
      expect(names(1)).toEqual(['Congelado', 'HyAP', 'Omega']);
      expect(column(2).textContent).toContain(MSG.selectParent);
      expect(el().textContent).toContain('CTP');
      expect(el().textContent).toContain('catálogo transversal');
    });

    it('seleccionar un elemento delimita el nivel siguiente por su cadena padre', () => {
      select(1, 'HyAP');
      expect(names(2)).toEqual(['Harina']);
      select(2, 'Harina');
      expect(names(3)).toEqual(['Secado']);
      select(3, 'Secado');
      expect(names(4)).toEqual(['Secador 01']);
      select(1, 'Omega');
      expect(names(2)).toEqual(['Omega']);
    });

    it('no ofrece eliminar: solo editar y cambiar el estado', () => {
      expect(all('button').some((b) => /eliminar|borrar/i.test(b.textContent ?? ''))).toBe(false);
      expect(row(1, 'HyAP').textContent).toContain('Editar');
      expect(row(1, 'HyAP').textContent).toContain('Inactivar');
    });

    it('agregar sin padre seleccionado señala el nivel requerido (MSG-061)', () => {
      type(column(2), '#add-category', 'Agua');
      button(column(2), 'Agregar').click();
      fixture.detectChanges();
      expect(column(2).querySelector('.field-error')?.textContent).toBe(
        'Selecciona Negocio para continuar.',
      );
    });

    it('agregar con nombre vacío o repetido muestra el mensaje bajo el campo (MSG-004, MSG-005)', () => {
      select(1, 'HyAP');
      button(column(2), 'Agregar').click();
      fixture.detectChanges();
      expect(column(2).querySelector('.field-error')?.textContent).toBe(MSG.nameRequired);
      type(column(2), '#add-category', ' harina ');
      button(column(2), 'Agregar').click();
      fixture.detectChanges();
      expect(column(2).querySelector('.field-error')?.textContent).toBe(MSG.duplicateName);
    });

    it('agregar suma un elemento nuevo pendiente, limpia el campo y no guarda todavía', () => {
      select(1, 'HyAP');
      type(column(2), '#add-category', 'Agua');
      button(column(2), 'Agregar').click();
      fixture.detectChanges();
      expect(names(2)).toEqual(['Agua', 'Harina']);
      expect(row(2, 'Agua').textContent).toContain('Nuevo');
      expect(column(2).querySelector<HTMLInputElement>('#add-category')?.value).toBe('');
      expect(el().querySelector('.pending-count')?.textContent).toContain(
        '1 cambio(s) sin guardar.',
      );
      expect(repo.saves).toHaveLength(0);
    });

    it('un Negocio se incorpora del catálogo corporativo con el nombre local prellenado', () => {
      const origin = column(1).querySelector<HTMLSelectElement>('select') as HTMLSelectElement;
      expect(Array.from(origin.options).map((o) => o.textContent?.trim())).toEqual([
        'Seleccione del catálogo corporativo',
        'CHD',
      ]);
      origin.value = 'corp-chd';
      origin.dispatchEvent(new Event('change'));
      fixture.detectChanges();
      expect(column(1).querySelector<HTMLInputElement>('#add-business')?.value).toBe('CHD');
      type(column(1), '#add-business', 'CHD Perú');
      button(column(1), 'Agregar').click();
      fixture.detectChanges();
      expect(names(1)).toContain('CHD Perú');
      expect(
        Array.from(column(1).querySelectorAll('select option')).map((o) => o.textContent?.trim()),
      ).not.toContain('CHD');
    });

    it('editar abre un diálogo con el identificador de solo lectura y aplica el nombre', () => {
      button(row(1, 'Congelado'), 'Editar').click();
      fixture.detectChanges();
      const id = el().querySelector<HTMLInputElement>('#edit-id');
      expect(id?.value).toBe('neg-3');
      expect(id?.readOnly).toBe(true);
      type(el(), '#edit-name', 'Congelados');
      button(el(), 'Aplicar cambio').click();
      fixture.detectChanges();
      expect(names(1)).toContain('Congelados');
      expect(row(1, 'Congelados').textContent).toContain('Modificado');
      expect(repo.saves).toHaveLength(0);
    });

    it('un nombre repetido en el diálogo se señala y conserva lo escrito', () => {
      button(row(1, 'Congelado'), 'Editar').click();
      fixture.detectChanges();
      type(el(), '#edit-name', 'omega');
      button(el(), 'Aplicar cambio').click();
      fixture.detectChanges();
      expect(el().querySelector('#edit-name-error')?.textContent).toBe(MSG.duplicateName);
      expect(el().querySelector<HTMLInputElement>('#edit-name')?.value).toBe('omega');
      expect(names(1)).not.toContain('omega');
    });

    it('inactivar con descendientes activos se rechaza bajo el elemento (MSG-081)', () => {
      button(row(1, 'HyAP'), 'Inactivar').click();
      fixture.detectChanges();
      expect(row(1, 'HyAP').querySelector('.field-error')?.textContent).toBe(MSG.activeDescendants);
      expect(row(1, 'HyAP').textContent).toContain('Activo');
    });

    it('inactivar un elemento sin descendientes lo marca pendiente y se puede reactivar', () => {
      button(row(1, 'Congelado'), 'Inactivar').click();
      fixture.detectChanges();
      expect(row(1, 'Congelado').textContent).toContain('Inactivo');
      expect(row(1, 'Congelado').textContent).toContain('Modificado');
      button(row(1, 'Congelado'), 'Reactivar').click();
      fixture.detectChanges();
      expect(el().querySelector('.pending-count')?.textContent).toContain(
        'Sin cambios pendientes.',
      );
    });

    it('un elemento nuevo se quita de la edición en vez de inactivarse', () => {
      select(1, 'HyAP');
      type(column(2), '#add-category', 'Agua');
      button(column(2), 'Agregar').click();
      fixture.detectChanges();
      button(row(2, 'Agua'), 'Quitar').click();
      fixture.detectChanges();
      expect(names(2)).toEqual(['Harina']);
    });

    it('Guardar configuración confirma, avisa MSG-001 y deja la estructura confirmada', async () => {
      button(row(1, 'Congelado'), 'Editar').click();
      fixture.detectChanges();
      type(el(), '#edit-name', 'Congelados');
      button(el(), 'Aplicar cambio').click();
      fixture.detectChanges();
      button(el(), 'Guardar configuración').click();
      await settle(() => expect(toasts).toEqual([MSG.saved]));
      await settle(() =>
        expect(el().querySelector('.pending-count')?.textContent).toContain(
          'Sin cambios pendientes.',
        ),
      );
      expect(row(1, 'Congelados').textContent).not.toContain('Modificado');
    });

    it('sin cambios, Guardar avisa que no hay nada que guardar', async () => {
      button(el(), 'Guardar configuración').click();
      await settle(() => expect(el().textContent).toContain(MSG.nothingToSave));
      expect(repo.saves).toHaveLength(0);
    });

    it('un rechazo del servidor señala el elemento y conserva la edición', async () => {
      button(row(1, 'Congelado'), 'Editar').click();
      fixture.detectChanges();
      type(el(), '#edit-name', 'Congelados');
      button(el(), 'Aplicar cambio').click();
      repo.nodes = [
        ...repo.nodes,
        {
          id: 'neg-9',
          level: 'BUSINESS',
          parentId: null,
          name: 'congelados',
          status: 'ACTIVE',
          originId: 'corp-chd',
        },
      ];
      button(el(), 'Guardar configuración').click();
      await settle(() => expect(el().textContent).toContain(MSG.saveRejected));
      expect(row(1, 'Congelados').querySelector('.field-error')?.textContent).toBe(
        MSG.duplicateName,
      );
    });

    it('un guardado incierto avisa MSG-006 y conserva los cambios', async () => {
      button(row(1, 'Congelado'), 'Inactivar').click();
      fixture.detectChanges();
      repo.saveError = new Error('sin respuesta');
      button(el(), 'Guardar configuración').click();
      await settle(() => expect(el().textContent).toContain(MSG.saveUncertain));
      expect(row(1, 'Congelado').textContent).toContain('Modificado');
      expect(toasts).toEqual([]);
    });

    it('Descartar cambios pide confirmar (MSG-002) y recupera lo guardado', async () => {
      button(row(1, 'Congelado'), 'Inactivar').click();
      fixture.detectChanges();
      button(el(), 'Descartar cambios').click();
      await settle(() => expect(row(1, 'Congelado').textContent).not.toContain('Modificado'));
      expect(asked).toEqual([MSG.discardChanges]);
    });

    it('Descartar está deshabilitado sin cambios', () => {
      expect(button(el(), 'Descartar cambios').disabled).toBe(true);
    });

    it('cancelar el descarte conserva la edición (CA-007)', async () => {
      answer = false;
      button(row(1, 'Congelado'), 'Inactivar').click();
      fixture.detectChanges();
      button(el(), 'Descartar cambios').click();
      await new Promise((r) => setTimeout(r, 20));
      fixture.detectChanges();
      expect(row(1, 'Congelado').textContent).toContain('Modificado');
    });

    it('cerrar la ventana con cambios sin guardar pide confirmación del navegador', () => {
      const leave = (): boolean => {
        const event = new Event('beforeunload', { cancelable: true });
        window.dispatchEvent(event);
        return event.defaultPrevented;
      };
      expect(leave()).toBe(false);
      button(row(1, 'Congelado'), 'Inactivar').click();
      fixture.detectChanges();
      expect(leave()).toBe(true);
    });

    it('salir con cambios pide confirmar y sin cambios no pregunta', async () => {
      expect(await fixture.componentInstance.confirmLeave()).toBe(true);
      button(row(1, 'Congelado'), 'Inactivar').click();
      answer = false;
      expect(await fixture.componentInstance.confirmLeave()).toBe(false);
      expect(asked).toEqual([MSG.discardChanges]);
    });
  });

  it('un rol sin administración solo consulta: sin altas, acciones ni guardar', async () => {
    await create(() => TestBed.inject(CurrentUserStore).setRole('EDITOR'));
    expect(el().textContent).toContain('Solo consulta');
    expect(all('input[type="text"]')).toHaveLength(0);
    expect(
      all('button').some((b) =>
        ['Editar', 'Inactivar', 'Agregar', 'Guardar configuración'].includes(
          b.textContent?.trim() ?? '',
        ),
      ),
    ).toBe(false);
    expect(names(1)).toEqual(['Congelado', 'HyAP', 'Omega']);
  });

  it('si falla la carga ofrece Reintentar', async () => {
    repo.failStructure = true;
    await TestBed.configureTestingModule({
      imports: [StructureComponent],
      providers: [...SERVICES_PROVIDERS, { provide: ServicesRepositoryPort, useValue: repo }],
    }).compileComponents();
    fixture = TestBed.createComponent(StructureComponent);
    fixture.detectChanges();
    await settle(() => expect(el().textContent).toContain(MSG.structureFailed));
    repo.failStructure = false;
    button(el(), 'Reintentar').click();
    await settle(() => expect(all('app-structure-column')).toHaveLength(4));
  });
});
