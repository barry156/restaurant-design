import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../core/services/supabase.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <h1>Willkommen zurück</h1>
            <p>Melden Sie sich an, um fortzufahren</p>
          </div>

          <form class="auth-form" (ngSubmit)="handleLogin()">
            @if (errorMessage()) {
              <div class="error-message">
                {{ errorMessage() }}
              </div>
            }

            @if (successMessage()) {
              <div class="success-message">
                {{ successMessage() }}
              </div>
            }

            <div class="form-group">
              <label for="email">E-Mail</label>
              <input
                type="email"
                id="email"
                name="email"
                [(ngModel)]="email"
                required
                placeholder="ihre@email.de"
              >
            </div>

            <div class="form-group">
              <label for="password">Passwort</label>
              <input
                type="password"
                id="password"
                name="password"
                [(ngModel)]="password"
                required
                placeholder="••••••••"
              >
            </div>

            <button
              type="submit"
              class="btn-primary"
              [disabled]="loading()">
              {{ loading() ? 'Anmeldung...' : 'Anmelden' }}
            </button>
          </form>

          <div class="auth-footer">
            <p>Noch kein Konto? <a routerLink="/register">Registrieren</a></p>
            <a routerLink="/" class="back-link">← Zurück zur Startseite</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, var(--primary-color) 0%, #1d4ed8 100%);
      padding: 2rem;
    }

    .auth-container {
      width: 100%;
      max-width: 450px;
    }

    .auth-card {
      background: var(--surface-color);
      border-radius: 12px;
      padding: 3rem;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .auth-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .auth-header h1 {
      font-size: 2rem;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .auth-header p {
      color: var(--text-secondary);
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .error-message {
      padding: 1rem;
      background: #fee;
      border: 1px solid #fcc;
      border-radius: 6px;
      color: #c33;
      font-size: 0.9rem;
    }

    .success-message {
      padding: 1rem;
      background: #efe;
      border: 1px solid #cfc;
      border-radius: 6px;
      color: #3c3;
      font-size: 0.9rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-group label {
      font-weight: 600;
      color: var(--text-primary);
    }

    .form-group input {
      padding: 0.875rem;
      border: 1px solid var(--border-color);
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.3s;
      background: var(--background-color);
      color: var(--text-primary);
    }

    .form-group input:focus {
      outline: none;
      border-color: var(--primary-color);
    }

    .btn-primary {
      padding: 1rem;
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.3s;
    }

    .btn-primary:hover:not(:disabled) {
      background: var(--primary-hover);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .auth-footer {
      margin-top: 2rem;
      text-align: center;
    }

    .auth-footer p {
      color: var(--text-secondary);
      margin-bottom: 1rem;
    }

    .auth-footer a {
      color: var(--primary-color);
      text-decoration: none;
      font-weight: 600;
    }

    .auth-footer a:hover {
      text-decoration: underline;
    }

    .back-link {
      display: inline-block;
      color: var(--text-secondary);
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .auth-card {
        padding: 2rem;
      }

      .auth-header h1 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  loading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  constructor(
    private supabase: SupabaseService,
    private router: Router
  ) {}

  async handleLogin() {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.email || !this.password) {
      this.errorMessage.set('Bitte füllen Sie alle Felder aus');
      return;
    }

    this.loading.set(true);

    const { error } = await this.supabase.signIn(this.email, this.password);

    this.loading.set(false);

    if (error) {
      this.errorMessage.set('Ungültige E-Mail oder Passwort');
    } else {
      this.successMessage.set('Anmeldung erfolgreich!');
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 1000);
    }
  }
}
