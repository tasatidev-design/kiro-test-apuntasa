import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';

/** Página provisional. Casos de uso: CU-CD-03, CU-CD-04, CU-BC03-01, CU-BC03-02. */
@Component({
  selector: 'app-results-entry',
  imports: [PageHeaderComponent],
  template: `
    <app-page-header
      title="Ingreso de Resultados"
      subtitle="Captura de resultados por formulario, sede y hora."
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
export class ResultsEntryPageComponent {}
