import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Viewport } from '../../../../../core/layout/viewport';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';
import { FormsFacade } from '../../../application/facades/forms.facade';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import type { FormSummary } from '../../../domain/models/form.model';
import {
  FormsFiltersComponent,
  type ContextChange,
  type TextChange,
} from '../../components/forms-filters/forms-filters.component';
import { FormsTableComponent } from '../../components/forms-table/forms-table.component';

/** Contenedor delgado de Gestión de Formularios (CU-BC02-01). La lógica vive en la facade. */
@Component({
  selector: 'app-forms',
  imports: [
    PageHeaderComponent,
    AlertMessageComponent,
    FormsFiltersComponent,
    FormsTableComponent,
    RouterLink,
  ],
  templateUrl: './forms.component.html',
  styleUrl: './forms.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormsComponent {
  protected readonly facade = inject(FormsFacade);
  protected readonly viewport = inject(Viewport);
  protected readonly filtersOpen = signal(false);
  protected readonly messages = MSG;

  constructor() {
    void this.facade.init();
  }

  protected onContext(change: ContextChange): void {
    this.facade.setContext(change.key, change.value);
  }
  protected onText(change: TextChange): void {
    this.facade.setText(change.key, change.value);
  }
  protected search(): void {
    this.filtersOpen.set(false);
    void this.facade.search();
  }
  protected toggle(form: FormSummary): void {
    void this.facade.toggleStatus(form);
  }
}
