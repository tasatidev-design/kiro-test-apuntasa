import type {
  NumericVariable,
  Observation,
  OperationalCatalog,
} from '../../domain/models/control-chart.model';

/** Datos ilustrativos tomados del demo HTML36. Se reemplazan por el backend cuando exista. */
export const MOCK_CATALOG: OperationalCatalog = {
  defaultPeriod: { from: '2026-04-11', to: '2026-04-12' },
  formTypes: [
    { id: 'CTP', label: 'CTP' },
    { id: 'CTQ', label: 'CTQ' },
    { id: 'PRUEBAS', label: 'Pruebas' },
    { id: 'REG_PROD', label: 'Reg. PROD.' },
  ],
  businesses: [
    {
      id: 'hyap',
      label: 'HyAP',
      sites: [
        { id: 'vegueta', label: 'Vegueta' },
        { id: 'callao', label: 'Callao' },
        { id: 'chimbote', label: 'Chimbote' },
        { id: 'pisco', label: 'Pisco' },
      ],
      categories: [
        {
          id: 'harina',
          label: 'Harina',
          processes: [
            {
              id: 'cocina-prensa',
              label: 'Cocina/Prensa',
              equipment: [
                { id: 'cocina', label: 'Cocina' },
                { id: 'prensa', label: 'Prensa' },
                { id: 'prestrainer', label: 'Prestrainer' },
              ],
            },
            {
              id: 'descarga',
              label: 'Descarga',
              equipment: [{ id: 'tolva-01', label: 'Tolva 01' }],
            },
            {
              id: 'secado',
              label: 'Secado',
              equipment: [{ id: 'secador-01', label: 'Secador 01' }],
            },
          ],
        },
        {
          id: 'agua',
          label: 'Agua',
          processes: [
            { id: 'pama', label: 'PAMA', equipment: [{ id: 'equipo-pama', label: 'Equipo PAMA' }] },
            {
              id: 'tratamiento-agua',
              label: 'Tratamiento de Agua',
              equipment: [{ id: 'agua-equipo-01', label: 'Equipo 01' }],
            },
          ],
        },
        {
          id: 'aceite',
          label: 'Aceite',
          processes: [
            {
              id: 'planta-aceite',
              label: 'Planta de Aceite',
              equipment: [{ id: 'aceite-equipo-01', label: 'Equipo 01' }],
            },
          ],
        },
        {
          id: 'otros',
          label: 'Otros',
          processes: [
            {
              id: 'servicios-auxiliares',
              label: 'Servicios Auxiliares',
              equipment: [{ id: 'aux-equipo-01', label: 'Equipo 01' }],
            },
          ],
        },
      ],
    },
    {
      id: 'omega',
      label: 'Omega',
      sites: [{ id: 'pucusana', label: 'Pucusana' }],
      categories: [
        {
          id: 'omega',
          label: 'Omega',
          processes: [
            {
              id: 'proceso-omega',
              label: 'Proceso Omega',
              equipment: [{ id: 'omega-equipo-01', label: 'Equipo Omega 01' }],
            },
          ],
        },
      ],
    },
  ],
};

/** Fecha/Hora real de cada una de las 14 observaciones del demo. */
const STAMPS: readonly Pick<Observation, 'date' | 'time'>[] = [
  { date: '2026-04-11', time: '20:00' },
  { date: '2026-04-11', time: '21:00' },
  { date: '2026-04-11', time: '22:00' },
  { date: '2026-04-11', time: '23:00' },
  { date: '2026-04-12', time: '00:00' },
  { date: '2026-04-12', time: '01:00' },
  { date: '2026-04-12', time: '02:00' },
  { date: '2026-04-12', time: '03:00' },
  { date: '2026-04-12', time: '04:00' },
  { date: '2026-04-12', time: '05:00' },
  { date: '2026-04-12', time: '20:00' },
  { date: '2026-04-12', time: '21:00' },
  { date: '2026-04-12', time: '22:00' },
  { date: '2026-04-12', time: '23:00' },
];

function series(
  id: string,
  name: string,
  unit: string,
  values: readonly number[],
): NumericVariable {
  return {
    id,
    name,
    unit,
    observations: values.map((value, i) => ({
      ...(STAMPS[i] as Pick<Observation, 'date' | 'time'>),
      value,
    })),
  };
}

export const MOCK_VARIABLES_BY_FORM_TYPE: Readonly<Record<string, readonly NumericVariable[]>> = {
  CTP: [
    series(
      'rpm',
      'Velocidad cocina 1',
      'RPM',
      [3.7, 3.7, 3.5, 3.8, 3.8, 3.8, 3.9, 3.8, 3.6, 3.5, 3.4, 3.7, 3.7, 4.1],
    ),
    series(
      'temp',
      'Temperatura cocina',
      '°C',
      [91.8, 92.1, 92.4, 92.0, 93.1, 93.3, 92.8, 93.0, 92.7, 92.5, 92.9, 93.2, 93.5, 94.1],
    ),
    series(
      'pressure',
      'Presión de vapor',
      'bar',
      [4.1, 4.2, 4.0, 4.1, 4.3, 4.2, 4.1, 4.0, 4.2, 4.1, 4.3, 4.2, 4.4, 4.8],
    ),
    series(
      'flow',
      'Flujo de alimentación',
      'TM/h',
      [28, 29, 29, 30, 28, 29, 31, 30, 29, 28, 30, 31, 30, 32],
    ),
    series(
      'humidity',
      'Humedad',
      '%',
      [7.2, 7.1, 7.0, 7.0, 6.9, 7.0, 7.1, 7.0, 6.8, 6.9, 7.0, 7.1, 7.2, 7.6],
    ),
  ],
  CTQ: [
    series(
      'q1',
      'Proteína',
      '%',
      [67.1, 67.4, 67.5, 67.6, 67.2, 67.0, 67.3, 67.5, 67.4, 67.2, 67.6, 67.7, 67.5, 68.2],
    ),
    series(
      'q2',
      'Grasa',
      '%',
      [9.4, 9.5, 9.6, 9.4, 9.5, 9.3, 9.5, 9.4, 9.6, 9.5, 9.4, 9.5, 9.6, 10.0],
    ),
    series(
      'q3',
      'Ceniza',
      '%',
      [16.1, 16.3, 16.2, 16.4, 16.2, 16.1, 16.3, 16.4, 16.2, 16.3, 16.4, 16.3, 16.5, 16.8],
    ),
  ],
  PRUEBAS: [
    series(
      'p1',
      'Variable de prueba 1',
      'u',
      [4.9, 5.0, 5.1, 5.0, 5.2, 5.1, 5.0, 4.9, 5.0, 5.1, 5.2, 5.1, 5.0, 5.4],
    ),
    series(
      'p2',
      'Variable de prueba 2',
      'u',
      [8.1, 8.2, 8.0, 8.1, 8.3, 8.2, 8.1, 8.0, 8.1, 8.2, 8.2, 8.3, 8.1, 8.5],
    ),
  ],
  REG_PROD: [
    series(
      'r1',
      'Producción registrada',
      'TM',
      [120, 123, 121, 124, 122, 126, 125, 124, 123, 122, 126, 127, 125, 130],
    ),
  ],
};
