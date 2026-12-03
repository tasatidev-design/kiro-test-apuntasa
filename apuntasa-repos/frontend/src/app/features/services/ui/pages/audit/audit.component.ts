import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Viewport } from '../../../../../core/layout/viewport';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { DateFieldComponent } from '../../../../../shared/ui/date-field/date-field.component';
import { ModalComponent } from '../../../../../shared/ui/modal/modal.component';
import { PaginationComponent } from '../../../../../shared/ui/pagination/pagination.component';
import { formatIsoDate } from '../../../../../shared/util/format';
import { AuditFacade } from '../../../application/facades/audit.facade';
import { LEVELS, type AuditEntry, type Level } from '../../../domain/models/services.model';
import { LEVEL_LABELS, SERVICES_MESSAGES as MSG } from '../../../domain/services.messages';
import { textFrom } from '../../text-input';

/** Auditoría de Cambios (Fig. 9.14): consulta de solo lectura con detalle anterior/nuevo. */
@Component({
  selector: 'app-audit',
  imports: [AlertMessageComponent, DateFieldComponent, ModalComponent, PaginationComponent],
  templateUrl: './audit.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './audit.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditComponent {
  protected readonly facade = inject(AuditFacade);
  protected readonly viewport = inject(Viewport);
  protected readonly messages = MSG;
  protected readonly entities = LEVELS.map((value) => ({ value, label: LEVEL_LABELS[value] }));
  protected readonly countText = computed(
    () => `${this.facade.total()} ${this.facade.total() === 1 ? 'operación' : 'operaciones'}`,
  );
  protected readonly hasRows = computed(
    () =>
      this.facade.resultState() === 'data' ||
      (this.facade.resultState() === 'loading' && this.facade.entries().length > 0),
  );

  constructor() {
    void this.facade.init();
  }

  protected when(entry: AuditEntry): string {
    return `${formatIsoDate(entry.timestamp.slice(0, 10))} ${entry.timestamp.slice(11)}`;
  }

  /** Resumen de una línea del primer evento, para no abrir el detalle de cada fila. */
  protected summary(entry: AuditEntry): string {
    const first = entry.events[0];
    if (!first) return '—';
    const more = entry.events.length > 1 ? ` (+${entry.events.length - 1})` : '';
    return `${first.objectName} · ${first.field}${more}`;
  }

  protected level(value: Level): string {
    return LEVEL_LABELS[value];
  }

  protected onEntity(event: Event): void {
    this.facade.setFilter('entity', textFrom(event) as Level | 'ALL');
  }
  protected onText(key: 'objectId' | 'actor', event: Event): void {
    this.facade.setFilter(key, textFrom(event));
  }
}
