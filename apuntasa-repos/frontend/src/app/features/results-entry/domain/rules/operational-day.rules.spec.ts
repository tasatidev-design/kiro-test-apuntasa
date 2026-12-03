import { RESULTS_ENTRY_MESSAGES as MSG } from '../results-entry.messages';
import { anInspection } from '../../testing/fixtures';
import { dayStatus, editability, type EditabilityInput } from './operational-day.rules';

const base: EditabilityInput = {
  canRegister: true,
  day: 'open',
  formStatus: 'ACTIVE',
  online: true,
  inspection: null,
};

describe('dayStatus (RN-041)', () => {
  it('el día actual está abierto', () => {
    expect(dayStatus('2026-09-08', '2026-09-08')).toBe('open');
  });
  it('un día anterior está cerrado, aunque sea el Administrador quien consulte', () => {
    expect(dayStatus('2026-09-07', '2026-09-08')).toBe('closed');
  });
  it('un día posterior es futuro', () => {
    expect(dayStatus('2026-09-09', '2026-09-08')).toBe('future');
  });
});

describe('editability', () => {
  it('permite editar el día actual con permiso y Formulario activo', () => {
    expect(editability(base)).toEqual({ editable: true, reason: null });
  });

  it('día cerrado: solo consulta con MSG-078 (CA-CD-03-042, CA-CD-04-003)', () => {
    expect(editability({ ...base, day: 'closed' })).toEqual({
      editable: false,
      reason: MSG.dayClosed,
    });
  });

  it('fecha futura: MSG-028 (CA-CD-03-024)', () => {
    expect(editability({ ...base, day: 'future' })).toEqual({
      editable: false,
      reason: MSG.futureDate,
    });
  });

  it('Formulario inactivo: solo lectura con MSG-030 (CA-CD-04-002)', () => {
    expect(editability({ ...base, formStatus: 'INACTIVE' })).toEqual({
      editable: false,
      reason: MSG.inactiveForm,
    });
  });

  it('Visualizador no registra (CA-CD-03-028)', () => {
    expect(editability({ ...base, canRegister: false }).editable).toBe(false);
  });

  it('sin conexión no edita un registro ya sincronizado (RN-048)', () => {
    const synced = anInspection({ q1: '1' }, { sync: 'SYNCED' });
    expect(editability({ ...base, online: false, inspection: synced })).toEqual({
      editable: false,
      reason: MSG.syncedEditOffline,
    });
  });

  it('sin conexión sí corrige una captura local aún por sincronizar (CA-CD-04-004)', () => {
    const local = anInspection({ q1: '1' }, { sync: 'PENDING' });
    expect(editability({ ...base, online: false, inspection: local }).editable).toBe(true);
  });

  it('sin conexión sí crea una captura nueva', () => {
    expect(editability({ ...base, online: false, inspection: null }).editable).toBe(true);
  });

  it('el día cerrado prevalece sobre los demás motivos', () => {
    expect(editability({ ...base, day: 'closed', formStatus: 'INACTIVE' }).reason).toBe(
      MSG.dayClosed,
    );
  });
});
