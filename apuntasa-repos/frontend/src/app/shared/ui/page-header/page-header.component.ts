import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Cabecera de página: título, subtítulo y acciones proyectadas (`<ng-content />`). */
@Component({
  selector: 'app-page-header',
  template: `
    <section class="page-head">
      @if (backLabel(); as label) {
        <button
          class="page-back"
          type="button"
          [attr.aria-label]="label"
          [title]="label"
          (click)="back.emit()"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M19 12H5m6-6-6 6 6 6" />
          </svg>
        </button>
      }
      <div class="page-head-text">
        <h1 class="page-title">{{ title() }}</h1>
        @if (subtitle(); as sub) {
          <p class="page-sub">{{ sub }}</p>
        }
      </div>
      @if (badge(); as text) {
        <div class="page-badge">{{ text }}</div>
      }
      <div class="page-actions"><ng-content /></div>
    </section>
  `,
  styles: `
    .page-head {
      max-width: 1440px;
      margin: 0 auto;
      padding: 22px 24px 14px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
    }
    .page-head-text {
      flex: 1 1 auto;
      min-width: 0;
    }
    .page-back {
      flex: none;
      display: inline-grid;
      place-items: center;
      padding: 0;
      width: 40px;
      height: 40px;
      border: 1px solid var(--nova-border);
      border-radius: 4px;
      background: #fff;
      color: var(--primary-container);
      font-size: 20px;
      line-height: 1;
    }
    .page-back svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .page-badge {
      align-self: center;
      font-size: 16px;
      font-weight: 700;
      color: var(--nova-green);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 48%;
    }
    .page-title {
      margin: 0;
      font-size: 23px;
      font-weight: 700;
      line-height: 1.2;
      color: var(--nova-deep);
    }
    .page-sub {
      margin: 5px 0 0;
      font-size: 13px;
      line-height: 1.45;
      color: var(--nova-muted);
    }
    .page-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .page-actions:empty {
      display: none;
    }
    @media (min-width: 900px) and (max-width: 1199px) {
      .page-head {
        padding-left: 20px;
        padding-right: 20px;
      }
      .page-title {
        font-size: 21px;
      }
    }
    @media (max-width: 899px) {
      .page-head {
        padding: 18px 20px 12px;
        flex-wrap: wrap;
      }
      .page-head-text {
        flex: 1 1 200px;
      }
      .page-title {
        font-size: 20px;
      }
    }
    @media (max-width: 599px) {
      .page-badge {
        display: none;
      }
      .page-head {
        padding: 16px 16px 10px;
      }
      .page-title {
        font-size: 18px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  /** Si se informa, muestra un botón "volver" con ese texto accesible. */
  readonly backLabel = input<string>();
  /** Etiqueta de contexto a la derecha (p. ej. `HyAP · Callao`). */
  readonly badge = input<string>();
  readonly back = output();
}
