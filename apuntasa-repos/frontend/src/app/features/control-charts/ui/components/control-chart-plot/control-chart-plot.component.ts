import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import type { Observation } from '../../../domain/models/control-chart.model';
import type { SeriesSummary } from '../../../domain/rules/control-stats.rules';
import { buildPlotGeometry } from './plot-geometry';

const DEFAULT_WIDTH = 640;

/**
 * Gráfico de control en SVG. Dibuja solo observaciones registradas (sin puntos sintéticos para
 * horas sin registro) y las referencias calculadas; no asigna diagnósticos a los valores (RN-GRF-006).
 */
@Component({
  selector: 'app-control-chart-plot',
  templateUrl: './control-chart-plot.component.html',
  styleUrl: './control-chart-plot.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlChartPlotComponent {
  readonly points = input.required<readonly Observation[]>();
  readonly summary = input.required<SeriesSummary>();
  readonly unit = input('');
  readonly height = input(275);
  readonly label = input('Gráfico de control');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly width = signal(DEFAULT_WIDTH);

  protected readonly geometry = computed(() =>
    buildPlotGeometry(this.points(), this.summary(), this.width(), this.height(), this.unit()),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const measure = (): void => {
        const w = Math.floor(this.host.nativeElement.getBoundingClientRect().width);
        if (w > 0) this.width.set(w);
      };
      measure();
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(measure);
      observer.observe(this.host.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
