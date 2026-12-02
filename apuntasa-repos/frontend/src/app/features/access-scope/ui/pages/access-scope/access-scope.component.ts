import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';

/** Página provisional. Casos de uso: CU-BC04-01. */
@Component({
  selector: 'app-access-scope',
  imports: [PageHeaderComponent],
  template: `
    <app-page-header
      title="Configurar Accesos"
      subtitle="Configura únicamente el alcance de datos de un usuario existente en Seguridad NOVA."
    />
    <p class="pending">Vista pendiente de construcción.</p>
  `,
  styles: `
    .pending {
      margin: 0;
      padding: 18px 24px;
      color: var(--muted);
      font-size: 12px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessScopePageComponent {}
