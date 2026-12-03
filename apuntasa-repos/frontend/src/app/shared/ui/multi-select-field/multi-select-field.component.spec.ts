import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MultiSelectFieldComponent } from './multi-select-field.component';

@Component({
  imports: [MultiSelectFieldComponent],
  template: `<app-multi-select-field
      label="Negocio"
      allLabel="Todos"
      [options]="options"
      [(selected)]="selected"
    /><button id="outside" type="button">fuera</button>`,
})
class HostComponent {
  readonly options = [
    { id: 'a', label: 'HyAP' },
    { id: 'b', label: 'Omega' },
    { id: 'c', label: 'Congelado' },
  ];
  readonly selected = signal<readonly string[]>([]);
}

describe('MultiSelectFieldComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const trigger = (): HTMLButtonElement =>
    el().querySelector('button.trigger') as HTMLButtonElement;
  const boxes = (): HTMLInputElement[] =>
    Array.from(el().querySelectorAll('input[type="checkbox"]'));
  const click = (node: HTMLElement): void => {
    node.click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('sin selección muestra «todos» y no restringe', () => {
    expect(trigger().textContent).toContain('Todos');
    expect(fixture.componentInstance.selected()).toEqual([]);
  });

  it('abre y cierra el panel, con el estado expuesto a lectores de pantalla', () => {
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
    click(trigger());
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect(boxes()).toHaveLength(3);
    click(trigger());
    expect(boxes()).toHaveLength(0);
  });

  it('permite elegir varios valores y resume la selección', () => {
    click(trigger());
    click(boxes()[0]!);
    expect(trigger().textContent).toContain('HyAP');
    click(boxes()[2]!);
    expect(fixture.componentInstance.selected()).toEqual(['a', 'c']);
    expect(trigger().textContent).toContain('2 seleccionados');
  });

  it('desmarcar retira el valor; sin valores vuelve a «todos»', () => {
    click(trigger());
    click(boxes()[1]!);
    click(boxes()[1]!);
    expect(fixture.componentInstance.selected()).toEqual([]);
    expect(trigger().textContent).toContain('Todos');
  });

  it('se cierra con Escape y al pulsar fuera', () => {
    click(trigger());
    el()
      .querySelector('app-multi-select-field')
      ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(boxes()).toHaveLength(0);
    click(trigger());
    document.body.click();
    fixture.detectChanges();
    expect(boxes()).toHaveLength(0);
  });
});
