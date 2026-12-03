import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

/** Entrega un archivo generado al navegador del usuario (descarga local). */
@Injectable({ providedIn: 'root' })
export class FileDownloader {
  private readonly document = inject(DOCUMENT);

  save(blob: Blob, fileName: string): void {
    const view = this.document.defaultView;
    if (!view) return;
    const url = view.URL.createObjectURL(blob);
    const anchor = this.document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    anchor.rel = 'noopener';
    anchor.style.display = 'none';
    this.document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    // La URL se libera después del clic para no cancelar la descarga en curso.
    view.setTimeout(() => view.URL.revokeObjectURL(url), 0);
  }
}
