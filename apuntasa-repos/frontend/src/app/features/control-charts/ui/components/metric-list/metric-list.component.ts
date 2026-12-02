import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface MetricItem {
  readonly label: string;
  readonly value: string;
}

/** Fila de indicadores (Promedio, Desv. Estándar, CV, segmentos…). Presentacional. */
@Component({
  selector: 'app-metric-list',
  template: `
    <dl class="metric-row" [style.--cols]="columns()">
      @for (item of items(); track item.label) {
        <div class="metric">
          <dt class="metric-label">{{ item.label }}</dt>
          <dd class="metric-value">{{ item.value }}</dd>
        </div>
      }
    </dl>
  `,
  styles: `
    .metric-row {
      display: grid;
      grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
      gap: 7px;
      margin: 10px 0 8px;
    }
    .metric {
      padding: 8px 9px;
      background: #fafbfd;
      border: 1px solid #e5e8eb;
      border-radius: 5px;
      min-width: 0;
    }
    .metric-label {
      font-size: 8px;
      color: var(--muted);
    }
    .metric-value {
      margin: 2px 0 0;
      font-size: 14px;
      font-weight: 700;
      color: var(--primary-container);
      overflow-wrap: anywhere;
    }
    @media (max-width: 620px) {
      .metric-row {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetricListComponent {
  readonly items = input.required<readonly MetricItem[]>();
  readonly columns = input(4);
}
