import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OPENING_HOURS } from '../core/data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <p class="footer-title">Tavola</p>
          <p>Saisonale Küche in Saarbrücken, Trier und Kaiserslautern.</p>
          <p class="muted small">Fiktives Restaurant – Portfolio-Projekt mit Angular 22 und Supabase.</p>
        </div>
        <div>
          <p class="footer-title">Öffnungszeiten</p>
          <dl>
            @for (o of hours; track o.days) {
              <div><dt>{{ o.days }}</dt><dd>{{ o.hours }}</dd></div>
            }
          </dl>
        </div>
        <nav aria-label="Fußzeile">
          <p class="footer-title">Links</p>
          <ul>
            <li><a routerLink="/speisekarte">Speisekarte</a></li>
            <li><a routerLink="/reservieren">Reservieren</a></li>
            <li><a href="https://github.com/barry156/restaurant-design">Quellcode auf GitHub</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  `,
  styles: `
    .footer { margin-top: 5rem; background: var(--dark); color: #e9e2d8; padding: 3rem 0; }
    .footer-grid { display: grid; gap: 2rem; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
    .footer-title { font-family: var(--font-serif); font-size: 1.15rem; color: #fff; margin-bottom: .75rem; }
    a { color: #e9e2d8; }
    a:hover { color: #fff; }
    ul { list-style: none; padding: 0; display: grid; gap: .4rem; }
    dl div { margin-bottom: .5rem; }
    dt { font-weight: 600; color: #fff; }
    .muted { color: #b9ad9d; }
    .small { font-size: .85rem; margin-top: .75rem; }
  `,
})
export class FooterComponent {
  protected readonly hours = OPENING_HOURS;
}
