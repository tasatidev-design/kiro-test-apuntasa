import { TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { FormError } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { overrideOf } from '../../domain/rules/form-draft.rules';
import { errorKeys } from '../../domain/rules/form-draft.validation';
import { aDetail, aQuestion, FakeFormRepository } from '../../testing/fixtures';
import { LoadFormEditorUseCase } from '../use-cases/load-form-editor.use-case';
import { SaveFormUseCase } from '../use-cases/save-form.use-case';
import { FormEditorFacade } from './form-editor.facade';

describe('FormEditorFacade', () => {
  let repo: FakeFormRepository;
  let facade: FormEditorFacade;
  let answer = true;
  const asked: { title: string; message: string }[] = [];
  const toasts: string[] = [];

  beforeEach(() => {
    answer = true;
    asked.length = 0;
    toasts.length = 0;
    repo = new FakeFormRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: FormRepositoryPort, useValue: repo },
        {
          provide: ConfirmService,
          useValue: {
            ask: (request: { title: string; message: string }) => {
              asked.push(request);
              return Promise.resolve(answer);
            },
          },
        },
        { provide: ToastService, useValue: { show: (text: string) => toasts.push(text) } },
        LoadFormEditorUseCase,
        SaveFormUseCase,
        FormEditorFacade,
      ],
    });
    facade = TestBed.inject(FormEditorFacade);
  });

  const qkey = (i = 0) => facade.draft().questions[i]!.key;

  /** Rellena un Formulario nuevo con datos válidos. */
  async function fillNew(): Promise<void> {
    await facade.load(null);
    facade.setName('Control nuevo');
    facade.selectContext('businessId', 'b1');
    facade.selectContext('equipmentId', 'e1');
    facade.setFormType('CTP');
    facade.toggleSite('s1');
    facade.patchQuestion(qkey(), {
      text: 'Temperatura',
      unit: '°C',
      value: { min: 0, max: 100 },
    });
  }

  describe('carga', () => {
    it('un Formulario nuevo parte vacío, sin cambios y con una Pregunta', async () => {
      await facade.load(null);
      expect(facade.state()).toBe('ready');
      expect(facade.isNew()).toBe(true);
      expect(facade.dirty()).toBe(false);
      expect(facade.draft().questions).toHaveLength(1);
    });

    it('editar carga la definición con sus Sedes disponibles', async () => {
      repo.details.set('f1', aDetail({ id: 'f1', name: 'Existente' }));
      await facade.load('f1');
      expect(facade.isNew()).toBe(false);
      expect(facade.draft().name).toBe('Existente');
      expect(facade.appliedSites().map((s) => s.label)).toEqual(['Callao']);
      expect(facade.availableSites().map((s) => s.label)).toEqual(['Callao', 'Chimbote']);
    });

    it('un id inexistente queda como no encontrado', async () => {
      await facade.load('zzz');
      expect(facade.state()).toBe('not-found');
    });

    it('si falla el catálogo queda en error', async () => {
      repo.failCatalog = true;
      await facade.load(null);
      expect(facade.state()).toBe('error');
    });

    it('cargar otro Formulario descarta la edición anterior', async () => {
      await facade.load(null);
      facade.setName('Algo');
      await facade.load(null);
      expect(facade.draft().name).toBe('');
      expect(facade.dirty()).toBe(false);
    });
  });

  describe('datos del Formulario', () => {
    beforeEach(() => facade.load(null));

    it('editar marca la edición como modificada', () => {
      facade.setName('Algo');
      expect(facade.dirty()).toBe(true);
    });

    it('la cadena de Equipo ofrece solo relaciones existentes', () => {
      facade.selectContext('businessId', 'b2');
      expect(facade.cascade().equipment.map((o) => o.label)).toEqual(['Equipo Omega 01']);
      expect(facade.availableSites().map((s) => s.label)).toEqual(['Pucusana']);
    });

    it('cambiar de Negocio retira las Sedes elegidas', () => {
      facade.selectContext('businessId', 'b1');
      facade.toggleSite('s1');
      facade.selectContext('businessId', 'b2');
      expect(facade.draft().siteIds).toEqual([]);
    });

    it('un Formulario guardado no cambia de Equipo ni de Tipo con Resultados', async () => {
      repo.details.set('f1', aDetail({ id: 'f1', hasResults: true }));
      await facade.load('f1');
      facade.selectContext('equipmentId', 'e2');
      facade.setFormType('CTQ');
      expect(facade.draft()).toMatchObject({ equipmentId: 'e1', formTypeId: 'CTP' });
      expect(facade.equipmentLocked()).toBe(true);
      expect(facade.formTypeLocked()).toBe(true);
    });
  });

  describe('Preguntas', () => {
    beforeEach(() => facade.load(null));

    it('agrega, duplica, mueve y elimina', () => {
      facade.addQuestion();
      facade.duplicateQuestion(qkey(0));
      expect(facade.draft().questions).toHaveLength(3);
      const last = qkey(2);
      facade.moveQuestion(last, -1);
      expect(qkey(1)).toBe(last);
      facade.removeQuestion(last);
      expect(facade.draft().questions).toHaveLength(2);
    });

    it('editar un campo retira solo los errores de esa Pregunta', async () => {
      await facade.save();
      expect(facade.errors()[errorKeys.questionText(qkey())]).toBe(MSG.required);
      expect(facade.errors()[errorKeys.name]).toBe(MSG.required);
      facade.patchQuestion(qkey(), { text: 'Ya tiene texto' });
      expect(facade.errors()[errorKeys.questionText(qkey())]).toBeUndefined();
      expect(facade.errors()[errorKeys.name]).toBe(MSG.required);
    });

    it('eliminar una Pregunta con Respuestas se impide y la conserva (MSG-064)', async () => {
      repo.details.set(
        'f1',
        aDetail({
          id: 'f1',
          hasResults: true,
          questions: [aQuestion({ hasResponses: true })],
        }),
      );
      await facade.load('f1');
      facade.removeQuestion(qkey());
      expect(facade.draft().questions).toHaveLength(1);
      expect(facade.errors()[errorKeys.remove(qkey())]).toBe(MSG.questionHasResponses);
    });

    it('con Resultados no se agregan Preguntas ni se cambian tipo u obligatoriedad (MSG-010)', async () => {
      repo.details.set('f1', aDetail({ id: 'f1', hasResults: true }));
      await facade.load('f1');
      facade.addQuestion();
      expect(facade.draft().questions).toHaveLength(1);
      expect(facade.notice()).toBe(MSG.lockedDefinition);
      facade.changeKind(qkey(), 'TEXT');
      facade.patchQuestion(qkey(), { required: false });
      expect(facade.draft().questions[0]).toMatchObject({ kind: 'NUMERIC', required: true });
    });

    it('con Resultados sí se corrige el enunciado y los rangos (CA-045)', async () => {
      repo.details.set('f1', aDetail({ id: 'f1', hasResults: true }));
      await facade.load('f1');
      facade.patchQuestion(qkey(), { text: 'Corregido', value: { min: 0, max: 200 } });
      expect(facade.draft().questions[0]).toMatchObject({
        text: 'Corregido',
        value: { min: 0, max: 200 },
      });
    });

    it('la Unidad de una Pregunta con Respuestas no cambia (CA-020)', async () => {
      repo.details.set(
        'f1',
        aDetail({ id: 'f1', hasResults: true, questions: [aQuestion({ hasResponses: true })] }),
      );
      await facade.load('f1');
      facade.patchQuestion(qkey(), { unit: 'kPa' });
      expect(facade.draft().questions[0]?.unit).toBe('°C');
    });

    it('eliminar una opción con Respuestas se impide (MSG-065)', async () => {
      repo.details.set(
        'f1',
        aDetail({
          id: 'f1',
          questions: [
            aQuestion({
              kind: 'CHOICE',
              options: [{ id: 'o1', label: 'Sí', order: 1, hasResponses: true }],
            }),
          ],
        }),
      );
      await facade.load('f1');
      const option = facade.draft().questions[0]!.options[0]!;
      facade.removeOption(qkey(), option.key);
      expect(facade.draft().questions[0]?.options).toHaveLength(1);
      expect(facade.errors()[errorKeys.removeOption(qkey(), option.key)]).toBe(
        MSG.optionHasResponses,
      );
    });

    it('agrega y elimina opciones nuevas libremente', async () => {
      await facade.load(null);
      facade.changeKind(qkey(), 'CHOICE');
      facade.addOption(qkey());
      const option = facade.draft().questions[0]!.options[0]!;
      facade.setOptionLabel(qkey(), option.key, 'Sí');
      expect(facade.draft().questions[0]?.options[0]?.label).toBe('Sí');
      facade.removeOption(qkey(), option.key);
      expect(facade.draft().questions[0]?.options).toHaveLength(0);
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
        }),
      );
      await facade.load('f1');
    });

    it('la primera Sede aplicada es la activa y se puede cambiar', () => {
      expect(facade.activeSite()?.label).toBe('Callao');
      facade.selectSiteTab('s2');
      expect(facade.activeSite()?.label).toBe('Chimbote');
    });

    it('oculta una Pregunta en una Sede sin alterar las demás', () => {
      facade.setHidden(qkey(), 's2', true);
      expect(overrideOf(facade.draft().questions[0]!, 's2')?.hidden).toBe(true);
      expect(overrideOf(facade.draft().questions[0]!, 's1')).toBeNull();
    });

    it('define y ajusta una Especificación particular', () => {
      facade.enableSiteSpec(qkey(), 's1');
      facade.setSiteSpec(qkey(), 's1', { min: 91, max: 94 });
      expect(overrideOf(facade.draft().questions[0]!, 's1')?.spec).toEqual({ min: 91, max: 94 });
    });

    it('quitar la particularidad pide confirmar con MSG-077 y la Sede nombrada (FA-03)', async () => {
      facade.enableSiteSpec(qkey(), 's2');
      await facade.removeSiteSpec(qkey(), 's2');
      expect(asked[0]?.message).toBe(
        '¿Confirmas quitar esta configuración particular de la Sede Chimbote? Al guardar el Formulario se utilizará la configuración general.',
      );
      expect(overrideOf(facade.draft().questions[0]!, 's2')).toBeNull();
    });

    it('cancelar conserva la configuración particular (CA-041)', async () => {
      answer = false;
      facade.enableSiteSpec(qkey(), 's2');
      await facade.removeSiteSpec(qkey(), 's2');
      expect(overrideOf(facade.draft().questions[0]!, 's2')?.spec).not.toBeNull();
    });

    it('el retiro no toca los datos guardados hasta guardar, y descartar los conserva (CA-040/042)', async () => {
      repo.details.set(
        'f2',
        aDetail({
          id: 'f2',
          questions: [
            aQuestion({ overrides: [{ siteId: 's1', hidden: false, spec: { min: 91, max: 94 } }] }),
          ],
        }),
      );
      await facade.load('f2');
      await facade.removeSiteSpec(qkey(), 's1');
      expect(repo.saves).toHaveLength(0);
      expect(facade.dirty()).toBe(true);
      expect(repo.details.get('f2')?.questions[0]?.overrides[0]?.spec).toEqual({
        min: 91,
        max: 94,
      });
      await facade.load('f2');
      expect(overrideOf(facade.draft().questions[0]!, 's1')?.spec).toEqual({ min: 91, max: 94 });
    });
  });

  describe('guardar', () => {
    it('con datos faltantes señala los campos y no llama al servidor', async () => {
      await facade.load(null);
      expect(await facade.save()).toBe(false);
      expect(facade.errors()[errorKeys.name]).toBe(MSG.required);
      expect(repo.saves).toHaveLength(0);
    });

    it('guarda, avisa MSG-009 y deja la edición sin cambios pendientes', async () => {
      await fillNew();
      expect(facade.dirty()).toBe(true);
      expect(await facade.save()).toBe(true);
      expect(toasts).toEqual([MSG.saved]);
      expect(facade.dirty()).toBe(false);
      expect(repo.saves[0]).toMatchObject({ id: null, name: 'Control nuevo', siteIds: ['s1'] });
    });

    it('un conflicto de superposición conserva la edición y señala Sedes', async () => {
      await fillNew();
      repo.saveResult = {
        status: 'OVERLAP',
        other: { ...aDetail(), name: 'Vigente' },
        sites: [{ id: 's1', label: 'Callao' }],
      };
      expect(await facade.save()).toBe(false);
      expect(facade.errors()[errorKeys.sites]).toBe(MSG.overlap);
      expect(facade.detail()).toBe('«Vigente» ya está activo en Callao.');
      expect(facade.draft().name).toBe('Control nuevo');
      expect(facade.dirty()).toBe(true);
    });

    it('sin permiso muestra MSG-003 y no guarda', async () => {
      await fillNew();
      TestBed.inject(CurrentUserStore).setRole('VISUALIZADOR');
      expect(await facade.save()).toBe(false);
      expect(facade.notice()).toBe(MSG.noPermission);
      expect(repo.saves).toHaveLength(0);
    });

    it('un guardado incierto avisa MSG-066 y al reintentar verifica antes de repetir', async () => {
      await fillNew();
      repo.saveError = new FormError('FAILED');
      expect(await facade.save()).toBe(false);
      expect(facade.notice()).toBe(MSG.saveUncertain);
      expect(facade.uncertain()).toBe(true);
      expect(facade.draft().name).toBe('Control nuevo');

      // El servidor sí lo aplicó antes de fallar la respuesta.
      repo.applied.set(facade.draft().operationId, aDetail({ id: 'nuevo' }));
      repo.saveError = null;
      expect(await facade.save()).toBe(true);
      expect(repo.lookups).toHaveLength(1);
      expect(repo.saves).toHaveLength(1);
      expect(facade.uncertain()).toBe(false);
    });

    it('no admite dos guardados a la vez', async () => {
      await fillNew();
      let release: () => void = () => undefined;
      const gate = new Promise<void>((resolve) => (release = resolve));
      const original = repo.saveForm.bind(repo);
      repo.saveForm = async (input) => {
        await gate;
        return original(input);
      };
      const first = facade.save();
      await vi.waitFor(() => expect(facade.saving()).toBe(true));
      expect(await facade.save()).toBe(false);
      release();
      await first;
      expect(repo.saves).toHaveLength(1);
    });
  });

  describe('salir', () => {
    it('sin cambios sale sin preguntar', async () => {
      await facade.load(null);
      expect(await facade.confirmDiscard()).toBe(true);
      expect(asked).toHaveLength(0);
    });

    it('con cambios pide confirmar el descarte (MSG-002)', async () => {
      await facade.load(null);
      facade.setName('x');
      answer = false;
      expect(await facade.confirmDiscard()).toBe(false);
      expect(asked[0]?.message).toBe(MSG.discardChanges);
      answer = true;
      expect(await facade.confirmDiscard()).toBe(true);
    });
  });
});
