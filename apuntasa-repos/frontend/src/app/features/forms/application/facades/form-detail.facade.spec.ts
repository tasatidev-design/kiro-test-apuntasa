import { TestBed } from '@angular/core/testing';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { FormError } from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { aDetail, FakeFormRepository } from '../../testing/fixtures';
import { GetFormDetailUseCase } from '../use-cases/get-form-detail.use-case';
import { FormDetailFacade } from './form-detail.facade';

describe('FormDetailFacade', () => {
  let repo: FakeFormRepository;
  let facade: FormDetailFacade;

  beforeEach(() => {
    repo = new FakeFormRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: FormRepositoryPort, useValue: repo },
        GetFormDetailUseCase,
        FormDetailFacade,
      ],
    });
    facade = TestBed.inject(FormDetailFacade);
  });

  it('carga la definición', async () => {
    repo.details.set('f1', aDetail({ id: 'f1', name: 'Mi Formulario' }));
    await facade.load('f1');
    expect(facade.state()).toBe('ready');
    expect(facade.form()?.name).toBe('Mi Formulario');
  });

  it('un Formulario inexistente queda como no encontrado', async () => {
    await facade.load('xx');
    expect(facade.state()).toBe('not-found');
    expect(facade.message()).toBe(MSG.notFound);
    expect(facade.form()).toBeNull();
  });

  it('una falla de carga es error, con opción de reintentar', async () => {
    repo.getDetail = () => Promise.reject(new FormError('FAILED'));
    await facade.load('f1');
    expect(facade.state()).toBe('error');
    expect(facade.message()).toBe(MSG.detailFailed);
  });

  it('al cambiar de Formulario descarta la respuesta de la carga anterior', async () => {
    repo.details.set('f1', aDetail({ id: 'f1', name: 'Uno' }));
    repo.details.set('f2', aDetail({ id: 'f2', name: 'Dos' }));
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => (release = resolve));
    const original = repo.getDetail.bind(repo);
    repo.getDetail = async (id) => {
      if (id === 'f1') await gate;
      return original(id);
    };
    const slow = facade.load('f1');
    await facade.load('f2');
    release();
    await slow;
    expect(facade.form()?.name).toBe('Dos');
  });
});
