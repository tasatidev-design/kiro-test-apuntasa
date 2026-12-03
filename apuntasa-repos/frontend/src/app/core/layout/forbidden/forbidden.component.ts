import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEFAULT_ROUTE } from '../navigation';

/** MSG-003: sin permiso para la vista solicitada. */
@Component({
  selector: 'app-forbidden',
  imports: [RouterLink],
  template: `
    <section class="forbidden">
      <h1>Sin acceso</h1>
      <p role="alert">No tienes permiso para realizar esta acción.</p>
      <a [routerLink]="['/', defaultRoute]">Ir a Gráficos de Control</a>
    </section>
  `,
  styles: `
    .forbidden {
      padding: 48px 24px;
      color: var(--nova-text);
    }
    h1 {
      margin: 0 0 8px;
      font-size: 20px;
      color: var(--primary-container);
    }
    p {
      margin: 0 0 16px;
      color: var(--muted);
      font-size: 13px;
    }
    a {
      color: var(--primary-container);
      font-weight: 700;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForbiddenComponent {
  protected readonly defaultRoute = DEFAULT_ROUTE;
}
