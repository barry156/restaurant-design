import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';

/** Only redirect inside the app (prevents ?weiter=https://evil.example). */
const safeTarget = (url?: string) => (url?.startsWith('/') && !url.startsWith('//') ? url : '/');

@Component({
  selector: 'app-auth',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container narrow">
      <header class="page-header"><h1>{{ mode() === 'login' ? 'Anmelden' : 'Konto erstellen' }}</h1></header>

      @if (!auth.available) {
        <div class="card box">
          <p>Im Demo-Modus gibt es keine Benutzerkonten. Reservierungen werden in Ihrem Browser gespeichert.</p>
          <a routerLink="/reservieren" class="btn btn-primary">Zur Reservierung</a>
        </div>
      } @else {
        <form class="card box" [formGroup]="form" (ngSubmit)="submit()" novalidate>
          @if (error()) { <p class="alert alert-error" role="alert">{{ error() }}</p> }
          @if (info()) { <p class="alert alert-success" role="status">{{ info() }}</p> }
          <div class="field">
            <label for="email">E-Mail</label>
            <input id="email" type="email" formControlName="email" autocomplete="email" [attr.aria-invalid]="invalid('email')" />
            @if (invalid('email')) { <p class="error">Bitte eine gültige E-Mail-Adresse angeben.</p> }
          </div>
          <div class="field">
            <label for="password">Passwort</label>
            <input id="password" type="password" formControlName="password"
              [attr.autocomplete]="mode() === 'login' ? 'current-password' : 'new-password'" [attr.aria-invalid]="invalid('password')" />
            @if (invalid('password')) { <p class="error">Mindestens 8 Zeichen.</p> }
          </div>
          <button class="btn btn-primary" type="submit" [disabled]="pending()">
            {{ pending() ? 'Bitte warten …' : mode() === 'login' ? 'Anmelden' : 'Registrieren' }}
          </button>
          <p class="muted switch">
            {{ mode() === 'login' ? 'Noch kein Konto?' : 'Schon registriert?' }}
            <button type="button" class="link" (click)="toggle()">{{ mode() === 'login' ? 'Jetzt registrieren' : 'Anmelden' }}</button>
          </p>
        </form>
      }
    </div>
  `,
  styles: `
    .narrow { max-width: 460px; }
    .box { padding: 2rem; display: grid; gap: 1.1rem; }
    .switch { text-align: center; }
    .link { font: inherit; background: none; border: 0; color: var(--primary); text-decoration: underline; cursor: pointer; }
  `,
})
export class AuthComponent {
  readonly weiter = input<string>();

  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });
  protected readonly mode = signal<'login' | 'register'>('login');
  protected readonly pending = signal(false);
  protected readonly submitted = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly info = signal<string | null>(null);

  protected invalid(name: 'email' | 'password') {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted());
  }

  protected toggle() {
    this.mode.update((m) => (m === 'login' ? 'register' : 'login'));
    this.error.set(null);
    this.info.set(null);
  }

  protected async submit() {
    this.submitted.set(true);
    if (this.form.invalid) return;
    this.pending.set(true);
    this.error.set(null);
    const { email, password } = this.form.getRawValue();
    try {
      if (this.mode() === 'login') {
        await this.auth.signIn(email, password);
        await this.router.navigateByUrl(safeTarget(this.weiter()));
      } else {
        await this.auth.signUp(email, password);
        this.info.set('Konto erstellt. Bitte bestätigen Sie Ihre E-Mail-Adresse und melden Sie sich dann an.');
        this.mode.set('login');
      }
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Unbekannter Fehler');
    } finally {
      this.pending.set(false);
    }
  }
}
