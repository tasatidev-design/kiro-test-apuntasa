import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../../core/layout/toast/toast.service';
import { Clock } from '../../../../../core/time/clock';
import { FixedClock } from '../../../../../core/time/fixed-clock.testing';
import { ResultsEntryRepositoryPort } from '../../../domain/ports/results-entry.repository.port';
import { RESULTS_ENTRY_MESSAGES as MSG } from '../../../domain/results-entry.messages';
import { RESULTS_ENTRY_PROVIDERS } from '../../../infrastructure/providers';
import {
  aChoiceQuestion,
  aForm,
  anInspection,
  aQuestion,
  aTextQuestion,
  aTitle,
  FakeResultsEntryRepository,
} from '../../../testing/fixtures';
import { ResultsEntryComponent } from './results-entry.component';

describe('ResultsEntryComponent', () => {
  let repo: FakeResultsEntryRepository;
  let fixture: ComponentFixture<ResultsEntryComponent>;

  const form = aForm([
    aTitle('t'),
    aQuestion({
      id: 'a',
      name: 'Temperatura',
      required: true,
      outOfRangeMessage: 'Avisar al supervisor.',
    }),
    aChoiceQuestion({ id: 'c', required: true }),
    aTextQuestion({ id: 'obs' }),
  ]);

  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = (selector: string): HTMLElement[] =>
    Array.from(el().querySelectorAll<HTMLElement>(selector));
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
  const hasButton = (text: string): boolean =>
    all('button').some((b) => b.textContent?.trim().includes(text));
  const hour = (time: string): HTMLButtonElement => {
    const found = all('app-hour-strip .hour').find((b) => b.textContent?.trim() === time);
    if (!found) throw new Error(`No se encontró la hora ${time}`);
    return found as HTMLButtonElement;
  };
  /** Recorre la grilla con las flechas hasta que la hora esté visible. */
  const reveal = (time: string): void => {
    for (
      let i = 0;
      i < 30 && !all('app-hour-strip .hour').some((b) => b.textContent?.trim() === time);
      i++
    ) {
      one<HTMLButtonElement>('app-hour-strip .hour-nav:last-of-type').click();
      fixture.detectChanges();
    }
  };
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
  const type = (id: string, value: string): void => {
    const input = one<HTMLInputElement>(`#answer-${id}`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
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

  /** `beforeRender` permite ajustar rol o estado después de configurar el módulo y antes de crear la pantalla. */
  async function create(beforeRender: () => void = () => undefined): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [ResultsEntryComponent],
      providers: [
        ...RESULTS_ENTRY_PROVIDERS,
        { provide: ResultsEntryRepositoryPort, useValue: repo },
        { provide: Clock, useValue: new FixedClock() },
      ],
    }).compileComponents();
    beforeRender();
    fixture = TestBed.createComponent(ResultsEntryComponent);
    fixture.detectChanges();
    await settle(() =>
      expect(el().querySelector('.content')?.textContent?.includes('Cargando contexto')).toBe(
        false,
      ),
    );
  }

  async function openProcess(): Promise<void> {
    choose(selectByLabel('Unidad de Negocio *'), 'b1');
    choose(selectByLabel('Sede *'), 's1');
    await settle(() => expect(all('.process-card').length).toBeGreaterThan(0));
    all('.process-card')[0]?.click();
    await settle(() => expect(all('app-equipment-selector')).toHaveLength(1));
    await settle(() => expect(el().textContent).not.toContain('Cargando…'));
  }

  beforeEach(() => {
    repo = new FakeResultsEntryRepository();
    repo.resolution = { kind: 'single', form };
    repo.inspections = [
      anInspection({ a: '91.5', c: 'ok' }, { time: '09:00' }),
      anInspection({ a: '93.0', c: 'mant' }, { time: '10:00' }),
    ];
  });

  describe('selección de contexto', () => {
    it('al inicio no hay procesos ni datos de captura hasta elegir Negocio y Sede (fig. 9.4)', async () => {
      await create();
      expect(el().textContent).toContain('Seleccione Unidad de Negocio y Sede');
      expect(all('.process-card')).toHaveLength(0);
      expect(all('app-hour-strip')).toHaveLength(0);
      expect(selectByLabel('Sede *').disabled).toBe(true);
    });

    it('Negocio habilita Sede y Sede lista los Procesos agrupados por Categoría', async () => {
      await create();
      choose(selectByLabel('Unidad de Negocio *'), 'b1');
      expect(selectByLabel('Sede *').disabled).toBe(false);
      choose(selectByLabel('Sede *'), 's1');
      await settle(() => expect(all('.process-card')).toHaveLength(2));
      expect(all('.category-title').map((t) => t.textContent?.trim())).toEqual(['HARINA', 'AGUA']);
    });

    it('el filtro de Categoría acota los Procesos', async () => {
      await create();
      choose(selectByLabel('Unidad de Negocio *'), 'b1');
      choose(selectByLabel('Sede *'), 's1');
      await settle(() => expect(all('.process-card')).toHaveLength(2));
      choose(selectByLabel('Categoría de Proceso'), 'agua');
      expect(all('.process-card')).toHaveLength(1);
    });

    it('un Editor sin alcance ve MSG-031 y ningún selector (CA-CD-03-029)', async () => {
      repo.scope = { businesses: [] };
      await create(() => TestBed.inject(CurrentUserStore).setRole('EDITOR'));
      await settle(() => expect(el().textContent).toContain(MSG.noScopeAssigned));
      expect(all('app-context-selector')).toHaveLength(0);
    });

    it('elegir un Proceso abre la captura con su nombre y el contexto', async () => {
      await create();
      await openProcess();
      expect(one('.page-title').textContent).toContain('Cocina - Prensa');
      expect(one('.page-badge').textContent).toContain('HyAP · Callao');
      expect(all('.eq-chip').map((c) => c.textContent?.trim())).toEqual(['Cocina', 'Prensa']);
      expect(all('.tab').map((c) => c.textContent?.trim())).toEqual(['CTP', 'CTQ']);
    });

    it('"volver" regresa a la selección de contexto', async () => {
      await create();
      await openProcess();
      one('.page-back').click();
      await settle(() => expect(all('app-context-selector')).toHaveLength(1));
    });
  });

  describe('captura por Hora', () => {
    beforeEach(async () => {
      await create();
      await openProcess();
    });

    it('antes de elegir Hora pide seleccionar una y no crea registros', () => {
      expect(el().textContent).toContain(
        'Seleccione una hora para registrar o consultar resultados.',
      );
      expect(repo.saved).toHaveLength(0);
    });

    it('marca las Horas con datos guardados', () => {
      expect(hour('09:00').classList.contains('registered')).toBe(true);
      expect(hour('11:00').classList.contains('registered')).toBe(false);
    });

    it('una Hora sin registro muestra MSG-018 y campos vacíos (CA-CD-03-003)', async () => {
      hour('11:00').click();
      await settle(() => expect(el().textContent).toContain(MSG.noRecordForHour));
      expect(one<HTMLInputElement>('#answer-a').value).toBe('');
    });

    it('una Hora guardada recupera sus propios valores (CA-CD-03-005)', async () => {
      hour('09:00').click();
      await settle(() => expect(one<HTMLInputElement>('#answer-a').value).toBe('91.5'));
      hour('10:00').click();
      await settle(() => expect(one<HTMLInputElement>('#answer-a').value).toBe('93.0'));
    });

    it('muestra Título, Pregunta obligatoria, opción y texto', async () => {
      hour('11:00').click();
      await settle(() => expect(all('app-answer-field')).toHaveLength(4));
      expect(one('.title-row').textContent).toContain('Sección');
      expect(all('.req')).toHaveLength(2);
      expect(one('#answer-c').tagName).toBe('SELECT');
      expect(one('#answer-obs').tagName).toBe('TEXTAREA');
    });

    it('un valor fuera de rango se marca bajo el campo, con texto personalizado y bloquea el guardado', async () => {
      hour('11:00').click();
      await settle(() => expect(all('app-answer-field')).toHaveLength(4));
      type('a', '999');
      const message = one('app-answer-field .error-text').textContent ?? '';
      expect(message).toContain('del Rango de Valor');
      expect(message).toContain('Avisar al supervisor.');
      expect(one('#answer-a').getAttribute('aria-invalid')).toBe('true');
      button('Guardar').click();
      expect(repo.saved).toHaveLength(0);
    });

    it('fuera de Especificación advierte y permite guardar (RN-027)', async () => {
      hour('11:00').click();
      await settle(() => expect(all('app-answer-field')).toHaveLength(4));
      type('a', '100');
      choose(one<HTMLSelectElement>('#answer-c'), 'ok');
      expect(one('app-answer-field .warn-text').textContent).toContain('de Especificación');
      button('Guardar').click();
      await settle(() => expect(repo.saved).toHaveLength(1));
    });

    it('guarda una Hora nueva y confirma con MSG-017 (CA-CD-03-001)', async () => {
      hour('11:00').click();
      await settle(() => expect(all('app-answer-field')).toHaveLength(4));
      type('a', '92');
      choose(one<HTMLSelectElement>('#answer-c'), 'ok');
      button('Guardar').click();
      await settle(() => expect(repo.saved).toHaveLength(1));
      expect(TestBed.inject(ToastService).current()?.text).toBe(MSG.saved);
      await settle(() => expect(hour('11:00').classList.contains('registered')).toBe(true));
    });

    it('con obligatorias vacías señala los campos y lleva el foco al primero (MSG-023)', async () => {
      hour('11:00').click();
      await settle(() => expect(all('app-answer-field')).toHaveLength(4));
      button('Guardar').click();
      await settle(() => expect(all('app-answer-field .error-text').length).toBe(2));
      expect(all('app-answer-field .error-text')[0]?.textContent).toBe(MSG.required);
      await vi.waitFor(() => expect(document.activeElement?.id).toBe('answer-a'));
    });

    it('con cambios sin guardar pide confirmar el descarte al cambiar de Hora (MSG-002)', async () => {
      hour('09:00').click();
      await settle(() => expect(one<HTMLInputElement>('#answer-a').value).toBe('91.5'));
      type('a', '92');
      hour('10:00').click();
      const confirm = TestBed.inject(ConfirmService);
      await vi.waitFor(() => expect(confirm.request()?.message).toBe(MSG.discardChanges));
      confirm.resolve(false);
      await settle(() => expect(one<HTMLInputElement>('#answer-a').value).toBe('92'));
    });

    it('mantiene a la vista el aviso de guardado no confirmado y conserva lo escrito (MSG-029)', async () => {
      repo.failSave = true;
      hour('11:00').click();
      await settle(() => expect(all('app-answer-field')).toHaveLength(4));
      type('a', '92');
      choose(one<HTMLSelectElement>('#answer-c'), 'ok');
      button('Guardar').click();
      await settle(() => expect(el().textContent).toContain(MSG.saveNotConfirmed));
      expect(one<HTMLInputElement>('#answer-a').value).toBe('92');
    });
  });

  describe('Nueva Inspección', () => {
    beforeEach(async () => {
      await create();
      await openProcess();
    });

    it('abre el diálogo con la fecha operativa y crea una Hora intermedia sin registrar nada (CA-CD-03-004)', async () => {
      button('Nueva Inspección').click();
      await settle(() => expect(all('app-new-inspection-dialog dialog[open]')).toHaveLength(1));
      expect(one('app-new-inspection-dialog .readonly').textContent).toContain('08/09/2026');
      const time = one<HTMLInputElement>('#ni-time');
      time.value = '10:30';
      time.dispatchEvent(new Event('input'));
      button('Crear Inspección').click();
      await settle(() => expect(all('app-new-inspection-dialog dialog[open]')).toHaveLength(0));
      expect(hour('10:30').classList.contains('intermediate')).toBe(true);
      expect(hour('10:30').classList.contains('active')).toBe(true);
      expect(repo.saved).toHaveLength(0);
    });

    it('una hora vacía se rechaza dentro del diálogo', async () => {
      button('Nueva Inspección').click();
      await settle(() => expect(all('app-new-inspection-dialog dialog[open]')).toHaveLength(1));
      const time = one<HTMLInputElement>('#ni-time');
      time.value = '';
      time.dispatchEvent(new Event('input'));
      button('Crear Inspección').click();
      await settle(() =>
        expect(one('app-new-inspection-dialog .error').getAttribute('role')).toBe('alert'),
      );
    });
  });

  describe('Resumen de Datos del Día', () => {
    beforeEach(async () => {
      await create();
      await openProcess();
    });

    it('presenta la matriz Pregunta × Hora real y permite editar una Hora (CA-CD-03-008)', async () => {
      button('Resumen de Datos del Día').click();
      await settle(() => expect(all('app-day-summary-dialog table')).toHaveLength(1));
      expect(all('app-day-summary-dialog thead .time').map((c) => c.textContent?.trim())).toEqual([
        '09:00',
        '10:00',
      ]);
      expect(el().textContent).toContain('Mantenimiento'.replace('M', 'En m'));
      const edit = all('app-day-summary-dialog .edit-btn')[1];
      edit?.click();
      await settle(() => expect(one<HTMLInputElement>('#answer-a').value).toBe('93.0'));
      expect(hour('10:00').classList.contains('active')).toBe(true);
    });

    it('no ofrece "Editar" a un Visualizador: solo consulta (CA-CD-03-028)', async () => {
      TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR');
      button('Resumen de Datos del Día').click();
      await settle(() => expect(all('app-day-summary-dialog table')).toHaveLength(1));
      expect(all('app-day-summary-dialog .edit-btn')).toHaveLength(0);
      expect(all('app-day-summary-dialog .readonly')).toHaveLength(2);
    });

    it('un día sin registros muestra estado vacío sin columnas inventadas (fig. 9.7)', async () => {
      repo.inspections = [];
      button('Resumen de Datos del Día').click();
      await settle(() => expect(el().textContent).toContain(MSG.summaryEmpty));
      expect(all('app-day-summary-dialog table')).toHaveLength(0);
    });
  });

  describe('permisos, día y Formulario', () => {
    it('un Visualizador no ve Guardar ni Nueva Inspección y los campos son de solo lectura (CA-CD-03-028)', async () => {
      await create(() => TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR'));
      await openProcess();
      hour('09:00').click();
      await settle(() => expect(one<HTMLInputElement>('#answer-a').value).toBe('91.5'));
      expect(hasButton('Guardar')).toBe(false);
      expect(hasButton('Nueva Inspección')).toBe(false);
      expect(one<HTMLInputElement>('#answer-a').readOnly).toBe(true);
    });

    it('un día anterior es de consulta: MSG-078 y sin edición (RN-041)', async () => {
      repo.inspections = [
        anInspection({ a: '88', c: 'ok' }, { time: '09:00', date: '2026-09-07' }),
      ];
      await create();
      await openProcess();
      const date = one<HTMLInputElement>('app-date-field input');
      date.value = '2026-09-07';
      date.dispatchEvent(new Event('change'));
      // Un día anterior abre en 00:00 (5.0.2): se recorre hasta la hora guardada.
      await settle(() => expect(all('app-hour-strip .hour')[0]?.textContent?.trim()).toBe('00:00'));
      reveal('09:00');
      expect(hour('09:00').classList.contains('registered')).toBe(true);
      hour('09:00').click();
      await settle(() => expect(one<HTMLInputElement>('#answer-a').value).toBe('88'));
      expect(el().textContent).toContain(MSG.dayClosed);
      expect(one<HTMLInputElement>('#answer-a').readOnly).toBe(true);
      expect(button('Guardar').disabled).toBe(true);
    });

    it('una fecha futura no admite captura: MSG-028', async () => {
      await create();
      await openProcess();
      const date = one<HTMLInputElement>('app-date-field input');
      date.value = '2026-09-09';
      date.dispatchEvent(new Event('change'));
      await settle(() => expect(el().textContent).toContain(MSG.futureDate));
    });

    it('un Formulario inactivo es de solo lectura con MSG-030', async () => {
      repo.resolution = { kind: 'single', form: { ...form, status: 'INACTIVE' } };
      await create();
      await openProcess();
      hour('09:00').click();
      await settle(() => expect(all('#answer-a')).toHaveLength(1));
      expect(el().textContent).toContain(MSG.inactiveForm);
      expect(one<HTMLInputElement>('#answer-a').readOnly).toBe(true);
    });

    it('sin Formulario activo muestra MSG-021 y no hay captura (CA-CD-03-011)', async () => {
      repo.resolution = { kind: 'none' };
      await create();
      await openProcess();
      expect(el().textContent).toContain(MSG.noActiveForm);
      expect(all('app-hour-strip')).toHaveLength(0);
    });

    it('con más de un Formulario activo muestra MSG-022 (CA-CD-03-012)', async () => {
      repo.resolution = { kind: 'ambiguous' };
      await create();
      await openProcess();
      expect(el().textContent).toContain(MSG.ambiguousForm);
      expect(all('app-hour-strip')).toHaveLength(0);
    });
  });

  describe('sin conexión (CU-BC06-02)', () => {
    beforeEach(async () => {
      await create();
      await openProcess();
    });

    it('guarda en el dispositivo con MSG-019 y lista la captura como pendiente', async () => {
      const toggle = one<HTMLInputElement>('app-connection-bar input[type="checkbox"]');
      toggle.checked = true;
      toggle.dispatchEvent(new Event('change'));
      fixture.detectChanges();
      expect(one('app-connection-bar .status').textContent).toContain('Sin conexión');

      hour('11:00').click();
      await settle(() => expect(all('app-answer-field')).toHaveLength(4));
      type('a', '92');
      choose(one<HTMLSelectElement>('#answer-c'), 'ok');
      button('Guardar').click();
      await settle(() => expect(repo.savedLocal).toHaveLength(1));
      expect(TestBed.inject(ToastService).current()?.text).toBe(MSG.savedLocally);
      await settle(() => expect(button('Pendientes').textContent).toContain('1'));

      button('Pendientes').click();
      await settle(() => expect(all('app-pending-captures-dialog li')).toHaveLength(1));
      expect(one('app-pending-captures-dialog li').textContent).toContain('Por sincronizar');
    });
  });
});
