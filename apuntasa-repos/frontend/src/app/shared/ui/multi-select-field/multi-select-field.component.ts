import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
  signal,
} from '@angular/core';

export interface MultiSelectOption {
  readonly id: string;
  readonly label: string;
}

let nextId = 0;

/**
 * Selección de uno o varios valores con casillas. Sin selección significa «todos» (no restringe).
 * Uso: `[(selected)]="ids"`. Se cierra con Escape, al salir del control o al pulsar fuera.
 */
@Component({
  selector: 'app-multi-select-field',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(focusout)': 'onFocusOut($event)',
    '(keydown.escape)': 'close()',
  },
  template: `
    <div class="field">
      <label [for]="id">{{ label() }}</label>
      <button
        class="trigger"
        type="button"
        [id]="id"
        aria-haspopup="true"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="id + '-panel'"
        [disabled]="disabled()"
        (click)="toggle()"
      >
        <span class="summary">{{ summary() }}</span>
        <span class="caret" aria-hidden="true">▾</span>
      </button>
      @if (open()) {
        <div class="panel" [id]="id + '-panel'" role="group" [attr.aria-label]="label()">
          @for (option of options(); track option.id) {
            <label class="option">
              <input
                type="checkbox"
                [checked]="isSelected(option.id)"
                (change)="toggleOption(option.id)"
              />
              <span>{{ option.label }}</span>
            </label>
          } @empty {
            <p class="empty">Sin opciones.</p>
          }
        </div>
      }
    </div>
  `,
  styleUrls: ['../field.css', './multi-select-field.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MultiSelectFieldComponent {
  readonly label = input.required<string>();
  readonly options = input.required<readonly MultiSelectOption[]>();
  readonly selected = model<readonly string[]>([]);
  /** Texto cuando no hay selección. */
  readonly allLabel = input('Todos');
  readonly disabled = input(false);

  protected readonly id = `multi-select-${nextId++}`;
  protected readonly open = signal(false);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly summary = computed(() => {
    const chosen = this.options().filter((o) => this.selected().includes(o.id));
    if (chosen.length === 0) return this.allLabel();
    if (chosen.length === 1) return chosen[0]?.label ?? '';
    return `${chosen.length} seleccionados`;
  });

  protected isSelected(id: string): boolean {
    return this.selected().includes(id);
  }

  protected toggle(): void {
    this.open.update((o) => !o);
  }

  protected close(): void {
    this.open.set(false);
  }

  protected toggleOption(id: string): void {
    const current = this.selected();
    this.selected.set(current.includes(id) ? current.filter((s) => s !== id) : [...current, id]);
  }

  protected onDocumentClick(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.close();
  }

  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !this.host.nativeElement.contains(next)) this.close();
  }
}
