import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import { FormEditorComponent } from './form-editor.component';

describe('FormEditorComponent', () => {
  const render = async (id?: string): Promise<HTMLElement> => {
    await TestBed.configureTestingModule({
      imports: [FormEditorComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(FormEditorComponent);
    if (id) fixture.componentRef.setInput('id', id);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('sin id es «Nuevo Formulario» y avisa que el editor llega en la siguiente etapa', async () => {
    const el = await render();
    expect(el.querySelector('h1')?.textContent).toBe('Nuevo Formulario');
    expect(el.textContent).toContain(MSG.editorPending);
  });

  it('con id es «Editar Formulario»', async () => {
    const el = await render('f1');
    expect(el.querySelector('h1')?.textContent).toBe('Editar Formulario');
  });
});
