import { Injectable, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const APP_TITLE = 'NOVA · APUNTASA';

/** Fija el título del documento y expone el título de la vista activa para la cabecera. */
@Injectable({ providedIn: 'root' })
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly _current = signal('');

  readonly current = this._current.asReadonly();

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const viewTitle = this.buildTitle(snapshot) ?? '';
    this._current.set(viewTitle);
    this.title.setTitle(viewTitle ? `${APP_TITLE} · ${viewTitle}` : APP_TITLE);
  }
}
