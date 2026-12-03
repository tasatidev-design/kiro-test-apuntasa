import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginationComponent } from './pagination.component';

describe('PaginationComponent', () => {
  let fixture: ComponentFixture<PaginationComponent>;
  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const button = (label: string): HTMLButtonElement =>
    el().querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`) as HTMLButtonElement;

  function create(
    page: number,
    pageSize: number,
    total: number,
  ): { pages: number[]; sizes: number[] } {
    fixture = TestBed.createComponent(PaginationComponent);
    fixture.componentRef.setInput('page', page);
    fixture.componentRef.setInput('pageSize', pageSize);
    fixture.componentRef.setInput('total', total);
    const emitted = { pages: [] as number[], sizes: [] as number[] };
    fixture.componentInstance.pageChange.subscribe((p) => emitted.pages.push(p));
    fixture.componentInstance.pageSizeChange.subscribe((s) => emitted.sizes.push(s));
    fixture.detectChanges();
    return emitted;
  }

  it('muestra total, rango y página (60 registros, 25 por página, página 2)', () => {
    create(2, 25, 60);
    expect(el().textContent).toContain('60 datos totales');
    expect(el().textContent).toContain('Mostrando 26–50 de 60');
    expect(el().textContent).toContain('Página 2 de 3');
  });

  it('sin resultados deshabilita todo y muestra 0', () => {
    create(1, 25, 0);
    expect(el().textContent).toContain('Mostrando 0–0 de 0');
    expect(el().textContent).toContain('Página 0 de 0');
    for (const label of [
      'Primera página',
      'Página anterior',
      'Página siguiente',
      'Última página',
    ]) {
      expect(button(label).disabled).toBe(true);
    }
  });

  it('en la primera página no retrocede y en la última no avanza', () => {
    create(1, 25, 60);
    expect(button('Primera página').disabled).toBe(true);
    expect(button('Página anterior').disabled).toBe(true);
    expect(button('Página siguiente').disabled).toBe(false);
    create(3, 25, 60);
    expect(button('Última página').disabled).toBe(true);
  });

  it('marca la página actual con aria-current', () => {
    create(2, 25, 100);
    expect(el().querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('2');
  });

  it('navega con los controles y los números', () => {
    const emitted = create(2, 25, 100);
    button('Página siguiente').click();
    button('Página anterior').click();
    button('Primera página').click();
    button('Última página').click();
    button('Página 3').click();
    expect(emitted.pages).toEqual([3, 1, 1, 4, 3]);
  });

  it('no emite al pulsar la página en la que ya está', () => {
    const emitted = create(2, 25, 100);
    button('Página 2').click();
    expect(emitted.pages).toEqual([]);
  });

  it('ofrece 10, 25, 50 y 100 por página y emite el cambio', () => {
    const emitted = create(1, 25, 100);
    const select = el().querySelector('select') as HTMLSelectElement;
    expect(Array.from(select.options).map((o) => o.value)).toEqual(['10', '25', '50', '100']);
    expect(select.value).toBe('25');
    select.value = '50';
    select.dispatchEvent(new Event('change'));
    expect(emitted.sizes).toEqual([50]);
  });
});
