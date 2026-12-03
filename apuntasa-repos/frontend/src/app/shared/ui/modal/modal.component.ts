import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';

let nextId = 0;

/**
 * Diálogo modal sobre `<dialog>` nativo: bloquea el fondo, atrapa el foco, cierra con Escape
 * y devuelve el foco. El contenido se proyecta; las acciones van en `<div actions>`.
 * El estado abierto/cerrado lo decide quien lo usa (`open`) y se informa con `closed`.
 */
@Component({
  selector: 'app-modal',
  template: `
    <dialog
      #dialog
      class="modal-dialog"
      [class.modal-large]="size() === 'large'"
      [attr.aria-labelledby]="titleId"
      (cancel)="onCancel($event)"
      (click)="onBackdropClick($event)"
    >
      @if (open()) {
        <div class="modal-panel">
          <header class="modal-head">
            <h2 class="modal-title" [id]="titleId">{{ title() }}</h2>
            <button class="modal-x" type="button" aria-label="Cerrar" (click)="closed.emit()">
              ×
            </button>
          </header>
          <div class="modal-body"><ng-content /></div>
          <footer class="modal-actions"><ng-content select="[actions]" /></footer>
        </div>
      }
    </dialog>
  `,
  styleUrl: './modal.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  readonly open = input.required<boolean>();
  readonly title = input.required<string>();
  readonly size = input<'normal' | 'large'>('normal');
  readonly closed = output();

  protected readonly titleId = `modal-title-${nextId++}`;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const element = this.dialog().nativeElement;
      if (this.open() && !element.open) {
        // jsdom y navegadores antiguos no implementan showModal(): se degrada a `open`.
        if (typeof element.showModal === 'function') element.showModal();
        else element.setAttribute('open', '');
      } else if (!this.open() && element.open) {
        if (typeof element.close === 'function') element.close();
        else element.removeAttribute('open');
      }
    });
  }

  protected onCancel(event: Event): void {
    event.preventDefault();
    this.closed.emit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.closed.emit();
  }
}
