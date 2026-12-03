import { Injectable, inject } from '@angular/core';
import type { AuditFilters, AuditPage, PageRequest } from '../../domain/models/services.model';
import { ServicesRepositoryPort } from '../../domain/ports/services.repository.port';
import { validateAuditDates } from '../../domain/rules/audit.rules';
import { SERVICES_MESSAGES as MSG } from '../../domain/services.messages';
import { messageForError } from './load-structure.use-case';

export type SearchAuditResult =
  | { readonly status: 'OK'; readonly page: AuditPage }
  | { readonly status: 'BLOCKED'; readonly message: string }
  /** Filtros incoherentes: no se consulta. */
  | { readonly status: 'INVALID'; readonly message: string }
  | { readonly status: 'ERROR'; readonly message: string };

/** Consulta de solo lectura de la evidencia de cambios de maestros (CU-BC05-02). */
@Injectable()
export class SearchAuditUseCase {
  private readonly repository = inject(ServicesRepositoryPort);

  async execute(
    filters: AuditFilters,
    request: PageRequest,
    canAudit: boolean,
  ): Promise<SearchAuditResult> {
    if (!canAudit) return { status: 'BLOCKED', message: MSG.noPermission };
    const invalid = validateAuditDates(filters);
    if (invalid) return { status: 'INVALID', message: invalid };
    try {
      return { status: 'OK', page: await this.repository.searchAudit(filters, request) };
    } catch (error) {
      return { status: 'ERROR', message: messageForError(error, MSG.auditFailed) };
    }
  }
}
