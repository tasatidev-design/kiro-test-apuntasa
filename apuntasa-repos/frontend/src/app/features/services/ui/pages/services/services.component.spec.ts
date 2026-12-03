import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CurrentUserStore } from '../../../../../core/auth/current-user.store';
import { ServicesComponent } from './services.component';

describe('ServicesComponent', () => {
  const render = async (role?: 'EDITOR'): Promise<HTMLElement> => {
    await TestBed.configureTestingModule({
      imports: [ServicesComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    if (role) TestBed.inject(CurrentUserStore).setRole(role);
    const fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('presenta el título y las tres pestañas del Administrador, con enlaces a cada una', async () => {
    const el = await render();
    expect(el.querySelector('h1')?.textContent).toBe('Gestión de Servicios');
    const tabs = Array.from(el.querySelectorAll('nav a'));
    expect(tabs.map((t) => t.textContent?.trim())).toEqual([
      'Estructura Maestra',
      'Catálogo Consolidado',
      'Auditoría de Cambios',
    ]);
    expect(tabs.map((t) => t.getAttribute('href'))).toEqual([
      '/estructura',
      '/catalogo',
      '/auditoria',
    ]);
  });

  it('sin AUDITORIA_CONSULTAR no ofrece la pestaña de Auditoría', async () => {
    const el = await render('EDITOR');
    expect(Array.from(el.querySelectorAll('nav a')).map((t) => t.textContent?.trim())).toEqual([
      'Estructura Maestra',
      'Catálogo Consolidado',
    ]);
  });
});
