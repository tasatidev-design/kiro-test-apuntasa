import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../../core/layout/toast/toast.service';
import { Viewport } from '../../../../../core/layout/viewport';
import { Clock } from '../../../../../core/time/clock';
import { FixedClock } from '../../../../../core/time/fixed-clock.testing';
import { ACCESS_MESSAGES as MSG } from '../../../domain/access-scope.messages';
import { AccessScopeRepositoryPort } from '../../../domain/ports/access-scope.repository.port';
import { ACCESS_SCOPE_PROVIDERS } from '../../../infrastructure/providers';
import { FakeAccessScopeRepository } from '../../../testing/fixtures';
import { AccessScopeComponent } from './access-scope.component';

describe('AccessScopeComponent', () => {
  let repo: FakeAccessScopeRepository;
  let fixture: ComponentFixture<AccessScopeComponent>;
  const compact = signal(false);
  let answer = true;
  const asked: string[] = [];
  const toasts: string[] = [];

  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = <T extends HTMLElement = HTMLElement>(s: string): T[] =>
    Array.from(el().querySelectorAll<T>(s));
  const button = (text: string, scope: ParentNode = el()): HTMLButtonElement => {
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
  const user = (name: string): HTMLButtonElement =>
    all<HTMLButtonElement>('.user-item').find((b) =>
      b.textContent?.includes(name),
    ) as HTMLButtonElement;
  const pickUser = async (name: string): Promise<void> => {
    user(name).click();
    await settle(() => expect(user(name).classList.contains('active')).toBe(true));
    await settle(() => expect(el().textContent).not.toContain('Cargando asignaciones'));
  };
  const group = (title: string): HTMLFieldSetElement =>
    all<HTMLFieldSetElement>('fieldset.multi').find((f) =>
      f.querySelector('legend')?.textContent?.includes(title),
    ) as HTMLFieldSetElement;
  const options = (title: string): string[] =>
    Array.from(group(title).querySelectorAll('label.check')).map(
      (l) => l.textContent?.trim() ?? '',
    );
  const check = (title: string, label: string): void => {
    const input = Array.from(group(title).querySelectorAll('label.check'))
      .find((l) => l.textContent?.trim() === label)
      ?.querySelector('input') as HTMLInputElement;
    input.click();
    fixture.detectChanges();
  };
  const isChecked = (title: string, label: string): boolean =>
    (
      Array.from(group(title).querySelectorAll('label.check'))
        .find((l) => l.textContent?.trim() === label)
        ?.querySelector('input') as HTMLInputElement
    ).checked;
  const date = (label: string, value: string, scope: ParentNode = el()): void => {
    const field = Array.from(scope.querySelectorAll('app-date-field')).find((f) =>
      f.querySelector('label')?.textContent?.includes(label),
    );
    const input = field?.querySelector('input') as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  };
  const fillForm = (
    types: string[],
    start: string,
    end = '',
    pick: { businesses: string[]; sites: string[] } = { businesses: ['HyAP'], sites: ['Callao'] },
  ): void => {
    for (const business of pick.businesses) check('Negocio', business);
    for (const site of pick.sites) check('Planta/Sede', site);
    for (const t of types) check('Tipo de Formulario', t);
    if (start) date('Fecha Inicio', start);
    if (end) date('Fecha Fin', end);
  };
  const rows = (): string[] =>
    all('tbody tr').map((r) =>
      Array.from(r.querySelectorAll('td'))
        .slice(0, 5)
        .map((c) => c.textContent?.replace(/\s+/g, ' ').trim())
        .join('|'),
    );

  async function create(beforeRender: () => void = () => undefined): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [AccessScopeComponent],
      providers: [
        ...ACCESS_SCOPE_PROVIDERS,
        { provide: AccessScopeRepositoryPort, useValue: repo },
        { provide: Clock, useValue: new FixedClock() },
        { provide: Viewport, useValue: { compact } },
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
    fixture = TestBed.createComponent(AccessScopeComponent);
    fixture.detectChanges();
    await settle(() => expect(all('.user-item').length).toBeGreaterThan(0));
  }

  beforeEach(() => {
    repo = new FakeAccessScopeRepository();
    compact.set(false);
    answer = true;
    asked.length = 0;
    toasts.length = 0;
  });

  describe('Administrador', () => {
    beforeEach(() => create());

    it('explica la frontera funcional y la jerarquía Negocio → Sede → Tipo, como el demo', () => {
      expect(el().textContent).toContain('Seguridad NOVA determina qué acciones');
      expect(el().textContent).toContain(
        'no crea ni administra Roles, Perfiles, Permisos o Usuarios',
      );
      expect(el().querySelector('.chain')?.textContent?.replace(/\s+/g, ' ')).toContain(
        'Negocio→Planta/Sede→Tipo de Formulario',
      );
      expect(el().textContent).toContain('Catálogo transversal');
      expect(el().textContent).toContain('Resumen del alcance seleccionado');
    });

    it('presenta Negocio, Planta/Sede y Tipo de Formulario como tres columnas de casillas', () => {
      const titles = all('fieldset.multi legend').map((l) =>
        l.textContent?.replace(/\s+/g, ' ').trim(),
      );
      expect(titles).toEqual(['1 Negocio', '2 Planta/Sede', '3 Tipo de Formulario']);
      expect(options('Negocio')).toEqual(['HyAP', 'Omega']);
      expect(all('fieldset.multi input[type="checkbox"]')).toHaveLength(2);
      expect(all('fieldset.multi select')).toHaveLength(0);
    });

    it('la vigencia va en un bloque aparte, debajo de las tres columnas', () => {
      const validity = el().querySelector('.validity') as HTMLElement;
      expect(validity.textContent).toContain('Vigencia del alcance');
      expect(validity.querySelectorAll('app-date-field')).toHaveLength(2);
      expect(el().querySelector('.hierarchy app-date-field')).toBeNull();
      const columns = el().querySelector('.hierarchy') as HTMLElement;
      expect(
        columns.compareDocumentPosition(validity) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it('lista los Usuarios como en el demo y los filtra al escribir', async () => {
      expect(all('.user-item')).toHaveLength(3);
      expect(user('Karem').textContent).toContain('Seguridad NOVA');
      const input = el().querySelector<HTMLInputElement>('#user-search') as HTMLInputElement;
      input.value = 'operador';
      input.dispatchEvent(new Event('input'));
      await settle(() => expect(all('.user-item')).toHaveLength(1));
    });

    it('sin Usuario la configuración no está habilitada', () => {
      expect(group('Negocio').disabled).toBe(true);
      expect(group('Planta/Sede').disabled).toBe(true);
      expect(group('Tipo de Formulario').disabled).toBe(true);
      expect(button('Agregar al resumen').disabled).toBe(true);
      expect(el().textContent).toContain(MSG.selectUser);
    });

    it('Guardar sin Usuario señala el campo de búsqueda (MSG-043) y no abre la confirmación', () => {
      button('Guardar configuración').click();
      fixture.detectChanges();
      expect(el().querySelector('#user-error')?.textContent).toBe(MSG.userRequired);
      expect(el().querySelector('dialog[open]')).toBeNull();
      expect(repo.saves).toHaveLength(0);
    });

    it('al elegir un Usuario muestra sus asignaciones vigentes, futuras y vencidas', async () => {
      await pickUser('Operador');
      expect(el().textContent).toContain('Configuración · Operador Planta');
      expect(rows()).toEqual([
        'HyAP|Chimbote|CTP|01/01/2027 — Sin fin|Futura',
        'HyAP|Callao|CTP|01/01/2026 — Sin fin|Vigente',
        'HyAP|Callao|CTQ|01/06/2025 — 31/03/2026|Vencida',
      ]);
      expect(group('Negocio').disabled).toBe(false);
    });

    it('otro Usuario no hereda las asignaciones del anterior (CA-004)', async () => {
      await pickUser('Operador');
      await pickUser('Supervisor');
      expect(rows()).toEqual(['Omega|Pucusana|CTP|01/01/2026 — Sin fin|Vigente']);
    });

    it('un Usuario sin asignaciones lo indica; un Administrador recibe el aviso de acceso integral', async () => {
      await pickUser('Karem');
      expect(el().textContent).toContain(MSG.noAssignments);
      expect(el().textContent).toContain(MSG.adminNote);
    });

    it('las Sedes salen de los Negocios marcados y los Tipos solo aparecen tras marcar una Sede', async () => {
      await pickUser('Operador');
      expect(options('Planta/Sede')).toEqual([]);
      expect(group('Planta/Sede').textContent).toContain('Seleccione un Negocio.');
      check('Negocio', 'HyAP');
      expect(options('Planta/Sede')).toEqual(['Callao', 'Chimbote']);
      expect(options('Tipo de Formulario')).toEqual([]);
      expect(group('Tipo de Formulario').textContent).toContain('Seleccione una Planta/Sede.');
      check('Planta/Sede', 'Callao');
      expect(options('Tipo de Formulario')).toEqual(['CTP', 'CTQ', 'Pruebas']);
      check('Negocio', 'Omega');
      expect(options('Planta/Sede')).toEqual(['Callao', 'Chimbote', 'Pucusana']);
    });

    it('al desmarcar un Negocio se quitan sus Sedes y, sin Sedes, se limpian los Tipos', async () => {
      await pickUser('Operador');
      check('Negocio', 'HyAP');
      check('Planta/Sede', 'Callao');
      check('Tipo de Formulario', 'CTQ');
      expect(isChecked('Tipo de Formulario', 'CTQ')).toBe(true);
      check('Negocio', 'HyAP');
      expect(options('Planta/Sede')).toEqual([]);
      expect(options('Tipo de Formulario')).toEqual([]);
      check('Negocio', 'HyAP');
      check('Planta/Sede', 'Callao');
      expect(isChecked('Tipo de Formulario', 'CTQ')).toBe(false);
    });

    it('el resumen del alcance seleccionado refleja las casillas marcadas', async () => {
      await pickUser('Operador');
      check('Negocio', 'HyAP');
      check('Planta/Sede', 'Callao');
      check('Tipo de Formulario', 'CTQ');
      const path = el().querySelector('.path-preview')?.textContent?.replace(/\s+/g, ' ');
      expect(path).toContain('Negocio: HyAP');
      expect(path).toContain('Planta/Sede: Callao');
      expect(path).toContain('Tipo de Formulario: CTQ');
    });

    it('agregar sin Tipo de Formulario señala la combinación incompleta (MSG-044)', async () => {
      await pickUser('Operador');
      fillForm([], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      expect(el().querySelector('.combination-error')?.textContent).toBe(MSG.combinationIncomplete);
    });

    it('un Negocio marcado sin ninguna de sus Sedes es combinación incompleta (MSG-044)', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '2026-09-01', '', { businesses: ['HyAP', 'Omega'], sites: ['Callao'] });
      button('Agregar al resumen').click();
      fixture.detectChanges();
      expect(el().querySelector('.combination-error')?.textContent).toBe(MSG.combinationIncomplete);
      expect(el().textContent).toContain('Sin cambios pendientes.');
    });

    it('sin Fecha Inicio (MSG-073) y con Fin anterior (MSG-045) se señala bajo el campo', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      expect(el().textContent).toContain(MSG.startRequired);
      date('Fecha Inicio', '2026-09-10');
      date('Fecha Fin', '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      expect(el().textContent).toContain(MSG.endBeforeStart);
    });

    it('una vigencia que se solapa se rechaza (MSG-046)', async () => {
      await pickUser('Operador');
      fillForm(['CTP'], '2026-06-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      expect(el().querySelector('.period-error')?.textContent).toBe(MSG.overlap);
      expect(el().textContent).toContain('Sin cambios pendientes.');
    });

    it('cada Tipo elegido es una fila nueva y nada se guarda todavía', async () => {
      await pickUser('Operador');
      fillForm(['CTQ', 'Pruebas'], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      expect(rows().slice(0, 2)).toEqual([
        'HyAP|Callao|CTQ|01/09/2026 — Sin fin|VigenteNuevo',
        'HyAP|Callao|Pruebas|01/09/2026 — Sin fin|VigenteNuevo',
      ]);
      expect(el().textContent).toContain('2 cambio(s) sin guardar.');
      expect(repo.saves).toHaveLength(0);
    });

    it('varias Sedes y Tipos generan una fila explícita por Sede × Tipo, cada Sede con su Negocio', async () => {
      await pickUser('Supervisor');
      fillForm(['CTQ', 'Pruebas'], '2026-09-01', '', {
        businesses: ['HyAP', 'Omega'],
        sites: ['Callao', 'Pucusana'],
      });
      button('Agregar al resumen').click();
      fixture.detectChanges();
      const added = rows().filter((r) => r.endsWith('Nuevo'));
      expect(added.sort()).toEqual([
        'HyAP|Callao|CTQ|01/09/2026 — Sin fin|VigenteNuevo',
        'HyAP|Callao|Pruebas|01/09/2026 — Sin fin|VigenteNuevo',
        'Omega|Pucusana|CTQ|01/09/2026 — Sin fin|VigenteNuevo',
        'Omega|Pucusana|Pruebas|01/09/2026 — Sin fin|VigenteNuevo',
      ]);
      expect(el().textContent).toContain('4 cambio(s) sin guardar.');
      expect(
        rows().some((r) => r.startsWith('HyAP|Pucusana') || r.startsWith('Omega|Callao')),
      ).toBe(false);
    });

    it('tras agregar, conserva Negocio y Sede y limpia Tipos y fechas para la siguiente carga', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      expect(isChecked('Negocio', 'HyAP')).toBe(true);
      expect(isChecked('Planta/Sede', 'Callao')).toBe(true);
      expect(isChecked('Tipo de Formulario', 'CTQ')).toBe(false);
    });

    it('una fila nueva se puede quitar', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      button('Quitar').click();
      fixture.detectChanges();
      expect(el().textContent).toContain('Sin cambios pendientes.');
    });

    it('modificar una vigencia en uso: el Inicio queda bloqueado y exige motivo', async () => {
      await pickUser('Operador');
      button('Modificar vigencia', all('tbody tr')[1] as HTMLElement).click();
      await settle(() => expect(el().querySelector('dialog[open]')).not.toBeNull());
      expect(el().textContent).toContain(MSG.startUsed);
      date('Fecha Fin', '2026-12-31', el().querySelector('dialog[open]') as HTMLElement);
      button('Aplicar cambio').click();
      fixture.detectChanges();
      expect(el().querySelector('dialog [role="alert"]')?.textContent).toBe(MSG.reasonRequired);
      const reason = el().querySelector<HTMLTextAreaElement>('#reason') as HTMLTextAreaElement;
      reason.value = 'Cierre por traslado';
      reason.dispatchEvent(new Event('input'));
      button('Aplicar cambio').click();
      await settle(() => expect(el().querySelector('dialog[open]')).toBeNull());
      expect(rows()[1]).toContain('01/01/2026 — 31/12/2026');
      expect(rows()[1]).toContain('Modificado');
      expect(el().textContent).toContain('Antes: 01/01/2026 — Sin fin');
      expect(el().textContent).toContain('Motivo: Cierre por traslado');
    });

    it('Restablecer deshace la modificación pendiente', async () => {
      await pickUser('Operador');
      button('Modificar vigencia', all('tbody tr')[1] as HTMLElement).click();
      await settle(() => expect(el().querySelector('dialog[open]')).not.toBeNull());
      date('Fecha Fin', '2026-12-31', el().querySelector('dialog[open]') as HTMLElement);
      const reason = el().querySelector<HTMLTextAreaElement>('#reason') as HTMLTextAreaElement;
      reason.value = 'x';
      reason.dispatchEvent(new Event('input'));
      button('Aplicar cambio').click();
      await settle(() => expect(el().querySelector('dialog[open]')).toBeNull());
      button('Restablecer').click();
      fixture.detectChanges();
      expect(el().textContent).toContain('Sin cambios pendientes.');
    });

    it('las asignaciones no se eliminan: no hay controles de borrado', async () => {
      await pickUser('Operador');
      expect(all('button').some((b) => /eliminar|borrar/i.test(b.textContent ?? ''))).toBe(false);
    });

    it('Guardar abre la confirmación con MSG-041; Cancelar conserva la selección (FA-01)', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      button('Guardar configuración').click();
      await settle(() => expect(el().querySelector('dialog[open]')).not.toBeNull());
      expect(el().querySelector('.confirm-question')?.textContent).toBe(MSG.confirmSave);
      expect(el().querySelector('dialog')?.textContent).toContain('Operador Planta');
      expect(el().querySelector('dialog')?.textContent).toContain('HyAP → Callao → CTQ');
      button('Cancelar', el().querySelector('dialog') as HTMLElement).click();
      await settle(() => expect(el().querySelector('dialog[open]')).toBeNull());
      expect(repo.saves).toHaveLength(0);
      expect(el().textContent).toContain('1 cambio(s) sin guardar.');
    });

    it('confirmar guarda, avisa MSG-040 y deja el alcance confirmado', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      button('Guardar configuración').click();
      await settle(() => expect(el().querySelector('dialog[open]')).not.toBeNull());
      button('Sí, guardar configuración').click();
      await settle(() => expect(toasts).toEqual([MSG.saved]));
      await settle(() => expect(el().textContent).toContain('Sin cambios pendientes.'));
      expect(rows()).toHaveLength(4);
      expect(rows().join(' ')).not.toContain('Nuevo');
    });

    it('un rechazo del servidor señala la fila y conserva la edición', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      repo.assignments.push({
        ...repo.assignments[0]!,
        id: 'a8',
        formType: { id: 'CTQ', label: 'CTQ' },
        start: '2026-08-01',
        end: null,
      });
      button('Guardar configuración').click();
      await settle(() => expect(el().querySelector('dialog[open]')).not.toBeNull());
      button('Sí, guardar configuración').click();
      await settle(() => expect(el().textContent).toContain(MSG.saveRejected));
      expect(el().querySelector('tbody .field-error')?.textContent).toBe(MSG.overlap);
      expect(toasts).toEqual([]);
    });

    it('un guardado incierto avisa MSG-074 y conserva los datos', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      repo.saveError = new Error('sin respuesta');
      button('Guardar configuración').click();
      await settle(() => expect(el().querySelector('dialog[open]')).not.toBeNull());
      button('Sí, guardar configuración').click();
      await settle(() => expect(el().textContent).toContain(MSG.saveUncertain));
      expect(el().textContent).toContain('1 cambio(s) sin guardar.');
    });

    it('cambiar de Usuario con cambios pide confirmar el descarte (MSG-002)', async () => {
      await pickUser('Operador');
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      fixture.detectChanges();
      answer = false;
      user('Supervisor').click();
      await settle(() => expect(asked).toEqual([MSG.discardChanges]));
      expect(user('Operador').classList.contains('active')).toBe(true);
    });

    it('cerrar la ventana con cambios pide confirmación del navegador', async () => {
      const leave = (): boolean => {
        const event = new Event('beforeunload', { cancelable: true });
        window.dispatchEvent(event);
        return event.defaultPrevented;
      };
      await pickUser('Operador');
      expect(leave()).toBe(false);
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      expect(leave()).toBe(true);
    });

    it('salir con cambios pide confirmar y sin cambios no pregunta', async () => {
      await pickUser('Operador');
      expect(await fixture.componentInstance.confirmLeave()).toBe(true);
      fillForm(['CTQ'], '2026-09-01');
      button('Agregar al resumen').click();
      answer = false;
      expect(await fixture.componentInstance.confirmLeave()).toBe(false);
    });

    it('en pantalla compacta muestra tarjetas', async () => {
      compact.set(true);
      await pickUser('Operador');
      await settle(() => expect(all('.row-card')).toHaveLength(3));
      expect(all('table')).toHaveLength(0);
    });
  });

  it('un rol sin administración solo consulta: ve asignaciones pero no el formulario ni Guardar', async () => {
    await create(() => TestBed.inject(CurrentUserStore).setRole('EDITOR'));
    await pickUser('Operador');
    expect(el().textContent).toContain('Solo consulta');
    expect(el().querySelector('app-scope-form')).toBeNull();
    expect(
      all('button').some((b) =>
        ['Guardar configuración', 'Modificar vigencia'].includes(b.textContent?.trim() ?? ''),
      ),
    ).toBe(false);
    expect(rows()).toHaveLength(3);
  });

  it('si falla la búsqueda de Usuarios ofrece Reintentar', async () => {
    repo.failUsers = true;
    await TestBed.configureTestingModule({
      imports: [AccessScopeComponent],
      providers: [
        ...ACCESS_SCOPE_PROVIDERS,
        { provide: AccessScopeRepositoryPort, useValue: repo },
        { provide: Clock, useValue: new FixedClock() },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AccessScopeComponent);
    fixture.detectChanges();
    await settle(() => expect(el().textContent).toContain(MSG.usersFailed));
    repo.failUsers = false;
    button('Reintentar').click();
    await settle(() => expect(all('.user-item').length).toBeGreaterThan(0));
  });
});
