import type { Assignment, ScopeCatalog, ScopeUser } from '../../domain/models/access-scope.model';

/**
 * Datos ilustrativos derivados del demo HTML36. Los Usuarios los provee Seguridad NOVA; las
 * Sedes por Negocio, config_negocios_sedes. Se reemplazan por el backend cuando exista.
 */
export const USERS: readonly ScopeUser[] = [
  { id: 'u-kdextre', username: 'KDEXTRE', name: 'Karem Dextre', role: 'ADMINISTRADOR' },
  { id: 'u-operador01', username: 'OPERADOR01', name: 'Operador Planta', role: 'EDITOR' },
  { id: 'u-supcalidad', username: 'SUPCALIDAD', name: 'Supervisor Calidad', role: 'VISUALIZADOR' },
  { id: 'u-rmendoza', username: 'RMENDOZA', name: 'Renzo Mendoza', role: 'EDITOR' },
  { id: 'u-lparedes', username: 'LPAREDES', name: 'Lucía Paredes', role: 'VISUALIZADOR' },
  { id: 'u-sramos', username: 'SRAMOS', name: 'Sergio Ramos', role: 'EDITOR' },
];

const site = (id: string, label: string) => ({ id, label });

export const CATALOG: ScopeCatalog = {
  businesses: [
    {
      id: 'neg-hyap',
      label: 'HyAP',
      sites: [
        site('callao', 'Callao'),
        site('chimbote', 'Chimbote'),
        site('pisco', 'Pisco'),
        site('supe', 'Supe'),
        site('vegueta', 'Vegueta'),
      ],
    },
    { id: 'neg-omega', label: 'Omega', sites: [site('pucusana', 'Pucusana')] },
  ],
  formTypes: [
    { id: 'CTP', label: 'CTP' },
    { id: 'CTQ', label: 'CTQ' },
    { id: 'PRUEBAS', label: 'Pruebas' },
    { id: 'REG_PROD', label: 'Reg. PROD.' },
  ],
};

const HYAP = { id: 'neg-hyap', label: 'HyAP' };
const OMEGA = { id: 'neg-omega', label: 'Omega' };

/** Vigentes, vencidas y futuras, para ejercitar cada estado de la vigencia. */
export const SEED_ASSIGNMENTS: readonly Assignment[] = [
  {
    id: 'asg-001',
    userId: 'u-operador01',
    business: HYAP,
    site: site('callao', 'Callao'),
    formType: { id: 'CTP', label: 'CTP' },
    start: '2026-01-01',
    end: null,
  },
  {
    id: 'asg-002',
    userId: 'u-operador01',
    business: HYAP,
    site: site('callao', 'Callao'),
    formType: { id: 'CTQ', label: 'CTQ' },
    start: '2025-06-01',
    end: '2026-03-31',
  },
  {
    id: 'asg-003',
    userId: 'u-operador01',
    business: HYAP,
    site: site('chimbote', 'Chimbote'),
    formType: { id: 'CTP', label: 'CTP' },
    start: '2027-01-01',
    end: null,
  },
  {
    id: 'asg-004',
    userId: 'u-supcalidad',
    business: OMEGA,
    site: site('pucusana', 'Pucusana'),
    formType: { id: 'CTP', label: 'CTP' },
    start: '2026-03-01',
    end: null,
  },
  {
    id: 'asg-005',
    userId: 'u-supcalidad',
    business: HYAP,
    site: site('pisco', 'Pisco'),
    formType: { id: 'PRUEBAS', label: 'Pruebas' },
    start: '2026-02-01',
    end: '2026-12-31',
  },
];
