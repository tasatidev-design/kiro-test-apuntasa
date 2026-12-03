import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ConfirmService } from '../../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../../core/layout/toast/toast.service';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import { FormRepositoryPort } from '../../../domain/ports/form.repository.port';
import { FORMS_PROVIDERS } from '../../../infrastructure/providers';
import { aDetail, aQuestion, FakeFormRepository } from '../../../testing/fixtures';
import { FormEditorComponent } from './form-editor.component';

describe('FormEditorComponent', () => {
  let repo: FakeFormRepository;
  let fixture: ComponentFixture<FormEditorComponent>;
  let navigate: ReturnType<typeof vi.spyOn>;
  let answer = true;
  const asked: string[] = [];
  const toasts: string[] = [];

  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = <T extends HTMLElement = HTMLElement>(selector: string): T[] =>
    Array.from(el().querySelectorAll<T>(selector));
  const one = <T extends HTMLElement = HTMLElement>(selector: string): T => {
    const found = el().querySelector<T>(selector);
    if (!found) throw new Error(`No se encontró ${selector}`);
    return found;
  };
  const button = (text: string): HTMLButtonElement => {
    const found = all<HTMLButtonElement>('button').find((b) => b.textContent?.includes(text));
    if (!found) throw new Error(`No se encontró el botón "${text}"`);
    return found;
  };
  const settle = async (check: () => void): Promise<void> => {
    await vi.waitFor(() => {
      fixture.detectChanges();
      check();
    });
  };
  const type = (selector: string, value: string): void => {
    const input = one<HTMLInputElement>(selector);
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const choose = (select: HTMLSelectElement, value: string): void => {
    select.value = value;
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  };
  const selectByLabel = (label: string): HTMLSelectElement => {
    const field = all('app-select-field').find((f) =>
      f.querySelector('label')?.textContent?.trim().startsWith(label),
    );
    const found = field?.querySelector('select');
    if (!found) throw new Error(`No se encontró el selector "${label}"`);
    return found;
  };

  async function create(id?: string, mode?: 'view'): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [FormEditorComponent],
      providers: [
        provideRouter([]),
        ...FORMS_PROVIDERS,
        { provide: FormRepositoryPort, useValue: repo },
        {
          provide: ConfirmService,
          useValue: {
            ask: (r: { message: string }) => (asked.push(r.message), Promise.resolve(answer)),
          },
        },
        { provide: ToastService, useValue: { show: (text: string) => toasts.push(text) } },
      ],
    }).compileComponents();
    navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    fixture = TestBed.createComponent(FormEditorComponent);
    if (id) fixture.componentRef.setInput('id', id);
    if (mode) fixture.componentRef.setInput('mode', mode);
    fixture.detectChanges();
    await settle(() => expect(el().querySelector('#form-name')).not.toBeNull());
  }

  /** Completa los datos mínimos de un Formulario nuevo. */
  async function fillNew(): Promise<void> {
    type('#form-name', 'Control nuevo');
    choose(selectByLabel('Negocio'), 'b1');
    choose(selectByLabel('Equipo'), 'e1');
    choose(selectByLabel('Tipo de Formulario'), 'CTP');
    all<HTMLInputElement>('.site-check input')[0]?.click();
    fixture.detectChanges();
    type('[id^="q-text-"]', 'Temperatura');
    choose(one<HTMLSelectElement>('[id^="q-unit-"]'), '°C');
    type('[id^="q-vmin-"]', '0');
    type('[id^="q-vmax-"]', '100');
  }

  beforeEach(() => {
    repo = new FakeFormRepository();
    answer = true;
    asked.length = 0;
    toasts.length = 0;
  });

  describe('Formulario nuevo', () => {
    beforeEach(() => create());

    it('presenta las tres secciones y una Pregunta numérica vacía', () => {
      expect(one('h1').textContent).toBe('Nuevo Formulario');
      const titles = all('h2').map((h) => h.textContent?.trim());
      expect(titles[0]).toBe('1. Datos del Formulario');
      expect(titles[1]).toContain('2. Preguntas del Formulario (1)');
      expect(titles[2]).toBe('3. Configuración por Sede');
      expect(all('app-question-card')).toHaveLength(1);
    });

    it('no ofrece Código Variable ni campos retirados', () => {
      expect(el().textContent).not.toMatch(/c[oó]digo variable/i);
      expect(all('label').some((l) => /SAP|NIR/.test(l.textContent ?? ''))).toBe(false);
    });

    it('pide primero un Negocio para ofrecer Sedes', () => {
      expect(el().textContent).toContain('Seleccione primero un Negocio.');
      choose(selectByLabel('Negocio'), 'b1');
      expect(all('.site-check').map((s) => s.textContent?.trim())).toEqual(['Callao', 'Chimbote']);
    });

    it('la cadena restringe Equipos según el Negocio', () => {
      choose(selectByLabel('Negocio'), 'b2');
      const options = Array.from(selectByLabel('Equipo').options).map((o) => o.textContent?.trim());
      expect(options).toEqual(['Seleccione', 'Equipo Omega 01']);
    });

    it('guardar vacío señala cada campo bajo el control y enfoca el primero (MSG-011)', async () => {
      button('Finalizar Formulario').click();
      await settle(() => expect(all('.field-error').length).toBeGreaterThan(3));
      expect(one('#form-name-error').textContent).toBe(MSG.required);
      await vi.waitFor(() => expect(document.activeElement?.id).toBe('form-name'));
      expect(repo.saves).toHaveLength(0);
      expect(navigate).not.toHaveBeenCalled();
    });

    it('un rango invertido muestra MSG-013 bajo el campo', async () => {
      await fillNew();
      type('[id^="q-vmin-"]', '50');
      type('[id^="q-vmax-"]', '10');
      button('Finalizar Formulario').click();
      await settle(() => expect(el().textContent).toContain(MSG.rangeInverted));
    });

    it('una Especificación fuera del Valor muestra MSG-014', async () => {
      await fillNew();
      type('[id^="q-smin-"]', '-5');
      type('[id^="q-smax-"]', '50');
      button('Finalizar Formulario').click();
      await settle(() => expect(el().textContent).toContain(MSG.specOutsideValue));
    });

    it('cambiar a Opción múltiple muestra las opciones; un valor duplicado muestra MSG-069', async () => {
      choose(one<HTMLSelectElement>('[id^="q-kind-"]'), 'CHOICE');
      expect(el().textContent).toContain('Opciones de respuesta');
      expect(el().querySelector('[id^="q-unit-"]')).toBeNull();
      button('+ Agregar opción').click();
      button('+ Agregar opción').click();
      fixture.detectChanges();
      const inputs = all<HTMLInputElement>('[id^="q-opt-"]');
      inputs[0]!.value = 'Sí';
      inputs[0]!.dispatchEvent(new Event('input'));
      inputs[1]!.value = 'sí';
      inputs[1]!.dispatchEvent(new Event('input'));
      type('#form-name', 'x');
      button('Finalizar Formulario').click();
      await settle(() => expect(el().textContent).toContain(MSG.duplicateOption));
    });

    it('añade, duplica, sube y elimina Preguntas', () => {
      button('+ Añadir Pregunta').click();
      fixture.detectChanges();
      expect(all('app-question-card')).toHaveLength(2);
      button('Duplicar').click();
      fixture.detectChanges();
      expect(all('app-question-card')).toHaveLength(3);
      one<HTMLButtonElement>('[aria-label="Subir pregunta"]:not([disabled])').click();
      fixture.detectChanges();
      all<HTMLButtonElement>('button')
        .filter((b) => b.textContent?.trim() === 'Eliminar')[0]
        ?.click();
      fixture.detectChanges();
      expect(all('app-question-card')).toHaveLength(2);
    });

    it('guarda un Formulario válido, avisa y vuelve al inventario (MSG-009)', async () => {
      await fillNew();
      button('Finalizar Formulario').click();
      await settle(() => expect(navigate).toHaveBeenCalledWith(['/formularios']));
      expect(toasts).toEqual([MSG.saved]);
      expect(repo.saves[0]).toMatchObject({
        name: 'Control nuevo',
        equipmentId: 'e1',
        formTypeId: 'CTP',
        siteIds: ['s1'],
      });
      expect(repo.saves[0]?.questions[0]).toMatchObject({
        text: 'Temperatura',
        unit: '°C',
        value: { min: 0, max: 100 },
      });
    });

    it('un rechazo por superposición conserva la edición y lo explica (MSG-015)', async () => {
      await fillNew();
      repo.saveResult = {
        status: 'OVERLAP',
        other: { ...aDetail(), name: 'Vigente' },
        sites: [{ id: 's1', label: 'Callao' }],
      };
      button('Finalizar Formulario').click();
      await settle(() => expect(el().textContent).toContain(MSG.overlap));
      expect(el().textContent).toContain('«Vigente» ya está activo en Callao.');
      expect(one<HTMLInputElement>('#form-name').value).toBe('Control nuevo');
      expect(navigate).not.toHaveBeenCalled();
    });

    it('un guardado incierto muestra MSG-066 y no navega (FE-06)', async () => {
      await fillNew();
      repo.saveError = new Error('sin respuesta');
      button('Finalizar Formulario').click();
      await settle(() =>
        expect(el().querySelector('[role="alert"]')?.textContent).toContain(MSG.saveUncertain),
      );
      expect(navigate).not.toHaveBeenCalled();
      expect(one<HTMLInputElement>('#form-name').value).toBe('Control nuevo');
    });

    it('Cancelar vuelve al inventario', () => {
      button('Cancelar').click();
      expect(navigate).toHaveBeenCalledWith(['/formularios']);
    });

    it('salir con cambios pide confirmar el descarte (MSG-002)', async () => {
      type('#form-name', 'algo');
      answer = false;
      expect(await fixture.componentInstance.confirmLeave()).toBe(false);
      expect(asked).toEqual([MSG.discardChanges]);
    });

    it('salir sin cambios no pregunta', async () => {
      expect(await fixture.componentInstance.confirmLeave()).toBe(true);
      expect(asked).toHaveLength(0);
    });
  });

  describe('edición con Resultados', () => {
    beforeEach(async () => {
      repo.details.set(
        'f1',
        aDetail({
          id: 'f1',
          name: 'Calidad',
          hasResults: true,
          sites: [
            { id: 's1', label: 'Callao' },
            { id: 's2', label: 'Chimbote' },
          ],
          questions: [aQuestion({ hasResponses: true })],
        }),
      );
      await create('f1');
    });

    it('es «Editar Formulario» con el Equipo y el Tipo bloqueados', () => {
      expect(one('h1').textContent).toBe('Editar Formulario');
      expect(one<HTMLInputElement>('#form-name').value).toBe('Calidad');
      expect(selectByLabel('Equipo').disabled).toBe(true);
      expect(selectByLabel('Negocio').disabled).toBe(true);
      expect(selectByLabel('Tipo de Formulario').disabled).toBe(true);
      expect(el().textContent).toContain(MSG.equipmentLocked);
      expect(el().textContent).toContain(MSG.structureLockedNote);
    });

    it('bloquea agregar Preguntas, el tipo, la obligatoriedad y la Unidad con Respuestas', () => {
      expect(button('+ Añadir Pregunta').disabled).toBe(true);
      expect(one<HTMLSelectElement>('[id^="q-kind-"]').disabled).toBe(true);
      expect(one<HTMLInputElement>('.required input').disabled).toBe(true);
      expect(one<HTMLSelectElement>('[id^="q-unit-"]').disabled).toBe(true);
      expect(el().textContent).toContain(MSG.lockedDefinition);
    });

    it('eliminar una Pregunta con Respuestas muestra MSG-064 y la conserva', () => {
      all<HTMLButtonElement>('button')
        .find((b) => b.textContent?.trim() === 'Eliminar')
        ?.click();
      fixture.detectChanges();
      expect(el().textContent).toContain(MSG.questionHasResponses);
      expect(all('app-question-card')).toHaveLength(1);
    });

    it('sí permite renombrar y ajustar rangos, y guarda con la misma identidad', async () => {
      type('#form-name', 'Calidad renombrada');
      type('[id^="q-vmax-"]', '200');
      button('Finalizar Formulario').click();
      await settle(() => expect(navigate).toHaveBeenCalled());
      expect(repo.saves[0]).toMatchObject({ id: 'f1', name: 'Calidad renombrada' });
      expect(repo.saves[0]?.questions[0]).toMatchObject({ id: 'q1', value: { min: 0, max: 200 } });
    });
  });

  describe('configuración por Sede', () => {
    beforeEach(async () => {
      repo.details.set(
        'f1',
        aDetail({
          id: 'f1',
          sites: [
            { id: 's1', label: 'Callao' },
            { id: 's2', label: 'Chimbote' },
          ],
          questions: [
            aQuestion({ text: 'Humedad' }),
            aQuestion({
              id: 'q2',
              order: 2,
              text: 'Observaciones',
              kind: 'TEXT',
              unit: null,
              value: null,
              spec: null,
            }),
          ],
        }),
      );
      await create('f1');
    });

    const config = (): HTMLElement => one('app-site-config');
    const rows = (): HTMLElement[] => Array.from(config().querySelectorAll<HTMLElement>('.row'));

    it('una pestaña por Sede aplicada, con la primera activa', () => {
      const tabs = Array.from(config().querySelectorAll('.tab')).map((t) => t.textContent?.trim());
      expect(tabs).toEqual(['Callao', 'Chimbote']);
      expect(config().querySelector('.tab.active')?.textContent?.trim()).toBe('Callao');
    });

    it('la Unidad se muestra general y en solo lectura; el texto no tiene Especificación', () => {
      expect(rows()[0]?.textContent).toContain('°C');
      expect(rows()[0]?.textContent).toContain('solo lectura');
      expect(rows()[1]?.textContent).toContain('No corresponde');
    });

    it('sin particularidad usa la Especificación general', () => {
      expect(rows()[0]?.textContent).toContain('Usa la general: 90 a 95');
    });

    it('ocultar una Pregunta en una Sede se refleja solo en esa Sede (RN-009)', () => {
      rows()[0]?.querySelector<HTMLInputElement>('.visible input')?.click();
      fixture.detectChanges();
      expect(rows()[0]?.textContent).toContain('Oculta');
      expect(el().querySelector('app-question-card')?.textContent).toContain('Callao: oculta');
      one<HTMLButtonElement>('.tab:nth-child(2)').click();
      fixture.detectChanges();
      expect(rows()[0]?.textContent).toContain('Visible');
    });

    it('ocultar la única Pregunta respondible en una Sede bloquea el guardado (MSG-080)', async () => {
      // Solo queda la Pregunta de texto; ocultarla en Callao deja la Sede sin Pregunta visible.
      rows()[0]?.querySelector<HTMLInputElement>('.visible input')?.click();
      rows()[1]?.querySelector<HTMLInputElement>('.visible input')?.click();
      fixture.detectChanges();
      button('Finalizar Formulario').click();
      await settle(() => expect(el().textContent).toContain(MSG.invalidStructure));
      expect(repo.saves).toHaveLength(0);
    });

    it('define una Especificación particular y la valida dentro del Valor (MSG-014)', async () => {
      button('Definir particular').click();
      fixture.detectChanges();
      type('[id^="sc-min-"]', '-10');
      button('Finalizar Formulario').click();
      await settle(() => expect(config().textContent).toContain(MSG.specOutsideValue));
      type('[id^="sc-min-"]', '91');
      type('[id^="sc-max-"]', '94');
      button('Finalizar Formulario').click();
      await settle(() => expect(repo.saves).toHaveLength(1));
      expect(repo.saves[0]?.questions[0]?.overrides).toEqual([
        { siteId: 's1', hidden: false, spec: { min: 91, max: 94 } },
      ]);
    });

    it('quitar la particularidad pide confirmar con MSG-077 y vuelve a la general', async () => {
      button('Definir particular').click();
      fixture.detectChanges();
      button('Quitar').click();
      await settle(() => expect(rows()[0]?.textContent).toContain('Usa la general'));
      expect(asked[0]).toContain('Sede Callao');
      expect(asked[0]).toContain('¿Confirmas quitar esta configuración particular');
    });

    it('cancelar el diálogo conserva la particularidad', async () => {
      answer = false;
      button('Definir particular').click();
      fixture.detectChanges();
      button('Quitar').click();
      await new Promise((r) => setTimeout(r, 20));
      fixture.detectChanges();
      expect(config().querySelector('[id^="sc-min-"]')).not.toBeNull();
    });
  });

  describe('modo consulta (Ver)', () => {
    beforeEach(async () => {
      repo.details.set(
        'f1',
        aDetail({
          id: 'f1',
          name: 'Calidad',
          hasResults: true,
          sites: [
            { id: 's1', label: 'Callao' },
            { id: 's2', label: 'Chimbote' },
          ],
          questions: [
            aQuestion({
              text: 'Humedad',
              hasResponses: true,
              overrides: [
                { siteId: 's1', hidden: false, spec: { min: 91, max: 94 } },
                { siteId: 's2', hidden: true, spec: null },
              ],
            }),
            aQuestion({
              id: 'q2',
              order: 2,
              text: 'Condición',
              kind: 'CHOICE',
              unit: null,
              value: null,
              spec: null,
              options: [
                { id: 'o1', label: 'Conforme', order: 1, hasResponses: true },
                { id: 'o2', label: 'Observado', order: 2, hasResponses: false },
              ],
            }),
          ],
        }),
      );
      await create('f1', 'view');
    });

    const locked = (selector: string): boolean[] =>
      all<HTMLInputElement>(selector).map(
        (c) => (c.closest('fieldset.lock') as HTMLFieldSetElement | null)?.disabled === true,
      );

    it('es la pantalla del editor con título, subtítulo e insignia de solo lectura', () => {
      expect(one('h1').textContent).toBe('Ver Formulario');
      expect(el().textContent).toContain('Definición del Formulario en modo consulta.');
      expect(el().textContent).toContain('Solo lectura');
      expect(all('h2').map((h) => h.textContent?.trim().slice(0, 2))).toEqual(['1.', '2.', '3.']);
    });

    it('muestra los mismos datos que el editor: Nombre, cadena, Tipo, Sedes, Preguntas y rangos', () => {
      expect(one<HTMLInputElement>('#form-name').value).toBe('Calidad');
      expect(selectByLabel('Equipo').selectedOptions[0]?.textContent?.trim()).toBe('Secador 01');
      expect(selectByLabel('Tipo de Formulario').value).toBe('CTP');
      expect(all<HTMLInputElement>('.site-check input').filter((c) => c.checked)).toHaveLength(2);
      expect(all('app-question-card')).toHaveLength(2);
      expect(one<HTMLInputElement>('[id^="q-vmax-"]').value).toBe('150');
      expect(one<HTMLInputElement>('[id^="q-smin-"]').value).toBe('90');
      expect(all<HTMLInputElement>('[id^="q-opt-"]').map((i) => i.value)).toEqual([
        'Conforme',
        'Observado',
      ]);
    });

    it('todos los campos están deshabilitados', () => {
      expect(locked('#form-name')).toEqual([true]);
      expect(locked('app-form-definition-fields select')).not.toContain(false);
      expect(locked('app-form-definition-fields input')).not.toContain(false);
      expect(locked('app-question-card input')).not.toContain(false);
      expect(locked('app-question-card select')).not.toContain(false);
    });

    it('no ofrece acciones de edición ni de guardado', () => {
      for (const text of [
        'Añadir Pregunta',
        'Duplicar',
        'Eliminar',
        'Agregar opción',
        'Finalizar',
        'Cancelar',
      ]) {
        expect(all('button').some((b) => b.textContent?.includes(text))).toBe(false);
      }
      expect(all('[aria-label="Subir pregunta"], [aria-label="Subir opción"]')).toHaveLength(0);
      expect(button('Volver a Gestión de Formularios')).toBeTruthy();
    });

    it('no muestra avisos de bloqueo de edición, solo que tiene Resultados', () => {
      expect(el().textContent).toContain(MSG.hasResultsNote);
      expect(el().textContent).not.toContain(MSG.structureLockedNote);
      expect(el().textContent).not.toContain(MSG.equipmentLocked);
      expect(el().textContent).not.toContain(MSG.lockedDefinition);
    });

    it('la configuración por Sede sigue navegable pero sin edición', () => {
      const tabs = all<HTMLButtonElement>('app-site-config .tab');
      expect(tabs.map((t) => t.disabled)).toEqual([false, false]);
      const specBefore = all<HTMLInputElement>('app-site-config [id^="sc-min-"]');
      expect(specBefore.map((i) => i.value)).toEqual(['91']);
      expect(specBefore[0]?.closest('fieldset')?.disabled).toBe(true);
      expect(
        all('app-site-config button').some((b) => /Quitar|Definir/.test(b.textContent ?? '')),
      ).toBe(false);
      tabs[1]!.click();
      fixture.detectChanges();
      expect(one('app-site-config .tab.active').textContent?.trim()).toBe('Chimbote');
      expect(one('app-site-config .row').textContent).toContain('Oculta');
    });

    it('no guarda ni queda con cambios pendientes', async () => {
      expect(repo.saves).toHaveLength(0);
      expect(await fixture.componentInstance.confirmLeave()).toBe(true);
      expect(asked).toHaveLength(0);
    });

    it('volver regresa al inventario', () => {
      button('Volver a Gestión de Formularios').click();
      expect(navigate).toHaveBeenCalledWith(['/formularios']);
    });
  });

  describe('estados de carga', () => {
    it('un Formulario inexistente muestra el aviso de no encontrado', async () => {
      await TestBed.configureTestingModule({
        imports: [FormEditorComponent],
        providers: [
          provideRouter([]),
          ...FORMS_PROVIDERS,
          { provide: FormRepositoryPort, useValue: repo },
        ],
      }).compileComponents();
      fixture = TestBed.createComponent(FormEditorComponent);
      fixture.componentRef.setInput('id', 'zzz');
      fixture.detectChanges();
      await settle(() => expect(el().textContent).toContain(MSG.notFound));
    });

    it('una falla del catálogo ofrece Reintentar', async () => {
      repo.failCatalog = true;
      await TestBed.configureTestingModule({
        imports: [FormEditorComponent],
        providers: [
          provideRouter([]),
          ...FORMS_PROVIDERS,
          { provide: FormRepositoryPort, useValue: repo },
        ],
      }).compileComponents();
      fixture = TestBed.createComponent(FormEditorComponent);
      fixture.detectChanges();
      await settle(() => expect(el().textContent).toContain(MSG.editorLoadFailed));
      repo.failCatalog = false;
      button('Reintentar').click();
      await settle(() => expect(el().querySelector('#form-name')).not.toBeNull());
    });
  });
});
