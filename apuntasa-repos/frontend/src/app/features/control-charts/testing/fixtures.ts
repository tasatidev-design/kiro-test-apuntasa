import type {
  ChartQuery,
  NumericVariable,
  Observation,
  OperationalCatalog,
} from '../domain/models/control-chart.model';
import { ControlChartRepositoryPort } from '../domain/ports/control-chart.repository.port';

/** Builders tipados para pruebas. */
export function anObservation(overrides: Partial<Observation> = {}): Observation {
  return { date: '2026-04-11', time: '20:00', value: 1, ...overrides };
}

export function aVariable(
  id: string,
  values: readonly number[],
  overrides: Partial<NumericVariable> = {},
): NumericVariable {
  return {
    id,
    name: `Variable ${id}`,
    unit: 'u',
    observations: values.map((value, i) =>
      anObservation({ value, time: `${String(i % 24).padStart(2, '0')}:00` }),
    ),
    ...overrides,
  };
}

export function aCatalog(): OperationalCatalog {
  return {
    defaultPeriod: { from: '2026-04-11', to: '2026-04-12' },
    formTypes: [
      { id: 'CTP', label: 'CTP' },
      { id: 'CTQ', label: 'CTQ' },
    ],
    businesses: [
      {
        id: 'b1',
        label: 'Negocio 1',
        sites: [
          { id: 's1', label: 'Sede 1' },
          { id: 's2', label: 'Sede 2' },
        ],
        categories: [
          {
            id: 'c1',
            label: 'Cat 1',
            processes: [
              {
                id: 'p1',
                label: 'Proc 1',
                equipment: [
                  { id: 'e1', label: 'Equipo 1' },
                  { id: 'e2', label: 'Equipo 2' },
                ],
              },
              { id: 'p2', label: 'Proc 2', equipment: [{ id: 'e3', label: 'Equipo 3' }] },
            ],
          },
          {
            id: 'c2',
            label: 'Cat 2',
            processes: [
              { id: 'p3', label: 'Proc 3', equipment: [{ id: 'e4', label: 'Equipo 4' }] },
            ],
          },
        ],
      },
      {
        id: 'b2',
        label: 'Negocio 2',
        sites: [{ id: 's3', label: 'Sede 3' }],
        categories: [
          {
            id: 'c3',
            label: 'Cat 3',
            processes: [
              { id: 'p4', label: 'Proc 4', equipment: [{ id: 'e5', label: 'Equipo 5' }] },
            ],
          },
        ],
      },
    ],
  };
}

/** Puerto falso en memoria: permite programar respuestas, fallos y observar llamadas. */
export class FakeControlChartRepository extends ControlChartRepositoryPort {
  catalog: OperationalCatalog = aCatalog();
  variables: NumericVariable[] = [];
  detail: NumericVariable | null = null;
  failCatalog = false;
  failVariables = false;
  failDetail = false;
  readonly queries: ChartQuery[] = [];
  /** Si se define, `getVariables` espera a que se resuelva (para probar respuestas fuera de orden). */
  gate: Promise<void> | null = null;

  override getCatalog(): Promise<OperationalCatalog> {
    return this.failCatalog ? Promise.reject(new Error('catalog')) : Promise.resolve(this.catalog);
  }

  override async getVariables(query: ChartQuery): Promise<NumericVariable[]> {
    this.queries.push(query);
    const snapshot = this.variables;
    if (this.gate) await this.gate;
    if (this.failVariables) throw new Error('variables');
    return snapshot;
  }

  override getVariableDetail(_query: ChartQuery, variableId: string): Promise<NumericVariable> {
    if (this.failDetail) return Promise.reject(new Error('detail'));
    const found = this.detail ?? this.variables.find((v) => v.id === variableId);
    return found ? Promise.resolve(found) : Promise.reject(new Error('missing'));
  }
}
