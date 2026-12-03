import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ModalComponent } from '../../../shared/ui/modal/modal.component';
import { ConfirmService } from './confirm.service';

@Component({
  selector: 'app-confirm-host',
  imports: [ModalComponent],
  template: `
    <app-modal [open]="!!request()" [title]="title()" (closed)="confirm.resolve(false)">
      <p class="message">{{ request()?.message }}</p>
      <div actions>
        <button class="btn btn-secondary" type="button" (click)="confirm.resolve(false)">
          {{ request()?.cancelLabel }}
        </button>
        <button class="btn btn-primary" type="button" (click)="confirm.resolve(true)">
          {{ request()?.confirmLabel }}
        </button>
      </div>
    </app-modal>
  `,
  styles: `
    .message {
      margin: 0;
      font-size: 14px;
      line-height: 1.5;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmHostComponent {
  protected readonly confirm = inject(ConfirmService);
  protected readonly request = this.confirm.request;
  protected readonly title = computed(() => this.request()?.title ?? '');
}
