import { Injectable, inject, signal } from '@angular/core';
import type { FormDetail } from '../../domain/models/form.model';
import { GetFormDetailUseCase } from '../use-cases/get-form-detail.use-case';

export type DetailState = 'loading' | 'ready' | 'not-found' | 'error';

/** Definición de un Formulario en modo consulta («Ver»). No modifica datos. */
@Injectable()
export class FormDetailFacade {
  private readonly getDetail = inject(GetFormDetailUseCase);
  private readonly _state = signal<DetailState>('loading');
  private readonly _form = signal<FormDetail | null>(null);
  private readonly _message = signal<string | null>(null);
  private requestId = 0;

  readonly state = this._state.asReadonly();
  readonly form = this._form.asReadonly();
  readonly message = this._message.asReadonly();

  async load(id: string): Promise<void> {
    const request = ++this.requestId;
    this._state.set('loading');
    this._form.set(null);
    this._message.set(null);
    const result = await this.getDetail.execute(id);
    if (request !== this.requestId) return;
    if (result.status === 'OK') {
      this._form.set(result.form);
      this._state.set('ready');
    } else {
      this._message.set(result.message);
      this._state.set(result.status === 'NOT_FOUND' ? 'not-found' : 'error');
    }
  }
}
