import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEFAULT_ROUTE } from '../navigation';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="not-found">
      <h1>Página no encontrada</h1>
      <p>La dirección solicitada no existe en APUNTASA.</p>
      <a [routerLink]="['/', defaultRoute]">Ir a Gráficos de Control</a>
    </section>
  `,
  styles: `
    .not-found {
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
export class NotFoundComponent {
  protected readonly defaultRoute = DEFAULT_ROUTE;
}
