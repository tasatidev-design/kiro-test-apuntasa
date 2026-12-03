import { Injectable, inject } from '@angular/core';
import { Clock } from '../../../../core/time/clock';
import type {
  AccessScope,
  ApplicableForm,
  FormLookup,
  FormResolution,
  Inspection,
  PendingCapture,
  ProcessGroup,
  ProcessSetup,
  SaveCommand,
  SaveOutcome,
  StoredAnswer,
  SyncReport,
} from '../../domain/models/results-entry.model';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';
import {
  FORM_TYPES,
  MOCK_FORM_SCENARIOS,
  MOCK_PROCESSES,
  MOCK_PROCESS_TYPES,
  MOCK_QUESTIONS,
  MOCK_SCOPE,
  equipmentFor,
} from '../mock/results-entry.mock-data';

const LATENCY_MS = 200;
const STORAGE_KEY = 'apuntasa-results-entry-mock-v1';

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

interface PendingRecord extends PendingCapture {
  readonly key: string;
}

interface Persisted {
  readonly inspections: Record<string, Inspection>;
  readonly pending: PendingRecord[];
}

const keyOf = (formSedeId: string, date: string, time: string): string =>
  `${formSedeId}|${date}|${time}`;

const shiftDay = (isoDate: string, days: number): string => {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/**
 * Adaptador MOCK. Conserva las capturas en `localStorage` (como el demo) para poder recargar la
 * página. Sirve de contrato para el adaptador HTTP: la unicidad Formulario/Sede + Fecha/Hora se
 * valida aquí como lo hará el servidor.
 */
@Injectable()
export class ResultsEntryRepositoryMock extends ResultsEntryRepositoryPort {
  private readonly clock = inject(Clock);
  private state: Persisted = this.load();

  override async getAccessScope(): Promise<AccessScope> {
    await wait(LATENCY_MS);
    return MOCK_SCOPE;
  }

  override async getProcesses(businessId: string, siteId: string): Promise<ProcessGroup[]> {
    await wait(LATENCY_MS);
    return [...(MOCK_PROCESSES[`${businessId}|${siteId}`] ?? [])];
  }

  override async getProcessSetup(
    businessId: string,
    siteId: string,
    processId: string,
  ): Promise<ProcessSetup> {
    await wait(LATENCY_MS);
    const configured = MOCK_PROCESS_TYPES[`${businessId}|${siteId}|${processId}`] ?? [];
    const scoped =
      MOCK_SCOPE.businesses.find((b) => b.id === businessId)?.sites.find((s) => s.id === siteId)
        ?.formTypeIds ?? [];
    return {
      equipment: equipmentFor(processId),
      formTypes: FORM_TYPES.filter((t) => configured.includes(t.id) && scoped.includes(t.id)),
    };
  }

  override async resolveForm(lookup: FormLookup): Promise<FormResolution> {
    await wait(LATENCY_MS);
    const { businessId, siteId, processId, equipmentId, formTypeId } = lookup;
    const scenario = MOCK_FORM_SCENARIOS[`${businessId}|${siteId}|${processId}|${formTypeId}`];
    if (scenario === 'none') return { kind: 'none' };
    if (scenario === 'ambiguous') return { kind: 'ambiguous' };
    const form: ApplicableForm = {
      formSedeId: [businessId, siteId, processId, equipmentId, formTypeId].join(':'),
      name: `${formTypeId} · ${equipmentId}`,
      status: scenario === 'inactive' ? 'INACTIVE' : 'ACTIVE',
      questions: MOCK_QUESTIONS[formTypeId] ?? [],
    };
    return { kind: 'single', form };
  }

  override async getDayInspections(formSedeId: string, date: string): Promise<Inspection[]> {
    await wait(LATENCY_MS);
    const merged = { ...this.seeds(), ...this.state.inspections };
    return Object.values(merged)
      .filter((i) => i.formSedeId === formSedeId && i.date === date)
      .sort((a, b) => a.time.localeCompare(b.time));
  }

  override async saveInspection(command: SaveCommand): Promise<SaveOutcome> {
    await wait(LATENCY_MS);
    const key = keyOf(command.formSedeId, command.date, command.time);
    const exists = key in this.state.inspections || key in this.seeds();
    if (command.mode === 'create' && exists) return { status: 'DUPLICATE' };
    const inspection = this.toInspection(command, 'SYNCED');
    this.persist({ ...this.state, inspections: { ...this.state.inspections, [key]: inspection } });
    return { status: 'SAVED', inspection };
  }

  override async saveLocal(command: SaveCommand): Promise<Inspection> {
    const key = keyOf(command.formSedeId, command.date, command.time);
    const inspection = this.toInspection(command, 'PENDING');
    const previous = this.state.pending.find((p) => p.key === key);
    const record: PendingRecord = {
      id: previous?.id ?? `loc-${Date.now()}-${this.state.pending.length}`,
      key,
      date: command.date,
      time: command.time,
      label: command.label,
      state: 'PENDING',
    };
    this.persist({
      inspections: { ...this.state.inspections, [key]: inspection },
      pending: [...this.state.pending.filter((p) => p.key !== key), record],
    });
    return inspection;
  }

  override async listPending(): Promise<PendingCapture[]> {
    return this.state.pending.map(({ key: _key, ...rest }) => rest);
  }

  override async syncPending(): Promise<SyncReport> {
    const queue = [...this.state.pending];
    for (const item of queue) {
      this.markSync(item.key, 'SYNCING');
      await wait(LATENCY_MS);
      const stored = this.state.inspections[item.key];
      this.persist({
        inspections: stored
          ? { ...this.state.inspections, [item.key]: { ...stored, sync: 'SYNCED' } }
          : this.state.inspections,
        pending: this.state.pending.filter((p) => p.key !== item.key),
      });
    }
    return { applied: queue.length, failed: 0 };
  }

  // ---------- internos ----------

  private markSync(key: string, sync: Inspection['sync']): void {
    const stored = this.state.inspections[key];
    this.persist({
      inspections: stored
        ? { ...this.state.inspections, [key]: { ...stored, sync } }
        : this.state.inspections,
      pending: this.state.pending.map((p) => (p.key === key ? { ...p, state: sync } : p)),
    });
  }

  private toInspection(command: SaveCommand, sync: Inspection['sync']): Inspection {
    const answers: Record<string, StoredAnswer> = {};
    for (const answer of command.answers) answers[answer.questionId] = answer;
    return {
      formSedeId: command.formSedeId,
      date: command.date,
      time: command.time,
      answers,
      sync,
    };
  }

  /** Registros de ejemplo de Callao · Cocina - Prensa · Cocina · CTP, relativos a hoy. */
  private seeds(): Record<string, Inspection> {
    const formSedeId = 'hyap:callao:cocina-prensa:cocina:CTP';
    const today = this.clock.today();
    const yesterday = shiftDay(today, -1);
    const limits = { valueMin: 0, valueMax: 150, specMin: 90, specMax: 95 };
    const answer = (
      questionId: string,
      value: string,
      l: StoredAnswer['limits'] = null,
    ): StoredAnswer => ({
      questionId,
      value,
      limits: l,
    });
    const make = (date: string, time: string, temp: string, rpm: string): Inspection => ({
      formSedeId,
      date,
      time,
      sync: 'SYNCED',
      answers: {
        rpm: answer('rpm', rpm, { valueMin: 0, valueMax: 10, specMin: 3, specMax: 4.5 }),
        temp: answer('temp', temp, limits),
        estado: answer('estado', 'operativo'),
      },
    });
    const rows = [
      make(today, '06:00', '92.4', '3.7'),
      make(today, '07:00', '93.1', '3.8'),
      make(today, '08:30', '91.8', '3.6'),
      make(yesterday, '08:00', '92.0', '3.7'),
      make(yesterday, '09:00', '92.6', '3.9'),
    ];
    return Object.fromEntries(rows.map((r) => [keyOf(r.formSedeId, r.date, r.time), r]));
  }

  private persist(next: Persisted): void {
    this.state = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Sin almacenamiento disponible: se conserva solo en memoria.
    }
  }

  private load(): Persisted {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Persisted>;
        return { inspections: parsed.inspections ?? {}, pending: parsed.pending ?? [] };
      }
    } catch {
      // Datos corruptos: se descartan.
    }
    return { inspections: {}, pending: [] };
  }
}
