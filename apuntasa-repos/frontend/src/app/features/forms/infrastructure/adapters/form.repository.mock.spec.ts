import { TestBed } from '@angular/core/testing';
import { strFromU8, unzipSync } from 'fflate';
import { Clock } from '../../../../core/time/clock';
import { FixedClock } from '../../../../core/time/fixed-clock.testing';
import {
  FormError,
  type FormDefinitionInput,
  type FormSummary,
  type QuestionInput,
} from '../../domain/models/form.model';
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

  describe('guardado de definiciones', () => {
    const question = (overrides: Partial<QuestionInput> = {}): QuestionInput => ({
      id: null,
      text: 'Temperatura',
      kind: 'NUMERIC',
      required: true,
      unit: '°C',
      decimals: 1,
      value: { min: 0, max: 100 },
      spec: null,
      options: [],
      overrides: [],
      ...overrides,
    });
    let seq = 0;
    const equipmentId = async (process: string, equipment: string): Promise<string> => {
      const catalog = await repo.getEditorCatalog();
      const found = catalog.equipment.find(
        (e) => e.process.label === process && e.equipment.label === equipment,
      );
      if (!found) throw new Error(`Sin Equipo ${equipment}`);
      return found.equipment.id;
    };
    const input = async (
      overrides: Partial<FormDefinitionInput> = {},
    ): Promise<FormDefinitionInput> => ({
      id: null,
      operationId: `op-${++seq}`,
      name: 'Formulario nuevo',
      equipmentId: await equipmentId('Descarga', 'Tolva 01'),
      formTypeId: 'CTP',
      siteIds: ['pisco'],
      questions: [question()],
      ...overrides,
    });

    it('el catálogo ofrece Equipos, Sedes por Negocio, Tipos y Unidades', async () => {
      const catalog = await repo.getEditorCatalog();
      expect(catalog.sitesByBusiness['hyap']?.map((s) => s.label)).toEqual([
        'Callao',
        'Chimbote',
        'Pisco',
        'Supe',
      ]);
      expect(catalog.sitesByBusiness['omega']?.map((s) => s.label)).toEqual(['Pucusana']);
      expect(catalog.formTypes.map((t) => t.label)).toEqual([
        'CTP',
        'CTQ',
        'Pruebas',
        'Reg. PROD.',
      ]);
      expect(catalog.units.map((u) => u.symbol)).toContain('°C');
    });

    it('crea un Formulario ACTIVO con ID propio, Equipo, Sedes y Preguntas con ID interno', async () => {
      const result = await repo.saveForm(await input());
      expect(result.status).toBe('OK');
      if (result.status !== 'OK') return;
      expect(result.form).toMatchObject({
        name: 'Formulario nuevo',
        status: 'ACTIVE',
        hasResults: false,
        updatedAt: '2026-09-08',
      });
      expect(result.form.business.label).toBe('HyAP');
      expect(result.form.sites.map((s) => s.label)).toEqual(['Pisco']);
      expect(result.form.questions[0]?.id).toBeTruthy();
      expect((await repo.getDetail(result.form.id)).name).toBe('Formulario nuevo');
    });

    it('el Formulario nuevo aparece en el inventario y en los filtros de su Sede', async () => {
      const equipment = await equipmentId('Descarga', 'Tolva 01');
      await repo.saveForm(await input({ siteIds: ['supe'] }));
      const { rows } = await repo.search(defaultFilters({ name: 'Formulario nuevo' }), {
        page: 1,
        pageSize: 10,
      });
      expect(rows).toHaveLength(1);
      const contexts = await repo.getFilterContexts();
      expect(contexts.some((c) => c.site.id === 'supe' && c.equipment.id === equipment)).toBe(true);
    });

    it('reintentar la misma operación no crea otra identidad (FE-06)', async () => {
      const first = await input();
      const a = await repo.saveForm(first);
      const b = await repo.saveForm(first);
      expect(a.status === 'OK' && b.status === 'OK' && a.form.id === b.form.id).toBe(true);
      const { total } = await repo.search(defaultFilters({ name: 'Formulario nuevo' }), {
        page: 1,
        pageSize: 10,
      });
      expect(total).toBe(1);
      expect((await repo.findSavedByOperation(first.operationId))?.id).toBe(
        a.status === 'OK' ? a.form.id : '',
      );
      expect(await repo.findSavedByOperation('desconocida')).toBeNull();
    });

    it('edita conservando identidad y asignando ID interno solo a lo nuevo', async () => {
      const summary = await find('Control Omega');
      const before = await repo.getDetail(summary.id);
      const kept = before.questions[0]!;
      const result = await repo.saveForm(
        await input({
          id: summary.id,
          name: 'Control Omega v2',
          equipmentId: before.equipment.id,
          siteIds: ['pucusana'],
          questions: [
            question({ id: kept.id, text: kept.text, unit: kept.unit }),
            question({ text: 'Nueva' }),
          ],
        }),
      );
      expect(result.status).toBe('OK');
      if (result.status !== 'OK') return;
      expect(result.form.id).toBe(summary.id);
      expect(result.form.questions[0]?.id).toBe(kept.id);
      expect(result.form.questions[1]?.id).not.toBe(kept.id);
      expect(result.form.questions.map((q) => q.order)).toEqual([1, 2]);
      expect((await find('Control Omega v2')).id).toBe(summary.id);
    });

    it('rechaza la superposición con otro ACTIVO del mismo Equipo, Tipo y Sede (MSG-015)', async () => {
      const result = await repo.saveForm(
        await input({
          equipmentId: await equipmentId('Secado', 'Secador 01'),
          siteIds: ['callao'],
        }),
      );
      expect(result.status).toBe('OVERLAP');
      if (result.status === 'OVERLAP') {
        expect(result.other.name).toBe('Control de Temperatura Secado');
        expect(result.sites.map((s) => s.label)).toEqual(['Callao']);
      }
    });

    it('admite Sedes disjuntas con nombres distintos (CA-025)', async () => {
      const result = await repo.saveForm(
        await input({
          equipmentId: await equipmentId('Secado', 'Secador 01'),
          siteIds: ['supe'],
        }),
      );
      expect(result.status).toBe('OK');
    });

    it('rechaza el mismo Nombre para un mismo Equipo y Tipo aunque las Sedes sean disjuntas (MSG-005)', async () => {
      const result = await repo.saveForm(
        await input({
          name: 'control de temperatura secado',
          equipmentId: await equipmentId('Secado', 'Secador 01'),
          siteIds: ['supe'],
        }),
      );
      expect(result.status).toBe('DUPLICATE_NAME');
    });

    it('rechaza un Formulario activo sin Pregunta que admita Respuesta (MSG-080)', async () => {
      const result = await repo.saveForm(
        await input({ questions: [question({ kind: 'TITLE', unit: null, value: null })] }),
      );
      expect(result.status).toBe('INVALID_STRUCTURE');
    });

    it('una Pregunta oculta en una Sede no cuenta para esa Sede (RN-045)', async () => {
      const result = await repo.saveForm(
        await input({
          siteIds: ['pisco', 'supe'],
          questions: [question({ overrides: [{ siteId: 'supe', hidden: true, spec: null }] })],
        }),
      );
      expect(result.status).toBe('INVALID_STRUCTURE');
    });

    it('no acepta Sedes de otro Negocio ni Equipos inexistentes', async () => {
      await expect(repo.saveForm(await input({ siteIds: ['pucusana'] }))).rejects.toBeInstanceOf(
        FormError,
      );
      await expect(repo.saveForm(await input({ equipmentId: 'no-existe' }))).rejects.toBeInstanceOf(
        FormError,
      );
    });

    it('un Formulario inexistente es NOT_FOUND', async () => {
      await expect(repo.saveForm(await input({ id: 'zzz' }))).rejects.toMatchObject({
        kind: 'NOT_FOUND',
      });
    });

    describe('con Resultados', () => {
      const edit = async (change: (d: FormDefinitionInput) => FormDefinitionInput) => {
        const summary = await find('Calidad de Queque');
        const detail = await repo.getDetail(summary.id);
        const base: FormDefinitionInput = {
          id: detail.id,
          operationId: `op-${++seq}`,
          name: detail.name,
          equipmentId: detail.equipment.id,
          formTypeId: detail.formType.id,
          siteIds: detail.sites.map((s) => s.id),
          questions: detail.questions.map((q) => ({
            id: q.id,
            text: q.text,
            kind: q.kind,
            required: q.required,
            unit: q.unit,
            decimals: q.decimals,
            value: q.value,
            spec: q.spec,
            options: q.options.map((o) => ({ id: o.id, label: o.label })),
            overrides: q.overrides,
          })),
        };
        return repo.saveForm(change(base));
      };

      it('el Equipo no cambia (MSG-082)', async () => {
        const result = await edit((d) => ({ ...d, equipmentId: 'otro' }));
        expect(result.status).toBe('EQUIPMENT_LOCKED');
      });

      it('el Tipo no cambia (MSG-010)', async () => {
        expect((await edit((d) => ({ ...d, formTypeId: 'CTP' }))).status).toBe('LOCKED');
      });

      it('una Pregunta con Respuestas no se elimina (MSG-064)', async () => {
        const result = await edit((d) => ({ ...d, questions: d.questions.slice(1) }));
        expect(result).toEqual({ status: 'RESPONSES', element: 'QUESTION' });
      });

      it('la Unidad de una Pregunta con Respuestas no cambia (CA-020)', async () => {
        const result = await edit((d) => ({
          ...d,
          questions: d.questions.map((q, i) => (i === 0 ? { ...q, unit: 'kg' } : q)),
        }));
        expect(result.status).toBe('LOCKED');
      });

      it('el nombre, el orden y los rangos sí cambian (CA-005, CA-045)', async () => {
        const result = await edit((d) => ({
          ...d,
          name: 'Calidad de Queque 2',
          questions: [...d.questions]
            .reverse()
            .map((q, i) => (i === 0 ? { ...q, value: { min: 0, max: 99 } } : q)),
        }));
        expect(result.status).toBe('OK');
        if (result.status === 'OK') {
          expect(result.form.hasResults).toBe(true);
          expect(result.form.questions[0]?.value).toEqual({ min: 0, max: 99 });
          expect(result.form.questions).toHaveLength(6);
        }
      });
    });
  });
});
