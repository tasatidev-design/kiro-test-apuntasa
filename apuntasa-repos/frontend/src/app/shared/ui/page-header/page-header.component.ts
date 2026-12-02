import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Cabecera de página: título, subtítulo y acciones proyectadas (`<ng-content />`). */
@Component({
  selector: 'app-page-header',
  template: `
    <section class="page-head">
      <div class="page-head-text">
        <h1 class="page-title">{{ title() }}</h1>
        @if (subtitle(); as sub) {
          <p class="page-sub">{{ sub }}</p>
        }
      </div>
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
        flex: 1 1 240px;
      }
      .page-title {
        font-size: 20px;
      }
    }
    @media (max-width: 599px) {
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
}
