import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';

/** Página provisional. Casos de uso: CU-BC02-01. */
@Component({
  selector: 'app-forms',
  imports: [PageHeaderComponent],
  template: `
    <app-page-header
      title="Gestión de Formularios"
      subtitle="Administración del inventario de formularios, estados y configuración."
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
export class FormsPageComponent {}
