import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Viewport } from '../../../../../core/layout/viewport';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import { FormError } from '../../../domain/models/form.model';
import { FormRepositoryPort } from '../../../domain/ports/form.repository.port';
import { FORMS_PROVIDERS } from '../../../infrastructure/providers';
import { aDetail, aQuestion, FakeFormRepository } from '../../../testing/fixtures';
import { FormDetailComponent } from './form-detail.component';

describe('FormDetailComponent', () => {
  let repo: FakeFormRepository;
  let fixture: ComponentFixture<FormDetailComponent>;
  const compact = signal(false);
  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const settle = async (check: () => void): Promise<void> => {
    await vi.waitFor(() => {
      fixture.detectChanges();
      check();
    });
  };

  async function create(id: string): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [FormDetailComponent],
      providers: [
        provideRouter([]),
        ...FORMS_PROVIDERS,
        { provide: FormRepositoryPort, useValue: repo },
        { provide: Viewport, useValue: { compact } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(FormDetailComponent);
    fixture.componentRef.setInput('id', id);
    fixture.detectChanges();
  }

  beforeEach(() => {
    repo = new FakeFormRepository();
    compact.set(false);
  });

  it('muestra los datos, las Sedes y las Preguntas en solo lectura', async () => {
    repo.details.set(
      'f1',
      aDetail({
        id: 'f1',
        name: 'Calidad de Queque',
        sites: [
          { id: 's1', label: 'Callao' },
          { id: 's2', label: 'Chimbote' },
        ],
        questions: [
          aQuestion({
            text: 'Humedad',
            unit: '%',
            overrides: [{ siteId: 's2', hidden: true, spec: null }],
          }),
          aQuestion({ id: 'q2', order: 2, kind: 'TITLE', text: 'Observaciones generales' }),
        ],
      }),
    );
    await create('f1');
    await settle(() => expect(el().textContent).toContain('Humedad'));
    expect(el().querySelector('h1')?.textContent).toContain('Calidad de Queque');
    expect(el().textContent).toContain('Solo lectura');
    expect(Array.from(el().querySelectorAll('.chip')).map((c) => c.textContent)).toEqual([
      'Callao',
      'Chimbote',
    ]);
    expect(el().textContent).toContain('Chimbote: oculta');
    expect(el().textContent).toContain('Observaciones generales');
    expect(el().textContent).toContain('0 a 150');
    expect(el().textContent).toContain('90 a 95');
    expect(el().querySelectorAll('input, textarea, select')).toHaveLength(0);
  });

  it('avisa cuando el Formulario tiene Resultados registrados', async () => {
    repo.details.set('f1', aDetail({ id: 'f1', hasResults: true }));
    await create('f1');
    await settle(() => expect(el().textContent).toContain(MSG.hasResultsNote));
  });

  it('un Formulario inexistente muestra el aviso de no encontrado', async () => {
    await create('zzz');
    await settle(() => expect(el().textContent).toContain(MSG.notFound));
  });

  it('una falla ofrece Reintentar', async () => {
    repo.getDetail = () => Promise.reject(new FormError('FAILED'));
    await create('f1');
    await settle(() =>
      expect(el().querySelector('[role="alert"]')?.textContent).toContain(MSG.detailFailed),
    );
    expect(el().textContent).toContain('Reintentar');
  });

  it('el botón volver regresa al inventario', async () => {
    repo.details.set('f1', aDetail({ id: 'f1' }));
    await create('f1');
    await settle(() => expect(el().textContent).toContain('Temperatura de salida'));
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    (el().querySelector('.page-back') as HTMLButtonElement).click();
    expect(navigate).toHaveBeenCalledWith(['/formularios']);
  });

  it('en pantalla compacta muestra las Preguntas como tarjetas', async () => {
    compact.set(true);
    repo.details.set('f1', aDetail({ id: 'f1' }));
    await create('f1');
    await settle(() => expect(el().querySelectorAll('.q-card')).toHaveLength(1));
    expect(el().querySelectorAll('table')).toHaveLength(0);
  });
});
