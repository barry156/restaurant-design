import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LOCATIONS, OPENING_HOURS } from '../core/data';

@Component({
  selector: 'app-locations',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <header class="page-header">
        <h1>Unsere Standorte</h1>
        <p>An allen drei Standorten gelten die gleichen Öffnungszeiten.</p>
      </header>
      <ul class="list">
        @for (loc of locations; track loc.id) {
          <li class="card loc">
            <img [src]="loc.image" alt="" loading="lazy" width="800" height="533" />
            <div class="body">
              <h2>{{ loc.name }}</h2>
              <p>{{ loc.address }}</p>
              <p class="muted">{{ loc.seats }} Plätze</p>
              <dl>
                @for (o of hours; track o.days) {
                  <div><dt>{{ o.days }}</dt><dd>{{ o.hours }}</dd></div>
                }
              </dl>
              <a class="btn btn-primary" [routerLink]="['/reservieren']" [queryParams]="{ standort: loc.id }">In {{ loc.name }} reservieren</a>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    .list { list-style: none; padding: 0; display: grid; gap: 2rem; }
    .loc { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); overflow: hidden; }
    .loc img { width: 100%; height: 100%; min-height: 260px; object-fit: cover; }
    .body { padding: 2rem; display: grid; gap: .6rem; align-content: start; }
    h2 { font-size: 1.8rem; }
    dl { display: grid; gap: .35rem; margin-block: .5rem 1rem; }
    dl div { display: flex; justify-content: space-between; gap: 1rem; border-bottom: 1px dashed var(--border); padding-bottom: .35rem; }
    dt { font-weight: 600; }
    .btn { justify-self: start; }
    @media (max-width: 760px) { .loc { grid-template-columns: 1fr; } .loc img { min-height: 200px; } }
  `,
})
export class LocationsComponent {
  protected readonly locations = LOCATIONS;
  protected readonly hours = OPENING_HOURS;
}
