import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LOCATIONS } from '../core/data';
import { Reservation } from '../core/models';
import { canCancel, parseLocalDate } from '../core/reservation-rules';
import { ReservationService } from '../core/reservation.service';

const startOf = (r: Reservation) => {
  const d = parseLocalDate(r.date)!;
  const [h, m] = r.time.split(':').map(Number);
  d.setHours(h, m);
  return d.getTime();
};

@Component({
  selector: 'app-my-reservations',
  imports: [RouterLink, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container narrow">
      <header class="page-header">
        <h1>Meine Reservierungen</h1>
      </header>

      @if (error()) { <p class="alert alert-error" role="alert">{{ error() }}</p> }
      @if (message()) { <p class="alert alert-success" role="status">{{ message() }}</p> }

      @if (loading()) {
        <p class="muted" aria-busy="true">Wird geladen …</p>
      } @else if (!upcoming().length && !past().length) {
        <div class="card empty">
          <p>Sie haben noch keine Reservierungen.</p>
          <a routerLink="/reservieren" class="btn btn-primary">Tisch reservieren</a>
        </div>
      } @else {
        <section aria-labelledby="kommend">
          <h2 id="kommend">Kommende</h2>
          @if (!upcoming().length) { <p class="muted">Keine kommenden Reservierungen.</p> }
          <ul class="list">
            @for (r of upcoming(); track r.id) {
              <li class="card item">
                <div>
                  <p class="when">{{ r.date | date: 'EEEE, d. MMMM y' }} · {{ r.time }} Uhr</p>
                  <p>{{ locationName(r.locationId) }} · {{ r.guests }} {{ r.guests === 1 ? 'Person' : 'Personen' }}</p>
                </div>
                @if (r.status === 'cancelled') {
                  <span class="badge">Storniert</span>
                } @else if (cancellable(r)) {
                  <button type="button" class="btn btn-outline btn-sm" [disabled]="busy() === r.id" (click)="cancel(r)">
                    {{ busy() === r.id ? 'Wird storniert …' : 'Stornieren' }}
                  </button>
                } @else {
                  <span class="badge">Bestätigt</span>
                }
              </li>
            }
          </ul>
        </section>
        @if (past().length) {
          <section aria-labelledby="vergangen" class="past">
            <h2 id="vergangen">Vergangene</h2>
            <ul class="list">
              @for (r of past(); track r.id) {
                <li class="card item muted">
                  <p>{{ r.date | date: 'd. MMMM y' }} · {{ r.time }} Uhr · {{ locationName(r.locationId) }}</p>
                  @if (r.status === 'cancelled') { <span class="badge">Storniert</span> }
                </li>
              }
            </ul>
          </section>
        }
      }
    </div>
  `,
  styles: `
    .narrow { max-width: 780px; }
    h2 { font-size: 1.3rem; margin-bottom: 1rem; }
    .list { list-style: none; padding: 0; display: grid; gap: .75rem; }
    .item { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 1.1rem 1.35rem; flex-wrap: wrap; }
    .when { font-weight: 700; }
    .badge { font-size: .85rem; padding: .2rem .7rem; border-radius: 999px; background: var(--accent); color: #7c2d12; }
    .empty { padding: 2.5rem; text-align: center; display: grid; gap: 1rem; justify-items: center; }
    .past { margin-top: 2.5rem; }
    .alert { margin-bottom: 1rem; }
  `,
})
export class MyReservationsComponent {
  private readonly service = inject(ReservationService);

  protected readonly all = signal<Reservation[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly message = signal<string | null>(null);
  protected readonly busy = signal<string | null>(null);

  protected readonly upcoming = computed(() => this.all().filter((r) => startOf(r) >= Date.now()).sort((a, b) => startOf(a) - startOf(b)));
  protected readonly past = computed(() => this.all().filter((r) => startOf(r) < Date.now()).sort((a, b) => startOf(b) - startOf(a)));

  constructor() {
    this.load();
  }

  protected cancellable(r: Reservation) {
    return canCancel(r.date, r.time);
  }

  protected locationName(id: Reservation['locationId']) {
    return LOCATIONS.find((l) => l.id === id)?.name ?? id;
  }

  protected async cancel(r: Reservation) {
    this.busy.set(r.id);
    this.error.set(null);
    try {
      await this.service.cancel(r.id);
      this.message.set('Die Reservierung wurde storniert.');
      await this.load();
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Stornierung fehlgeschlagen.');
    } finally {
      this.busy.set(null);
    }
  }

  private async load() {
    try {
      this.all.set(await this.service.listMine());
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Reservierungen konnten nicht geladen werden.');
    } finally {
      this.loading.set(false);
    }
  }
}
