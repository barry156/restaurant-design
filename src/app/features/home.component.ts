import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DISHES, LOCATIONS } from '../core/data';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <div class="container hero-inner">
        <p class="eyebrow">Saisonal · Regional · Seit 2004</p>
        <h1>Gutes Essen braucht Zeit.<br />Ihren Tisch nicht.</h1>
        <p class="lead">Mediterrane Küche mit Zutaten aus der Region – in Saarbrücken, Trier und Kaiserslautern. Reservieren Sie online in einer Minute.</p>
        <div class="actions">
          <a routerLink="/reservieren" class="btn btn-primary">Tisch reservieren</a>
          <a routerLink="/speisekarte" class="btn btn-outline light">Speisekarte</a>
        </div>
      </div>
    </section>

    <section class="section container" aria-labelledby="empfehlungen">
      <div class="section-head">
        <h2 id="empfehlungen">Empfehlungen der Küche</h2>
        <a routerLink="/speisekarte">Ganze Speisekarte →</a>
      </div>
      <ul class="grid">
        @for (dish of highlights; track dish.id) {
          <li class="card dish">
            <img [src]="dish.image" alt="" loading="lazy" width="600" height="400" />
            <div class="dish-body">
              <h3>{{ dish.name }}</h3>
              <p class="muted">{{ dish.description }}</p>
              <p class="price">{{ dish.price | currency: 'EUR' }}</p>
            </div>
          </li>
        }
      </ul>
    </section>

    <section class="section band" aria-labelledby="standorte">
      <div class="container">
        <div class="section-head">
          <h2 id="standorte">Drei Standorte</h2>
          <a routerLink="/standorte">Alle Standorte →</a>
        </div>
        <ul class="grid">
          @for (loc of locations; track loc.id) {
            <li class="card loc">
              <img [src]="loc.image" alt="" loading="lazy" width="600" height="400" />
              <div class="dish-body">
                <h3>{{ loc.name }}</h3>
                <p class="muted">{{ loc.address }}</p>
                <a [routerLink]="['/reservieren']" [queryParams]="{ standort: loc.id }">In {{ loc.name }} reservieren</a>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .hero { position: relative; color: #fff; background: linear-gradient(rgb(31 22 17 / .62), rgb(31 22 17 / .62)), url('https://images.pexels.com/photos/30479386/pexels-photo-30479386.jpeg?auto=compress&cs=tinysrgb&w=1600') center/cover; }
    .hero-inner { padding-block: clamp(5rem, 12vw, 9rem); max-width: 760px; margin-left: max(1.25rem, calc((100% - 1180px) / 2)); }
    .eyebrow { text-transform: uppercase; letter-spacing: .14em; font-size: .85rem; color: #fcd9b6; }
    h1 { font-size: clamp(2.3rem, 5.5vw, 4rem); margin-block: .75rem 1.25rem; }
    .lead { font-size: 1.15rem; max-width: 560px; color: #f3ece4; }
    .actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2rem; }
    .btn-outline.light { color: #fff; }
    .btn-outline.light:hover { background: rgb(255 255 255 / .12); }
    .section-head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; margin-bottom: 1.75rem; flex-wrap: wrap; }
    h2 { font-size: clamp(1.6rem, 3vw, 2.2rem); }
    .grid { list-style: none; padding: 0; display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
    .card { overflow: hidden; display: flex; flex-direction: column; }
    .card img { aspect-ratio: 3 / 2; object-fit: cover; width: 100%; height: auto; }
    .dish-body { padding: 1.25rem; display: grid; gap: .4rem; }
    .price { font-weight: 700; color: var(--primary); font-size: 1.1rem; }
    .band { background: var(--accent); }
  `,
})
export class HomeComponent {
  protected readonly highlights = [DISHES[0], DISHES[3], DISHES[7]];
  protected readonly locations = LOCATIONS;
}
