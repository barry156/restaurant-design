import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { LOCATIONS, OPENING_HOURS } from '../core/data';
import { Location, Reservation } from '../core/models';
import { DATE_MESSAGES, DateProblem, MAX_DAYS_AHEAD, MAX_GUESTS, checkDate, slotsFor, toIsoDate } from '../core/reservation-rules';
import { ReservationService } from '../core/reservation.service';

function dateValidator(control: AbstractControl<string>): ValidationErrors | null {
  if (!control.value) return null;
  const problem = checkDate(control.value);
  return problem ? { date: problem } : null;
}

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <header class="page-header">
        <h1>Tisch reservieren</h1>
        <p>Für Gruppen ab {{ maxGuests + 1 }} Personen rufen Sie uns bitte an.</p>
      </header>

      @if (confirmation(); as r) {
        <section class="card confirm" role="status" aria-labelledby="bestaetigt">
          <h2 id="bestaetigt">Ihre Reservierung ist bestätigt</h2>
          <p>
            {{ r.guests }} {{ r.guests === 1 ? 'Person' : 'Personen' }} · {{ locationName(r.locationId) }} ·
            {{ r.date | date: 'EEEE, d. MMMM y' }} um {{ r.time }} Uhr
          </p>
          <p class="muted">Eine Stornierung ist bis zwei Stunden vor Beginn möglich.</p>
          <div class="actions">
            <a routerLink="/meine-reservierungen" class="btn btn-primary">Meine Reservierungen</a>
            <button type="button" class="btn btn-outline" (click)="startOver()">Weitere Reservierung</button>
          </div>
        </section>
      } @else {
        <div class="layout">
          <form class="card form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
            @if (!auth.available) {
              <p class="alert alert-info">Demo-Modus: Die Reservierung wird nur in Ihrem Browser gespeichert.</p>
            }

            <fieldset>
              <legend>Wann und wo?</legend>
              <div class="row">
                <div class="field">
                  <label for="location">Standort</label>
                  <select id="location" formControlName="locationId">
                    @for (loc of locations; track loc.id) { <option [value]="loc.id">{{ loc.name }}</option> }
                  </select>
                </div>
                <div class="field">
                  <label for="guests">Personen</label>
                  <select id="guests" formControlName="guests">
                    @for (n of guestOptions; track n) { <option [ngValue]="n">{{ n }}</option> }
                  </select>
                </div>
              </div>
              <div class="row">
                <div class="field">
                  <label for="date">Datum</label>
                  <input id="date" type="date" formControlName="date" [min]="today" [max]="maxDate"
                    [attr.aria-invalid]="showError('date')" aria-describedby="date-error" />
                  @if (showError('date')) { <p id="date-error" class="error">{{ dateError() }}</p> }
                </div>
                <div class="field">
                  <label for="time">Uhrzeit</label>
                  <select id="time" formControlName="time" [attr.aria-invalid]="showError('time')" aria-describedby="time-error">
                    <option value="" disabled>{{ slots().length ? 'Bitte wählen' : 'Zuerst Datum wählen' }}</option>
                    @for (s of slots(); track s) { <option [value]="s">{{ s }} Uhr</option> }
                  </select>
                  @if (showError('time')) { <p id="time-error" class="error">Bitte eine Uhrzeit wählen.</p> }
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend>Ihre Kontaktdaten</legend>
              <div class="row">
                <div class="field">
                  <label for="name">Name</label>
                  <input id="name" formControlName="name" autocomplete="name" [attr.aria-invalid]="showError('name')" aria-describedby="name-error" />
                  @if (showError('name')) { <p id="name-error" class="error">Bitte Ihren Namen angeben.</p> }
                </div>
                <div class="field">
                  <label for="email">E-Mail</label>
                  <input id="email" type="email" formControlName="email" autocomplete="email" [attr.aria-invalid]="showError('email')" aria-describedby="email-error" />
                  @if (showError('email')) { <p id="email-error" class="error">Bitte eine gültige E-Mail-Adresse angeben.</p> }
                </div>
              </div>
              <div class="field">
                <label for="phone">Telefon <span class="muted">(optional)</span></label>
                <input id="phone" type="tel" formControlName="phone" autocomplete="tel" />
              </div>
              <div class="field">
                <label for="notes">Anmerkungen <span class="muted">(Allergien, Kinderstuhl …)</span></label>
                <textarea id="notes" rows="3" formControlName="notes" maxlength="500"></textarea>
              </div>
            </fieldset>

            @if (error()) { <p class="alert alert-error" role="alert">{{ error() }}</p> }

            <button type="submit" class="btn btn-primary submit" [disabled]="submitting()">
              {{ submitting() ? 'Wird reserviert …' : 'Verbindlich reservieren' }}
            </button>
          </form>

          <aside class="card info" aria-labelledby="zeiten">
            <h2 id="zeiten">Öffnungszeiten</h2>
            <dl>
              @for (o of hours; track o.days) { <div><dt>{{ o.days }}</dt><dd>{{ o.hours }}</dd></div> }
            </dl>
            <h2>Gut zu wissen</h2>
            <ul>
              <li>Reservierungen bis {{ maxDays }} Tage im Voraus</li>
              <li>Wir halten Ihren Tisch 15 Minuten</li>
              <li>Kostenlose Stornierung bis 2 Stunden vorher</li>
            </ul>
          </aside>
        </div>
      }
    </div>
  `,
  styles: `
    .layout { display: grid; grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr); gap: 2rem; align-items: start; }
    .form { padding: 2rem; display: grid; gap: 1.5rem; }
    fieldset { border: 0; padding: 0; display: grid; gap: 1rem; }
    legend { font-family: var(--font-serif); font-size: 1.3rem; font-weight: 700; margin-bottom: .75rem; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .submit { width: 100%; padding-block: 1rem; font-size: 1.05rem; }
    .info { padding: 1.75rem; display: grid; gap: .75rem; }
    .info h2 { font-size: 1.2rem; }
    .info dl { display: grid; gap: .5rem; margin-bottom: .75rem; }
    .info dt { font-weight: 600; }
    .info ul { padding-left: 1.1rem; color: var(--muted); display: grid; gap: .3rem; }
    .confirm { padding: 2.5rem; display: grid; gap: .75rem; border-color: #bbf7d0; background: #f0fdf4; }
    .actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: .75rem; }
    @media (max-width: 860px) { .layout, .row { grid-template-columns: 1fr; } }
  `,
})
export class ReservationComponent {
  /** Pre-selected location from ?standort=… */
  readonly standort = input<string>();

  protected readonly auth = inject(AuthService);
  private readonly reservations = inject(ReservationService);
  private readonly fb = inject(FormBuilder).nonNullable;

  protected readonly locations = LOCATIONS;
  protected readonly hours = OPENING_HOURS;
  protected readonly maxGuests = MAX_GUESTS;
  protected readonly maxDays = MAX_DAYS_AHEAD;
  protected readonly guestOptions = Array.from({ length: MAX_GUESTS }, (_, i) => i + 1);
  protected readonly today = toIsoDate(new Date());
  protected readonly maxDate = toIsoDate(new Date(Date.now() + MAX_DAYS_AHEAD * 86_400_000));

  protected readonly form = this.fb.group({
    locationId: this.fb.control<Location['id']>('saarbruecken'),
    guests: this.fb.control(2, [Validators.required, Validators.min(1), Validators.max(MAX_GUESTS)]),
    date: this.fb.control('', [Validators.required, dateValidator]),
    time: this.fb.control('', Validators.required),
    name: this.fb.control('', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]),
    email: this.fb.control('', [Validators.required, Validators.email]),
    phone: this.fb.control(''),
    notes: this.fb.control('', Validators.maxLength(500)),
  });

  private readonly date = toSignal(this.form.controls.date.valueChanges, { initialValue: '' });
  protected readonly slots = computed(() => (checkDate(this.date()) ? [] : slotsFor(this.date())));

  protected readonly submitting = signal(false);
  protected readonly submitted = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly confirmation = signal<Reservation | null>(null);

  constructor() {
    effect(() => {
      const id = this.standort();
      if (LOCATIONS.some((l) => l.id === id)) this.form.controls.locationId.setValue(id as Location['id']);
    });
    effect(() => {
      // Clear a chosen time that does not exist on the new date
      const time = this.form.controls.time.value;
      if (time && !this.slots().includes(time)) this.form.controls.time.setValue('');
    });
    effect(() => {
      const email = this.auth.user()?.email;
      if (email && !this.form.controls.email.value) this.form.controls.email.setValue(email);
    });
  }

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  protected dateError(): string {
    const control = this.form.controls.date;
    if (control.hasError('required')) return 'Bitte ein Datum wählen.';
    return DATE_MESSAGES[control.getError('date') as DateProblem] ?? '';
  }

  protected locationName(id: Location['id']) {
    return LOCATIONS.find((l) => l.id === id)?.name ?? id;
  }

  protected async submit() {
    this.submitted.set(true);
    this.error.set(null);
    if (this.form.invalid) {
      const first = Object.keys(this.form.controls).find((k) => this.form.get(k)?.invalid);
      document.getElementById(first === 'locationId' ? 'location' : (first ?? ''))?.focus();
      return;
    }
    this.submitting.set(true);
    try {
      const v = this.form.getRawValue();
      this.confirmation.set(await this.reservations.create({ ...v, name: v.name.trim(), email: v.email.trim(), notes: v.notes.trim() }));
      window.scrollTo({ top: 0 });
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Die Reservierung ist fehlgeschlagen.');
    } finally {
      this.submitting.set(false);
    }
  }

  protected startOver() {
    this.confirmation.set(null);
    this.submitted.set(false);
    this.form.patchValue({ date: '', time: '', notes: '' });
    this.form.markAsUntouched();
  }
}
