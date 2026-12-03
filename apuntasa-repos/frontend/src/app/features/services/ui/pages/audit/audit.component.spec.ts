import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Viewport } from '../../../../../core/layout/viewport';
import { ServicesRepositoryPort } from '../../../domain/ports/services.repository.port';
import { SERVICES_MESSAGES as MSG } from '../../../domain/services.messages';
import { SERVICES_PROVIDERS } from '../../../infrastructure/providers';
import { anEntry, FakeServicesRepository } from '../../../testing/fixtures';
import { AuditComponent } from './audit.component';

describe('AuditComponent', () => {
  let repo: FakeServicesRepository;
  let fixture: ComponentFixture<AuditComponent>;
  const compact = signal(false);
  const el = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const all = <T extends HTMLElement = HTMLElement>(s: string): T[] =>
    Array.from(el().querySelectorAll<T>(s));
  const button = (text: string): HTMLButtonElement =>
    all<HTMLButtonElement>('button').find(
      (b) => b.textContent?.trim() === text,
    ) as HTMLButtonElement;
  const settle = async (check: () => void): Promise<void> => {
    await vi.waitFor(() => {
      fixture.detectChanges();
      check();
    });
  };
  const type = (selector: string, value: string): void => {
    const input = el().querySelector<HTMLInputElement>(selector) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };

  beforeEach(async () => {
    repo = new FakeServicesRepository();
    repo.audit = [
      anEntry({ id: 'a1', actor: 'Karem Dextre', timestamp: '2026-09-02 10:15' }),
      anEntry({
        id: 'a2',
        actor: 'Sergio R.',
        timestamp: '2026-08-01 09:00',
        action: 'Actualización de estructura',
        events: [
          {
            entity: 'BUSINESS',
            objectId: 'neg-3',
            objectName: 'Congelado',
            field: 'Estado',
            previous: 'Activo',
            next: 'Inactivo',
          },
          {
            entity: 'PROCESS',
            objectId: 'pro-1',
            objectName: 'Secado',
            field: 'Nombre',
            previous: 'Sec',
            next: 'Secado',
          },
        ],
      }),
    ];
    compact.set(false);
    await TestBed.configureTestingModule({
      imports: [AuditComponent],
      providers: [
        ...SERVICES_PROVIDERS,
        { provide: ServicesRepositoryPort, useValue: repo },
        { provide: Viewport, useValue: { compact } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AuditComponent);
    fixture.detectChanges();
    await settle(() => expect(all('tbody tr')).toHaveLength(2));
  });

  it('muestra Fecha/Hora, Usuario, Acción realizada y Detalle', () => {
    expect(all('thead th').map((h) => h.textContent?.trim())).toEqual([
      'Fecha / Hora',
      'Usuario',
      'Acción realizada',
      'Detalle',
    ]);
    const first = all('tbody tr')[0]?.textContent ?? '';
    expect(first).toContain('02/09/2026 10:15');
    expect(first).toContain('Karem Dextre');
    expect(first).toContain('Cambio de nombre');
    expect(el().textContent).toContain('2 operaciones');
  });

  it('una operación con varios eventos indica cuántos más trae', () => {
    expect(all('tbody tr')[1]?.textContent).toContain('Congelado · Estado (+1)');
  });

  it('filtra por actor al pulsar Buscar o Enter', async () => {
    type('#audit-actor', 'sergio');
    expect(repo.auditSearches).toHaveLength(1);
    button('Buscar').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(1));
    expect(all('tbody tr')[0]?.textContent).toContain('Sergio R.');
  });

  it('filtra por entidad', async () => {
    const select = el().querySelector<HTMLSelectElement>('#audit-entity') as HTMLSelectElement;
    select.value = 'BUSINESS';
    select.dispatchEvent(new Event('change'));
    button('Buscar').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(1));
  });

  it('sin evidencia muestra MSG-047', async () => {
    type('#audit-actor', 'nadie');
    button('Buscar').click();
    await settle(() => expect(el().textContent).toContain(MSG.auditNoMatches));
  });

  it('Limpiar filtros vuelve a todo', async () => {
    type('#audit-actor', 'sergio');
    button('Buscar').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(1));
    button('Limpiar filtros').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(2));
  });

  it('el detalle muestra valores anteriores y nuevos con el título MSG-048 y no edita nada', async () => {
    all<HTMLButtonElement>('button')
      .filter((b) => b.textContent?.trim() === 'Ver detalle')[1]
      ?.click();
    await settle(() =>
      expect(el().querySelector('.modal-title')?.textContent).toBe(MSG.auditDetailTitle),
    );
    const rows = all('.events tbody tr').map((r) =>
      Array.from(r.querySelectorAll('td')).map((c) => c.textContent?.replace(/\s+/g, ' ').trim()),
    );
    expect(rows).toEqual([
      ['Negocio', 'Congelado (neg-3)', 'Estado', 'Activo', 'Inactivo'],
      ['Proceso', 'Secado (pro-1)', 'Nombre', 'Sec', 'Secado'],
    ]);
    expect(el().querySelectorAll('.modal-panel input, .modal-panel textarea')).toHaveLength(0);
    button('Cerrar').click();
    await settle(() => expect(el().querySelector('.modal-title')).toBeNull());
    expect(repo.auditSearches).toHaveLength(1);
  });

  it('un rango de fechas invertido se señala bajo la fecha y no consulta', async () => {
    const [from, to] = all<HTMLInputElement>('app-date-field input');
    from!.value = '2026-09-05';
    from!.dispatchEvent(new Event('change'));
    to!.value = '2026-09-01';
    to!.dispatchEvent(new Event('change'));
    button('Buscar').click();
    await settle(() => expect(el().textContent).toContain(MSG.dateRange));
    expect(repo.auditSearches).toHaveLength(1);
  });

  it('una falla muestra el error con Reintentar y no «sin evidencia»', async () => {
    repo.failAudit = true;
    button('Buscar').click();
    await settle(() => expect(el().textContent).toContain(MSG.auditFailed));
    expect(el().textContent).not.toContain(MSG.auditNoMatches);
    repo.failAudit = false;
    button('Reintentar').click();
    await settle(() => expect(all('tbody tr')).toHaveLength(2));
  });

  it('en pantalla compacta muestra tarjetas', async () => {
    compact.set(true);
    fixture.detectChanges();
    await settle(() => expect(all('.entry-card')).toHaveLength(2));
  });
});
