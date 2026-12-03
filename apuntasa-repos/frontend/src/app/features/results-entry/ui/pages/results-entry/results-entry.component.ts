import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { ConnectionStore } from '../../../../../core/connectivity/connection.store';
import type { HasUnsavedChanges } from '../../../../../core/layout/unsaved-changes.guard';
import { Clock } from '../../../../../core/time/clock';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';
import { DaySummaryFacade } from '../../../application/facades/day-summary.facade';
import { OfflineSyncFacade } from '../../../application/facades/offline-sync.facade';
import { ResultsEntryFacade } from '../../../application/facades/results-entry.facade';
import { RESULTS_ENTRY_MESSAGES } from '../../../domain/results-entry.messages';
import { AnswerFormComponent } from '../../components/answer-form/answer-form.component';
import { CaptureToolbarComponent } from '../../components/capture-toolbar/capture-toolbar.component';
import { ConnectionBarComponent } from '../../components/connection-bar/connection-bar.component';
import { ContextSelectorComponent } from '../../components/context-selector/context-selector.component';
import { DaySummaryDialogComponent } from '../../components/day-summary-dialog/day-summary-dialog.component';
import { EquipmentSelectorComponent } from '../../components/equipment-selector/equipment-selector.component';
import { FormTypeBarComponent } from '../../components/form-type-bar/form-type-bar.component';
import { HourStripComponent } from '../../components/hour-strip/hour-strip.component';
import { NewInspectionDialogComponent } from '../../components/new-inspection-dialog/new-inspection-dialog.component';
import { PendingCapturesDialogComponent } from '../../components/pending-captures-dialog/pending-captures-dialog.component';
import { ProcessGridComponent } from '../../components/process-grid/process-grid.component';

/** Contenedor delgado de Ingreso de Resultados (CU-BC03-01). La lógica vive en las facades. */
@Component({
  selector: 'app-results-entry',
  imports: [
    PageHeaderComponent,
    AlertMessageComponent,
    ContextSelectorComponent,
    ProcessGridComponent,
    CaptureToolbarComponent,
    EquipmentSelectorComponent,
    FormTypeBarComponent,
    ConnectionBarComponent,
    HourStripComponent,
    AnswerFormComponent,
    NewInspectionDialogComponent,
    DaySummaryDialogComponent,
    PendingCapturesDialogComponent,
  ],
  templateUrl: './results-entry.component.html',
  styleUrl: './results-entry.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:beforeunload)': 'onBeforeUnload($event)' },
})
export class ResultsEntryComponent implements HasUnsavedChanges {
  protected readonly facade = inject(ResultsEntryFacade);
  protected readonly summary = inject(DaySummaryFacade);
  protected readonly sync = inject(OfflineSyncFacade);
  protected readonly connection = inject(ConnectionStore);
  private readonly clock = inject(Clock);
  private readonly document = inject(DOCUMENT);

  protected readonly newOpen = signal(false);
  protected readonly newError = signal<string | null>(null);
  protected readonly pendingOpen = signal(false);
  protected readonly messages = RESULTS_ENTRY_MESSAGES;

  protected readonly meta = computed(
    () => `${this.facade.formTypeLabel()} · Equipo ${this.facade.equipmentLabel()}`,
  );
  /** Guardar: editable y con algo que guardar (cambios, o una Hora nueva sin registro). */
  protected readonly canSave = computed(
    () =>
      !!this.facade.form() &&
      !!this.facade.selectedTime() &&
      this.facade.editState().editable &&
      !this.facade.saving() &&
      (this.facade.dirty() || !this.facade.currentInspection()),
  );
  protected readonly canCreate = computed(() => this.facade.canRegister() && !!this.facade.form());
  protected readonly defaultTime = computed(() =>
    this.facade.day() === 'open' ? this.clock.currentTime() : '',
  );

  constructor() {
    void this.facade.init();
    effect(() => {
      const request = this.facade.focusRequest();
      if (!request) return;
      queueMicrotask(() => this.document.getElementById(`answer-${request.questionId}`)?.focus());
    });
  }

  confirmLeave(): Promise<boolean> {
    return this.facade.confirmDiscard();
  }

  protected onBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.facade.dirty()) event.preventDefault();
  }

  protected async openNew(): Promise<void> {
    if (!(await this.facade.confirmDiscard())) return;
    this.newError.set(null);
    this.newOpen.set(true);
  }

  protected async createInspection(time: string): Promise<void> {
    const result = await this.facade.createInspection(time);
    if (result.ok) {
      this.newOpen.set(false);
      this.newError.set(null);
    } else {
      this.newError.set(result.error);
    }
  }

  protected async showPending(): Promise<void> {
    await this.sync.refresh();
    this.pendingOpen.set(true);
  }
}
