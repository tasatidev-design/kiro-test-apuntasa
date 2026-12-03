import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { blockOffset, clampOffset, type HourSlot } from '../../../domain/rules/hours.rules';

/** Ancho aproximado de cada botón de hora + separación, para calcular cuántas caben. */
const SLOT_WIDTH = 100;

/**
 * Grilla de Horas reales en orden cronológico. Muestra `count` horas (limitado por el ancho
 * disponible) y se recorre con flechas, deshabilitadas en los extremos. Seleccionar una Hora no
 * crea ninguna Inspección (RN-011).
 */
@Component({
  selector: 'app-hour-strip',
  templateUrl: './hour-strip.component.html',
  styleUrl: './hour-strip.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HourStripComponent {
  readonly slots = input.required<readonly HourSlot[]>();
  readonly selected = input<string | null>(null);
  readonly registered = input<ReadonlySet<string>>(new Set());
  /** Hora que debe quedar visible al abrir o cambiar de día. */
  readonly anchor = input.required<string>();
  readonly count = input(12);

  readonly select = output<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly capacity = signal(8);

  protected readonly size = computed(() =>
    Math.max(1, Math.min(this.count(), this.capacity(), this.slots().length)),
  );

  /** Se reposiciona solo si la hora ancla deja de estar visible; las flechas lo mueven a mano. */
  protected readonly offset = linkedSignal<
    { anchor: string; size: number; slots: readonly HourSlot[] },
    number
  >({
    source: () => ({ anchor: this.anchor(), size: this.size(), slots: this.slots() }),
    computation: (src, previous) => {
      const index = src.slots.findIndex((s) => s.time === src.anchor);
      const visible =
        previous &&
        index >= previous.value &&
        index < previous.value + src.size &&
        previous.source.size === src.size;
      return visible
        ? clampOffset(src.slots, previous.value, src.size)
        : blockOffset(src.slots, src.anchor, src.size);
    },
  });

  protected readonly visible = computed(() =>
    this.slots().slice(this.offset(), this.offset() + this.size()),
  );
  protected readonly atStart = computed(() => this.offset() <= 0);
  protected readonly atEnd = computed(() => this.offset() + this.size() >= this.slots().length);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const measure = (): void => {
        const width = this.host.nativeElement.getBoundingClientRect().width;
        // Se descuentan las dos flechas de 40 px y sus separaciones.
        if (width > 0) this.capacity.set(Math.max(1, Math.floor((width - 104) / SLOT_WIDTH)));
      };
      measure();
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(measure);
      observer.observe(this.host.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected move(step: number): void {
    this.offset.update((o) => clampOffset(this.slots(), o + step, this.size()));
  }

  protected label(slot: HourSlot): string {
    const saved = this.registered().has(slot.time) ? 'con datos guardados' : 'sin datos guardados';
    return `Hora ${slot.time}${slot.intermediate ? ' (intermedia)' : ''}, ${saved}`;
  }
}
