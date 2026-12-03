import { TestBed } from '@angular/core/testing';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ServicesRepositoryPort } from '../../domain/ports/services.repository.port';
import { EMPTY_AUDIT_FILTERS } from '../../domain/rules/audit.rules';
import { SERVICES_MESSAGES as MSG } from '../../domain/services.messages';
import { anEntry, FakeServicesRepository } from '../../testing/fixtures';
import { LoadCatalogOptionsUseCase, SearchCatalogUseCase } from '../use-cases/catalog-use-cases';
import { SearchAuditUseCase } from '../use-cases/search-audit.use-case';
import { AuditFacade } from './audit.facade';
import { CatalogFacade } from './catalog.facade';

describe('CatalogFacade', () => {
  let repo: FakeServicesRepository;
  let facade: CatalogFacade;

  beforeEach(() => {
    repo = new FakeServicesRepository();
    TestBed.configureTestingModule({
      providers: [
        { provide: ServicesRepositoryPort, useValue: repo },
        LoadCatalogOptionsUseCase,
        SearchCatalogUseCase,
        CatalogFacade,
      ],
    });
    facade = TestBed.inject(CatalogFacade);
  });

  it('al abrir carga las opciones y todas las relaciones, sin filtros', async () => {
    await facade.init();
    expect(facade.state()).toBe('ready');
    expect(facade.resultState()).toBe('data');
    expect(facade.total()).toBe(3);
    expect(facade.options()?.formTypes.map((t) => t.label)).toEqual(['CTP', 'CTQ']);
    expect(facade.hasFilters()).toBe(false);
  });

  it('si fallan las opciones queda en error', async () => {
    repo.failCatalog = true;
    await facade.init();
    expect(facade.state()).toBe('error');
    expect(facade.message()).toBe(MSG.catalogFailed);
  });

  it('cada cambio de filtro consulta de nuevo desde la página 1', async () => {
    await facade.init();
    await facade.setFilter('businessIds', ['neg-1', 'neg-2']);
    expect(facade.total()).toBe(2);
    expect(repo.catalogSearches.at(-1)).toMatchObject({ request: { page: 1 } });
    expect(facade.hasFilters()).toBe(true);
  });

  it('sin coincidencias el estado es vacío y se conservan los filtros (MSG-007)', async () => {
    await facade.init();
    await facade.setFilter('businessIds', ['neg-3']);
    await facade.setFilter('formTypeIds', ['CTP']);
    expect(facade.resultState()).toBe('empty');
    expect(facade.filters().businessIds).toEqual(['neg-3']);
  });

  it('Limpiar filtros elimina las cinco selecciones (CA-008)', async () => {
    await facade.init();
    await facade.setFilter('businessIds', ['neg-1']);
    await facade.setFilter('equipmentIds', ['equ-1']);
    await facade.clear();
    expect(facade.hasFilters()).toBe(false);
    expect(facade.total()).toBe(3);
  });

  it('una falla de consulta no es «sin coincidencias» y reintenta con los filtros conservados (CA-004)', async () => {
    await facade.init();
    await facade.setFilter('businessIds', ['neg-1']);
    repo.failCatalog = true;
    await facade.setFilter('formTypeIds', ['CTP']);
    expect(facade.resultState()).toBe('error');
    expect(facade.message()).toBe(MSG.catalogFailed);
    repo.failCatalog = false;
    await facade.retry();
    expect(facade.resultState()).toBe('data');
    expect(repo.catalogSearches.at(-1)?.filters).toMatchObject({
      businessIds: ['neg-1'],
      formTypeIds: ['CTP'],
    });
  });

  it('pagina en el servidor y cambiar el tamaño vuelve a la página 1', async () => {
    await facade.init();
    await facade.changePageSize(2);
    expect(facade.rows()).toHaveLength(2);
    await facade.changePage(2);
    expect(facade.page()).toBe(2);
    expect(facade.rows()).toHaveLength(1);
    await facade.changePageSize(10);
    expect(facade.page()).toBe(1);
  });

  it('una respuesta tardía de una consulta anterior no pisa a la nueva', async () => {
    await facade.init();
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => (release = resolve));
    const original = repo.searchCatalog.bind(repo);
    repo.searchCatalog = async (f, r) => {
      if (f.businessIds.includes('neg-1')) await gate;
      return original(f, r);
    };
    const slow = facade.setFilter('businessIds', ['neg-1']);
    await facade.setFilter('businessIds', ['neg-2']);
    release();
    await slow;
    expect(facade.total()).toBe(1);
    expect(facade.rows()[0]?.business.label).toBe('Omega');
  });
});

describe('AuditFacade', () => {
  let repo: FakeServicesRepository;
  let facade: AuditFacade;

  beforeEach(() => {
    repo = new FakeServicesRepository();
    repo.audit = [
      anEntry({ id: 'a1', actor: 'Karem Dextre', timestamp: '2026-09-02 10:00' }),
      anEntry({ id: 'a2', actor: 'Sergio R.', timestamp: '2026-08-01 09:00' }),
    ];
    TestBed.configureTestingModule({
      providers: [
        { provide: ServicesRepositoryPort, useValue: repo },
        SearchAuditUseCase,
        AuditFacade,
      ],
    });
    facade = TestBed.inject(AuditFacade);
  });

  it('al abrir muestra la evidencia sin filtros', async () => {
    await facade.init();
    expect(facade.resultState()).toBe('data');
    expect(facade.total()).toBe(2);
  });

  it('editar un filtro no consulta; Buscar sí y vuelve a la página 1', async () => {
    await facade.init();
    facade.setFilter('actor', 'sergio');
    expect(repo.auditSearches).toHaveLength(1);
    await facade.search();
    expect(facade.total()).toBe(1);
    expect(facade.entries()[0]?.id).toBe('a2');
  });

  it('sin evidencia muestra el estado vacío (MSG-047)', async () => {
    await facade.init();
    facade.setFilter('actor', 'nadie');
    await facade.search();
    expect(facade.resultState()).toBe('empty');
  });

  it('un rango de fechas invertido no consulta y se señala bajo la fecha', async () => {
    await facade.init();
    facade.setFilter('dateFrom', '2026-09-05');
    facade.setFilter('dateTo', '2026-09-01');
    await facade.search();
    expect(facade.dateError()).toBe(MSG.dateRange);
    expect(repo.auditSearches).toHaveLength(1);
    facade.setFilter('dateTo', '2026-09-30');
    expect(facade.dateError()).toBeNull();
  });

  it('Limpiar filtros restablece y consulta', async () => {
    await facade.init();
    facade.setFilter('actor', 'sergio');
    await facade.search();
    await facade.clear();
    expect(facade.filters()).toEqual(EMPTY_AUDIT_FILTERS);
    expect(facade.total()).toBe(2);
  });

  it('paginar usa el criterio aplicado, no el que se está editando', async () => {
    await facade.init();
    facade.setFilter('actor', 'sergio');
    await facade.changePage(1);
    expect(repo.auditSearches.at(-1)?.filters.actor).toBe('');
  });

  it('una falla es un error con reintento, no «sin evidencia»', async () => {
    repo.failAudit = true;
    await facade.init();
    expect(facade.resultState()).toBe('error');
    expect(facade.message()).toBe(MSG.auditFailed);
    repo.failAudit = false;
    await facade.retry();
    expect(facade.resultState()).toBe('data');
  });

  it('sin AUDITORIA_CONSULTAR no lee la evidencia (MSG-003)', async () => {
    TestBed.inject(CurrentUserStore).setRole('EDITOR');
    await facade.init();
    expect(facade.message()).toBe(MSG.noPermission);
    expect(repo.auditSearches).toHaveLength(0);
  });

  it('abrir y cerrar el detalle no consulta ni modifica', async () => {
    await facade.init();
    const entry = facade.entries()[0]!;
    facade.openDetail(entry);
    expect(facade.detail()).toBe(entry);
    facade.closeDetail();
    expect(facade.detail()).toBeNull();
    expect(repo.auditSearches).toHaveLength(1);
  });
});
