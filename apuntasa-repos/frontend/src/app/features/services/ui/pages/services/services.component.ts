import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CurrentUserStore } from '../../../../../core/auth/current-user.store';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';

/** Contenedor de Gestión de Servicios: encabezado y pestañas. Cada pestaña es una ruta hija. */
@Component({
  selector: 'app-services',
  imports: [PageHeaderComponent, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <app-page-header
      title="Gestión de Servicios"
      subtitle="Administración de la estructura operativa: Negocios, Categorías de Proceso, Procesos y Equipos."
    />
    <div class="content">
      <nav class="tabs" aria-label="Secciones de Gestión de Servicios">
        @for (tab of tabs(); track tab.path) {
          <a
            class="tab"
            [routerLink]="tab.path"
            routerLinkActive="active"
            ariaCurrentWhenActive="page"
            >{{ tab.label }}</a
          >
        }
      </nav>
      <router-outlet />
    </div>
  `,
  styleUrl: './services.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {
  private readonly user = inject(CurrentUserStore);
  protected readonly tabs = computed(() => [
    { path: 'estructura', label: 'Estructura Maestra' },
    { path: 'catalogo', label: 'Catálogo Consolidado' },
    ...(this.user.can('AUDITORIA_CONSULTAR')
      ? [{ path: 'auditoria', label: 'Auditoría de Cambios' }]
      : []),
  ]);
}
