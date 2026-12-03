import type {
  AccessScope,
  ApplicableForm,
  FormLookup,
  FormQuestion,
  FormResolution,
  Inspection,
  PendingCapture,
  ProcessGroup,
  ProcessSetup,
  SaveCommand,
  SaveOutcome,
  StoredAnswer,
  SyncReport,
} from '../domain/models/results-entry.model';
import { ResultsEntryRepositoryPort } from '../domain/ports/results-entry.repository.port';

const NO_LIMITS = { valueMin: null, valueMax: null, specMin: null, specMax: null };

/** Builders tipados para pruebas. */
export function aQuestion(overrides: Partial<FormQuestion> = {}): FormQuestion {
  return {
    id: 'q1',
    name: 'Temperatura',
    kind: 'NUMERIC',
    required: false,
    unit: '°C',
    decimals: 1,
    limits: { valueMin: 0, valueMax: 150, specMin: 90, specMax: 95 },
    outOfRangeMessage: null,
    options: [],
    maxLength: 1000,
    ...overrides,
  };
}

export const aTitle = (id = 'title'): FormQuestion =>
  aQuestion({ id, name: 'Sección', kind: 'TITLE', unit: null, limits: NO_LIMITS });

export const aTextQuestion = (overrides: Partial<FormQuestion> = {}): FormQuestion =>
  aQuestion({
    id: 'obs',
    name: 'Observaciones',
    kind: 'TEXT',
    unit: null,
    limits: NO_LIMITS,
    ...overrides,
  });

export const aChoiceQuestion = (overrides: Partial<FormQuestion> = {}): FormQuestion =>
  aQuestion({
    id: 'estado',
    name: 'Estado del equipo',
    kind: 'CHOICE',
    unit: null,
    limits: NO_LIMITS,
    options: [
      { id: 'ok', label: 'Operativo' },
      { id: 'mant', label: 'En mantenimiento' },
    ],
    ...overrides,
  });

export function aForm(
  questions: readonly FormQuestion[],
  overrides: Partial<ApplicableForm> = {},
): ApplicableForm {
  return { formSedeId: 'form-1', name: 'CTP · Cocina', status: 'ACTIVE', questions, ...overrides };
}

export function anInspection(
  answers: Record<string, string | null>,
  overrides: Partial<Inspection> = {},
  limitsByQuestion: Record<string, StoredAnswer['limits']> = {},
): Inspection {
  const stored: Record<string, StoredAnswer> = {};
  for (const [questionId, value] of Object.entries(answers)) {
    stored[questionId] = { questionId, value, limits: limitsByQuestion[questionId] ?? null };
  }
  return {
    formSedeId: 'form-1',
    date: '2026-09-08',
    time: '10:00',
    answers: stored,
    sync: 'SYNCED',
    ...overrides,
  };
}

export function aScope(): AccessScope {
  return {
    businesses: [
      {
        id: 'b1',
        label: 'HyAP',
        sites: [
          { id: 's1', label: 'Callao', formTypeIds: ['CTP', 'CTQ'] },
          { id: 's2', label: 'Pisco', formTypeIds: ['CTQ'] },
        ],
      },
      { id: 'b2', label: 'Omega', sites: [{ id: 's3', label: 'Pucusana', formTypeIds: ['CTQ'] }] },
    ],
  };
}

/** Puerto falso en memoria: programable, con fallos y registro de llamadas. */
export class FakeResultsEntryRepository extends ResultsEntryRepositoryPort {
  scope: AccessScope = aScope();
  groups: ProcessGroup[] = [
    {
      category: { id: 'harina', label: 'Harina' },
      processes: [{ id: 'p1', label: 'Cocina - Prensa' }],
    },
    { category: { id: 'agua', label: 'Agua' }, processes: [{ id: 'p2', label: 'PAMA' }] },
  ];
  setup: ProcessSetup = {
    equipment: [
      { id: 'e1', label: 'Cocina' },
      { id: 'e2', label: 'Prensa' },
    ],
    formTypes: [
      { id: 'CTP', label: 'CTP' },
      { id: 'CTQ', label: 'CTQ' },
    ],
  };
  resolution: FormResolution = { kind: 'single', form: aForm([aQuestion()]) };
  inspections: Inspection[] = [];
  pending: PendingCapture[] = [];
  failSave = false;
  duplicateOnSave = false;
  failDayLoad = false;
  readonly lookups: FormLookup[] = [];
  readonly saved: SaveCommand[] = [];
  readonly savedLocal: SaveCommand[] = [];
  syncCalls = 0;

  override getAccessScope(): Promise<AccessScope> {
    return Promise.resolve(this.scope);
  }
  override getProcesses(): Promise<ProcessGroup[]> {
    return Promise.resolve(this.groups);
  }
  override getProcessSetup(): Promise<ProcessSetup> {
    return Promise.resolve(this.setup);
  }
  override resolveForm(lookup: FormLookup): Promise<FormResolution> {
    this.lookups.push(lookup);
    return Promise.resolve(this.resolution);
  }
  override getDayInspections(formSedeId: string, date: string): Promise<Inspection[]> {
    if (this.failDayLoad) return Promise.reject(new Error('day'));
    return Promise.resolve(
      this.inspections.filter((i) => i.formSedeId === formSedeId && i.date === date),
    );
  }
  override saveInspection(command: SaveCommand): Promise<SaveOutcome> {
    this.saved.push(command);
    if (this.failSave) return Promise.reject(new Error('save'));
    if (this.duplicateOnSave) return Promise.resolve({ status: 'DUPLICATE' });
    const inspection = this.apply(command, 'SYNCED');
    return Promise.resolve({ status: 'SAVED', inspection });
  }
  override saveLocal(command: SaveCommand): Promise<Inspection> {
    this.savedLocal.push(command);
    const inspection = this.apply(command, 'PENDING');
    this.pending = [
      ...this.pending,
      {
        id: `p${this.pending.length}`,
        date: command.date,
        time: command.time,
        label: command.label,
        state: 'PENDING',
      },
    ];
    return Promise.resolve(inspection);
  }
  override listPending(): Promise<PendingCapture[]> {
    return Promise.resolve(this.pending);
  }
  override syncPending(): Promise<SyncReport> {
    this.syncCalls++;
    const applied = this.pending.length;
    this.pending = [];
    this.inspections = this.inspections.map((i) => ({ ...i, sync: 'SYNCED' }));
    return Promise.resolve({ applied, failed: 0 });
  }

  private apply(command: SaveCommand, sync: Inspection['sync']): Inspection {
    const answers: Record<string, StoredAnswer> = {};
    for (const a of command.answers) answers[a.questionId] = a;
    const inspection: Inspection = {
      formSedeId: command.formSedeId,
      date: command.date,
      time: command.time,
      answers,
      sync,
    };
    this.inspections = [
      ...this.inspections.filter(
        (i) =>
          !(
            i.formSedeId === command.formSedeId &&
            i.date === command.date &&
            i.time === command.time
          ),
      ),
      inspection,
    ];
    return inspection;
  }
}
