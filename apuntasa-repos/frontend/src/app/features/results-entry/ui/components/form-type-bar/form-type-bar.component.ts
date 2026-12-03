import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { Option } from '../../../domain/models/results-entry.model';

/** Selector de Tipo de Formulario (no de Nombre de Formulario, RN-017) con acciones a la derecha. */
@Component({
  selector: 'app-form-type-bar',
  template: `
    <section class="card bar" aria-label="Tipo de Formulario">
      <div class="top">
        <div>
          <h2 class="section-title title">TIPO DE FORMULARIO</h2>
          @if (types().length) {
            <div class="tabs" role="group" aria-label="Tipo de Formulario">
              @for (type of types(); track type.id) {
                <button
                  type="button"
                  class="tab"
                  [class.active]="type.id === selected()"
                  [attr.aria-pressed]="type.id === selected()"
                  (click)="select.emit(type.id)"
                >
                  {{ type.label }}
                </button>
              }
            </div>
          } @else {
            <p class="none">
              No existen Tipos de Formulario configurados y autorizados para este contexto.
            </p>
          }
        </div>
        <div class="actions"><ng-content /></div>
      </div>
      <ng-content select="[below]" />
    </section>
  `,
  styles: `
    .bar {
      padding: 14px 16px;
    }
    .top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 18px;
    }
    .title {
      margin: 0 0 8px;
    }
    .tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .tab {
      min-width: 105px;
      height: 42px;
      padding: 0 14px;
      border: 1px solid var(--nova-border);
      border-radius: 4px;
      background: #fff;
      color: var(--nova-muted);
      font-weight: 700;
    }
    .tab.active {
      background: var(--cyan);
      border-color: var(--cyan);
      color: #063451;
    }
    .none {
      margin: 0;
      font-size: 13px;
      color: var(--nova-muted);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    @media (max-width: 599px) {
      .actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        width: 100%;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormTypeBarComponent {
  readonly types = input.required<readonly Option[]>();
  readonly selected = input('');
  readonly select = output<string>();
}
