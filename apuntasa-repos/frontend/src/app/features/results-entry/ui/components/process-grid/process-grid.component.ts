import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import type { Option, ProcessGroup } from '../../../domain/models/results-entry.model';

/** Tarjetas de Procesos disponibles, agrupadas por Categoría. Elegir uno abre la captura. */
@Component({
  selector: 'app-process-grid',
  imports: [AlertMessageComponent],
  template: `
    <h2 class="section-title">PROCESOS DISPONIBLES</h2>
    @if (!hasSite()) {
      <p class="empty-note">
        Seleccione Unidad de Negocio y Sede para visualizar automáticamente todos los procesos
        disponibles.
      </p>
    } @else {
      @switch (state()) {
        @case ('loading') {
          <p class="status" role="status">Cargando procesos…</p>
        }
        @case ('error') {
          <app-alert-message
            kind="error"
            message="No se pudieron cargar los procesos."
            [retryable]="true"
            (retry)="retry.emit()"
          />
        }
        @default {
          @for (group of groups(); track group.category.id) {
            <section [attr.aria-label]="group.category.label">
              <h3 class="category-title">{{ group.category.label.toUpperCase() }}</h3>
              <div class="grid">
                @for (process of group.processes; track process.id) {
                  <button type="button" class="process-card" (click)="select.emit(process)">
                    {{ process.label }}
                    <small>{{ group.category.label }}</small>
                  </button>
                }
              </div>
            </section>
          } @empty {
            <p class="empty-note">No hay procesos disponibles para la selección.</p>
          }
        }
      }
    }
  `,
  styles: `
    .category-title {
      margin: 4px 0 10px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: var(--primary-container);
    }
    section + section {
      margin-top: 14px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(180px, 1fr));
      gap: 14px;
    }
    .process-card {
      min-height: 84px;
      padding: 18px;
      text-align: left;
      border: 1px solid #d4d9df;
      border-radius: 8px;
      background: #fff;
      color: var(--primary-container);
      font-size: 17px;
      font-weight: 700;
      transition:
        border-color 0.15s ease,
        box-shadow 0.15s ease;
    }
    .process-card:hover {
      border-color: var(--primary-container);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.07);
    }
    .process-card small {
      display: block;
      margin-top: 6px;
      font-size: 11px;
      font-weight: 400;
      color: var(--nova-muted);
    }
    .status {
      margin: 0;
      font-size: 13px;
      color: var(--nova-muted);
    }
    @media (max-width: 1000px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 600px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProcessGridComponent {
  readonly groups = input.required<readonly ProcessGroup[]>();
  readonly state = input<'loading' | 'ready' | 'error'>('ready');
  readonly hasSite = input(false);

  readonly select = output<Option>();
  readonly retry = output();
}
