import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PaginationComponent } from '../../../../../shared/ui/pagination/pagination.component';
import { formatIsoDate } from '../../../../../shared/util/format';
import type { ResultState } from '../../../application/facades/forms.facade';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import type { FormSummary } from '../../../domain/models/form.model';

/** Inventario de Formularios: tabla o tarjetas en pantalla compacta, con paginación. */
@Component({
  selector: 'app-forms-table',
  imports: [AlertMessageComponent, PaginationComponent, RouterLink],
  templateUrl: './forms-table.component.html',
  styleUrl: './forms-table.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormsTableComponent {
  readonly state = input.required<ResultState>();
  readonly rows = input.required<readonly FormSummary[]>();
  readonly total = input.required<number>();
  readonly page = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly message = input<string | null>(null);
  readonly detail = input<string | null>(null);
  readonly stale = input(false);
  readonly compact = input(false);
  readonly canAdminister = input(false);
  /** Formulario con un cambio de estado en curso. */
  readonly busyId = input<string | null>(null);
  readonly pageChange = output<number>();
  readonly pageSizeChange = output<number>();
  readonly retry = output();
  readonly toggle = output<FormSummary>();

  protected readonly messages = MSG;
  protected readonly countText = computed(
    () => `${this.total()} formulario${this.total() === 1 ? '' : 's'}`,
  );
  protected readonly hasRows = computed(
    () => this.state() === 'data' || (this.state() === 'loading' && this.rows().length > 0),
  );
  protected readonly firstIndex = computed(() => (this.page() - 1) * this.pageSize());

  protected date(iso: string): string {
    return formatIsoDate(iso);
  }
  protected sites(form: FormSummary): string {
    return form.sites.map((s) => s.label).join(', ');
  }
  protected statusText(form: FormSummary): string {
    return form.status === 'ACTIVE' ? 'Activo' : 'Inactivo';
  }
  protected toggleText(form: FormSummary): string {
    return form.status === 'ACTIVE' ? 'Inactivar' : 'Reactivar';
  }
}
