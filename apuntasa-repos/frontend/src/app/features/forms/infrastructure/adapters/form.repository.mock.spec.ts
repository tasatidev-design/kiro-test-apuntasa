import { TestBed } from '@angular/core/testing';
import { strFromU8, unzipSync } from 'fflate';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import { FormError, type FormSummary } from '../../domain/models/form.model';
import { findDuplicateName, findOverlap } from '../../domain/rules/form-activation.rules';
import { defaultFilters } from '../../testing/fixtures';
import { buildMockForms } from '../mock/forms.mock-data';
import { FormRepositoryMock } from './form.repository.mock';

describe('FormRepositoryMock', () => {
  let repo: FormRepositoryMock;
  const all = defaultFilters();
  const find = async (name: string): Promise<FormSummary> => {
    const { rows } = await repo.search(defaultFilters({ name }), { page: 1, pageSize: 100 });
    const row = rows[0];
    if (!row) throw new Error(`No existe ${name}`);
    return row;
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: Clock, useValue: new FixedClock() }, FormRepositoryMock],
    });
    repo = TestBed.inject(FormRepositoryMock);
  });

  describe('datos de muestra', () => {
    it('no hay dos Formularios ACTIVOS del mismo Equipo y Tipo con una Sede en común (RN-038)', () => {
      const forms = buildMockForms().filter((f) => f.status === 'ACTIVE');
      for (const form of forms) expect(findOverlap(form, forms)).toBeNull();
    });

    it('no hay Nombres duplicados entre ACTIVOS del mismo Equipo y Tipo', () => {
      const forms = buildMockForms().filter((f) => f.status === 'ACTIVE');
      for (const form of forms) expect(findDuplicateName(form, forms)).toBeNull();
    });

    it('incluye Formularios de varias Sedes y de Omega', () => {
      const forms = buildMockForms();
      expect(forms.some((f) => f.sites.length > 1)).toBe(true);
      expect(forms.some((f) => f.business.label === 'Omega')).toBe(true);
    });
  });

  it('entrega las combinaciones del alcance', async () => {
    const contexts = await repo.getFilterContexts();
    expect(new Set(contexts.map((c) => c.business.label))).toEqual(new Set(['HyAP', 'Omega']));
    expect(contexts.length).toBeGreaterThan(50);
  });

  it('pagina en el servidor: una página trae solo sus filas y el total del criterio', async () => {
    const first = await repo.search(all, { page: 1, pageSize: 25 });
    expect(first.rows).toHaveLength(25);
    expect(first.total).toBeGreaterThan(25);
    const second = await repo.search(all, { page: 2, pageSize: 25 });
    expect(second.total).toBe(first.total);
    expect(second.rows[0]?.id).not.toBe(first.rows[0]?.id);
  });

  it('ordena de lo más reciente a lo más antiguo', async () => {
    const { rows } = await repo.search(all, { page: 1, pageSize: 100 });
    const dates = rows.map((r) => r.updatedAt);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('filtra por Sede considerando todas las Sedes del Formulario', async () => {
    const { rows } = await repo.search(defaultFilters({ siteId: 'chimbote' }), {
      page: 1,
      pageSize: 100,
    });
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((r) => r.sites.some((s) => s.id === 'chimbote'))).toBe(true);
    expect(rows.some((r) => r.sites.length > 1)).toBe(true);
  });

  it('el inventario no trae la definición', async () => {
    const { rows } = await repo.search(all, { page: 1, pageSize: 1 });
    expect('questions' in (rows[0] ?? {})).toBe(false);
  });

  describe('detalle', () => {
    it('trae Preguntas y las particularidades por Sede', async () => {
      const summary = await find('Calidad de Queque');
      const detail = await repo.getDetail(summary.id);
      expect(detail.questions.length).toBeGreaterThan(3);
      expect(detail.questions.some((q) => q.overrides.length > 0)).toBe(true);
      expect(detail.hasResults).toBe(true);
    });

    it('un id desconocido es NOT_FOUND', async () => {
      await expect(repo.getDetail('zzz')).rejects.toMatchObject({ kind: 'NOT_FOUND' });
      await expect(repo.getDetail('zzz')).rejects.toBeInstanceOf(FormError);
    });
  });

  describe('cambio de estado', () => {
    it('inactiva y registra la fecha y el usuario del cambio', async () => {
      const form = await find('Control Omega');
      const result = await repo.changeStatus(form.id, 'INACTIVE');
      expect(result.status).toBe('OK');
      const after = await find('Control Omega');
      expect(after).toMatchObject({ status: 'INACTIVE', updatedAt: '2026-09-08' });
    });

    it('reactiva un Formulario sin conflictos', async () => {
      const form = await find('Control Secado de Lodos');
      const result = await repo.changeStatus(form.id, 'ACTIVE');
      expect(result.status).toBe('OK');
      expect((await find('Control Secado de Lodos')).status).toBe('ACTIVE');
    });

    it('rechaza por superposición de Sede con el Formulario vigente (RN-038)', async () => {
      const old = await find('Control de Temperatura Secado (anterior)');
      const result = await repo.changeStatus(old.id, 'ACTIVE');
      expect(result.status).toBe('OVERLAP');
      if (result.status === 'OVERLAP') {
        expect(result.other.name).toBe('Control de Temperatura Secado');
        expect(result.sites.map((s) => s.label)).toEqual(['Callao']);
      }
      expect((await find('Control de Temperatura Secado (anterior)')).status).toBe('INACTIVE');
    });

    it('rechaza el nombre duplicado aunque las Sedes sean distintas', async () => {
      const { rows } = await repo.search(defaultFilters({ name: 'Control de Cocina' }), {
        page: 1,
        pageSize: 10,
      });
      const inactive = rows.find((r) => r.status === 'INACTIVE');
      expect(inactive).toBeDefined();
      const result = await repo.changeStatus(inactive?.id ?? '', 'ACTIVE');
      expect(result.status).toBe('DUPLICATE_NAME');
    });

    it('rechaza una estructura sin Pregunta que admita respuesta (RN-045)', async () => {
      const form = await find('Registro de Ensaque');
      expect((await repo.changeStatus(form.id, 'ACTIVE')).status).toBe('INVALID_STRUCTURE');
    });

    it('un id desconocido es NOT_FOUND', async () => {
      await expect(repo.changeStatus('zzz', 'INACTIVE')).rejects.toMatchObject({
        kind: 'NOT_FOUND',
      });
    });
  });

  describe('exportación', () => {
    it('genera un XLSX con todos los Formularios del criterio, no la página', async () => {
      const total = (await repo.search(all, { page: 1, pageSize: 10 })).total;
      const file = await repo.exportAll(all);
      expect(file.fileName).toBe('NOVA_Formularios_2026-09-08.xlsx');
      const files = unzipSync(new Uint8Array(await file.blob.arrayBuffer()));
      const sheet = strFromU8(files['xl/worksheets/sheet1.xml'] ?? new Uint8Array());
      expect(sheet.match(/<row /g)).toHaveLength(total + 1);
    });

    it('respeta los filtros aplicados y los describe en la hoja Contexto', async () => {
      const filters = defaultFilters({ status: 'INACTIVE' });
      const expected = (await repo.search(filters, { page: 1, pageSize: 100 })).total;
      const file = await repo.exportAll(filters);
      const files = unzipSync(new Uint8Array(await file.blob.arrayBuffer()));
      expect(
        strFromU8(files['xl/worksheets/sheet1.xml'] ?? new Uint8Array()).match(/<row /g),
      ).toHaveLength(expected + 1);
      expect(strFromU8(files['xl/worksheets/sheet2.xml'] ?? new Uint8Array())).toContain(
        '>Inactivo<',
      );
    });
  });
});
