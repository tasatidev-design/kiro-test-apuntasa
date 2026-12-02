import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';

/** Página provisional. Casos de uso: CU-BC01-01..08, CU-BC05-02. */
@Component({
  selector: 'app-services',
  imports: [PageHeaderComponent],
  template: `
    <app-page-header
      title="Gestión de Servicios"
      subtitle="Administración controlada de Unidad de Negocio, Categorías, Procesos, Equipos y Tipos de Formulario."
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
export class ServicesPageComponent {}
