import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'open.set(false)' },
  template: `
    <header class="header">
      <div class="container header-inner">
        <a routerLink="/" class="logo" (click)="open.set(false)">Tavola</a>

        <button
          type="button"
          class="menu-toggle"
          [attr.aria-expanded]="open()"
          aria-controls="hauptnavigation"
          (click)="open.set(!open())"
        >
          <span class="sr-only">Menü</span>
          <span aria-hidden="true">{{ open() ? '✕' : '☰' }}</span>
        </button>

        <nav id="hauptnavigation" aria-label="Hauptnavigation" [class.open]="open()">
          @for (link of links; track link.path) {
            <a [routerLink]="link.path" routerLinkActive="active" ariaCurrentWhenActive="page" (click)="open.set(false)">{{ link.label }}</a>
          }
          @if (auth.available) {
            @if (auth.isLoggedIn()) {
              <a routerLink="/meine-reservierungen" routerLinkActive="active" ariaCurrentWhenActive="page" (click)="open.set(false)">Meine Reservierungen</a>
              <button type="button" class="link-button" (click)="signOut()">Abmelden</button>
            } @else {
              <a routerLink="/anmelden" routerLinkActive="active" (click)="open.set(false)">Anmelden</a>
            }
          } @else {
            <a routerLink="/meine-reservierungen" routerLinkActive="active" ariaCurrentWhenActive="page" (click)="open.set(false)">Meine Reservierungen</a>
          }
          <a routerLink="/reservieren" class="btn btn-primary btn-sm" (click)="open.set(false)">Tisch reservieren</a>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .header { position: sticky; top: 0; z-index: 50; background: color-mix(in srgb, var(--surface) 92%, transparent); backdrop-filter: blur(8px); border-bottom: 1px solid var(--border); }
    .header-inner { display: flex; align-items: center; justify-content: space-between; height: 4.25rem; }
    .logo { font-family: var(--font-serif); font-size: 1.6rem; font-weight: 700; color: var(--primary); text-decoration: none; letter-spacing: .02em; }
    nav { display: flex; align-items: center; gap: 1.5rem; }
    nav a:not(.btn), .link-button { color: var(--text); text-decoration: none; font-weight: 500; padding: .25rem 0; border-bottom: 2px solid transparent; }
    nav a.active { color: var(--primary); border-bottom-color: var(--primary); }
    nav a:not(.btn):hover, .link-button:hover { color: var(--primary); }
    .link-button { background: none; border: 0; font: inherit; cursor: pointer; }
    .menu-toggle { display: none; background: none; border: 1px solid var(--border); border-radius: .5rem; font-size: 1.25rem; width: 2.75rem; height: 2.75rem; cursor: pointer; color: var(--text); }
    @media (max-width: 900px) {
      .menu-toggle { display: inline-flex; align-items: center; justify-content: center; }
      nav { display: none; position: absolute; inset: 4.25rem 0 auto 0; flex-direction: column; align-items: stretch; gap: 0; background: var(--surface); border-bottom: 1px solid var(--border); padding: .5rem 1.25rem 1.25rem; box-shadow: var(--shadow); }
      nav.open { display: flex; }
      nav a:not(.btn), .link-button { padding: .85rem 0; border-bottom: 1px solid var(--border); text-align: left; }
      nav .btn { margin-top: 1rem; }
    }
  `,
})
export class HeaderComponent {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly open = signal(false);
  protected readonly links = [
    { path: '/speisekarte', label: 'Speisekarte' },
    { path: '/standorte', label: 'Standorte' },
  ];

  protected async signOut() {
    this.open.set(false);
    await this.auth.signOut();
    await this.router.navigateByUrl('/');
  }
}
