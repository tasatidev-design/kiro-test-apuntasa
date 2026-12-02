import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';

/** Página provisional. Casos de uso: CU-CD-06, CU-BC03-03. */
@Component({
  selector: 'app-reports',
  imports: [PageHeaderComponent],
  template: `
    <app-page-header
      title="Descarga de Reportes"
      subtitle="Consulta y exportación de los registros capturados en los formularios."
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
export class ReportsPageComponent {}
