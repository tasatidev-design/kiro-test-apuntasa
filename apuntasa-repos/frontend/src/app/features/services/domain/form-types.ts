import type { Option } from './models/services.model';

/**
 * Catálogo transversal de Tipos de Formulario (RN-004). No es hijo de ningún Proceso (RN-036) y
 * Gestión de Servicios solo lo muestra: no hay caso de uso para administrarlo.
 */
export const TRANSVERSAL_FORM_TYPES: readonly Option[] = [
  { id: 'CTP', label: 'CTP' },
  { id: 'CTQ', label: 'CTQ' },
  { id: 'PRUEBAS', label: 'Pruebas' },
  { id: 'REG_PROD', label: 'Reg. PROD.' },
];
