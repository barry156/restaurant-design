import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="reservation-page">
      <header class="header">
        <div class="header-container">
          <a routerLink="/" class="logo">Restaurant</a>
          <nav>
            <a routerLink="/">Home</a>
            <a routerLink="/about">Über uns</a>
            <a routerLink="/locations">Standorte</a>
            <a routerLink="/menu">Speisekarte</a>
            <a routerLink="/reservation" class="active">Reservierung</a>
          </nav>
        </div>
      </header>

      <main>
        <section class="hero">
          <div class="hero-content">
            <h1>Tisch reservieren</h1>
            <p>Buchen Sie Ihr unvergessliches kulinarisches Erlebnis</p>
          </div>
        </section>

        <section class="form-section">
          <div class="container">
            <div class="reservation-container">
              <form class="reservation-form" (ngSubmit)="onSubmit()">
                <div class="form-row">
                  <div class="form-group">
                    <label for="name">Vollständiger Name *</label>
                    <input type="text" id="name" name="name" [(ngModel)]="formData.name" required>
                  </div>

                  <div class="form-group">
                    <label for="email">E-Mail *</label>
                    <input type="email" id="email" name="email" [(ngModel)]="formData.email" required>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="phone">Telefonnummer</label>
                    <input type="tel" id="phone" name="phone" [(ngModel)]="formData.phone">
                  </div>

                  <div class="form-group">
                    <label for="guests">Anzahl der Gäste *</label>
                    <select id="guests" name="guests" [(ngModel)]="formData.guests" required>
                      <option value="">Gäste wählen</option>
                      <option value="1">1 Gast</option>
                      <option value="2">2 Gäste</option>
                      <option value="3">3 Gäste</option>
                      <option value="4">4 Gäste</option>
                      <option value="5">5 Gäste</option>
                      <option value="6">6 Gäste</option>
                      <option value="7">7 Gäste</option>
                      <option value="8">8 Gäste</option>
                    </select>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="location">Standort *</label>
                    <select id="location" name="location" [(ngModel)]="formData.location" required>
                      <option value="">Standort wählen</option>
                      <option value="saarbruecken">Saarbrücken</option>
                      <option value="trier">Trier</option>
                      <option value="kaiserslautern">Kaiserslautern</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label for="date">Datum *</label>
                    <input type="date" id="date" name="date" [(ngModel)]="formData.date" required>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="time">Uhrzeit *</label>
                    <select id="time" name="time" [(ngModel)]="formData.time" required>
                      <option value="">Uhrzeit wählen</option>
                      <option value="12:00">12:00</option>
                      <option value="12:30">12:30</option>
                      <option value="13:00">13:00</option>
                      <option value="13:30">13:30</option>
                      <option value="14:00">14:00</option>
                      <option value="19:00">19:00</option>
                      <option value="19:30">19:30</option>
                      <option value="20:00">20:00</option>
                      <option value="20:30">20:30</option>
                      <option value="21:00">21:00</option>
                    </select>
                  </div>

                  <div class="form-group"></div>
                </div>

                <div class="form-group">
                  <label for="requests">Besondere Wünsche</label>
                  <textarea id="requests" name="requests" [(ngModel)]="formData.requests" rows="4"></textarea>
                </div>

                @if (successMessage) {
                  <div class="success-message">{{ successMessage }}</div>
                }

                <button type="submit" class="btn-submit">Reservierung absenden</button>
              </form>

              <div class="info-sidebar">
                <div class="info-card">
                  <h3>Öffnungszeiten</h3>
                  <div class="hours">
                    <p><strong>Montag - Freitag</strong></p>
                    <p>11:00 - 23:00</p>
                    <p><strong>Samstag - Sonntag</strong></p>
                    <p>11:00 - 00:00</p>
                  </div>
                </div>

                <div class="info-card">
                  <h3>Wichtige Hinweise</h3>
                  <ul>
                    <li>Reservierungen werden 15 Minuten gehalten</li>
                    <li>Bitte informieren Sie uns über Allergien</li>
                    <li>Große Gruppen (8+) bitte direkt anrufen</li>
                    <li>Stornierungen erfordern 24h Vorlaufzeit</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="footer">
        <div class="container">
          <p>&copy; 2025 Restaurant. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .reservation-page {
      min-height: 100vh;
      background: var(--background-color);
    }

    .header {
      background: white;
      border-bottom: 1px solid #e5e7eb;
      padding: 1rem 0;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    [data-theme="dark"] .header {
      background: #1f2937;
      border-color: #374151;
    }

    .header-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
      text-decoration: none;
    }

    nav {
      display: flex;
      gap: 2rem;
    }

    nav a {
      text-decoration: none;
      color: var(--text-primary);
      font-weight: 500;
      transition: color 0.3s;
      padding: 0.5rem 0;
      border-bottom: 2px solid transparent;
    }

    nav a:hover, nav a.active {
      color: var(--primary-color);
      border-bottom-color: var(--primary-color);
    }

    .hero {
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: white;
      padding: 4rem 2rem;
      text-align: center;
    }

    .hero-content h1 {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 1rem;
    }

    .hero-content p {
      font-size: 1.25rem;
      opacity: 0.95;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .form-section {
      padding: 4rem 0;
    }

    .reservation-container {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3rem;
    }

    .reservation-form {
      background: var(--surface-color);
      padding: 2.5rem;
      border-radius: 16px;
      border: 1px solid var(--border-color);
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
      padding: 0.875rem;
      border-radius: 8px;
      border: 2px solid var(--border-color);
      background: var(--background-color);
      color: var(--text-primary);
      font-size: 1rem;
      transition: border-color 0.3s;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: var(--primary-color);
    }

    .form-group textarea {
      resize: vertical;
      font-family: inherit;
    }

    .success-message {
      padding: 1rem;
      background: #d1fae5;
      color: #059669;
      border-radius: 8px;
      margin-bottom: 1.5rem;
      font-weight: 600;
    }

    .btn-submit {
      width: 100%;
      padding: 1rem;
      border-radius: 8px;
      border: none;
      background: var(--primary-color);
      color: white;
      font-size: 1.125rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-submit:hover {
      background: var(--primary-hover);
      transform: translateY(-2px);
    }

    .info-sidebar {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .info-card {
      background: var(--surface-color);
      padding: 2rem;
      border-radius: 16px;
      border: 1px solid var(--border-color);
    }

    .info-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 1.25rem;
      color: var(--text-primary);
    }

    .hours p {
      margin: 0.5rem 0;
      color: var(--text-secondary);
    }

    .info-card ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .info-card ul li {
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--border-color);
      color: var(--text-secondary);
      padding-left: 1.5rem;
      position: relative;
    }

    .info-card ul li:last-child {
      border-bottom: none;
    }

    .info-card ul li::before {
      content: '•';
      position: absolute;
      left: 0;
      color: var(--primary-color);
      font-weight: 700;
    }

    .footer {
      background: var(--surface-color);
      border-top: 1px solid var(--border-color);
      padding: 3rem 0;
      text-align: center;
      color: var(--text-secondary);
      margin-top: 4rem;
    }

    @media (max-width: 968px) {
      .reservation-container {
        grid-template-columns: 1fr;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .hero-content h1 {
        font-size: 2rem;
      }

      nav {
        gap: 1rem;
        font-size: 0.9rem;
      }
    }
  `]
})
export class ReservationComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    guests: '',
    location: '',
    date: '',
    time: '',
    requests: ''
  };

  successMessage = '';

  onSubmit() {
    this.successMessage = 'Vielen Dank! Ihre Reservierung wurde erfolgreich übermittelt. Wir werden uns in Kürze mit Ihnen in Verbindung setzen.';

    setTimeout(() => {
      this.formData = {
        name: '',
        email: '',
        phone: '',
        guests: '',
        location: '',
        date: '',
        time: '',
        requests: ''
      };
    }, 2000);
  }
}
