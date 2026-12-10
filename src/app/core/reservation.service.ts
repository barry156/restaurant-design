import { Injectable } from '@angular/core';
import { LOCATIONS } from './data';
import { Reservation, ReservationRequest } from './models';
import { remainingSeats } from './reservation-rules';
import { loadSupabase } from './supabase';

const STORAGE_KEY = 'tavola.reservations.v1';

interface Row {
  id: string;
  created_at: string;
  status: Reservation['status'];
  name: string;
  email: string;
  phone: string | null;
  guests: number;
  location_id: Reservation['locationId'];
  date: string;
  time: string;
  notes: string | null;
}

const fromRow = (r: Row): Reservation => ({
  id: r.id,
  createdAt: r.created_at,
  status: r.status,
  name: r.name,
  email: r.email,
  phone: r.phone ?? '',
  guests: r.guests,
  locationId: r.location_id,
  date: r.date,
  time: r.time.slice(0, 5),
  notes: r.notes ?? '',
});

const ERRORS: Record<string, string> = {
  fully_booked: 'Zu dieser Zeit sind leider nicht mehr genug Plätze frei. Bitte wählen Sie eine andere Uhrzeit.',
  invalid_slot: 'Diese Uhrzeit ist nicht buchbar.',
  not_authenticated: 'Bitte melden Sie sich an.',
  too_late: 'Diese Reservierung kann nicht mehr storniert werden.',
};

/**
 * Reservations are stored in Supabase (capacity checked inside the database)
 * or, in demo mode, in localStorage with the same rules.
 */
@Injectable({ providedIn: 'root' })
export class ReservationService {

  async create(request: ReservationRequest): Promise<Reservation> {
    const supabase = await loadSupabase();
    if (!supabase) {
      const all = this.readLocal();
      const capacity = LOCATIONS.find((l) => l.id === request.locationId)?.seats ?? 0;
      const booked = all.filter((r) => r.status === 'confirmed' && r.locationId === request.locationId && r.date === request.date && r.time === request.time);
      if (remainingSeats(capacity, booked) < request.guests) throw new Error(ERRORS['fully_booked']);
      const reservation: Reservation = { ...request, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'confirmed' };
      this.writeLocal([reservation, ...all]);
      return reservation;
    }

    const { data, error } = await supabase.rpc('create_reservation', {
      p_name: request.name,
      p_email: request.email,
      p_phone: request.phone,
      p_guests: request.guests,
      p_location: request.locationId,
      p_date: request.date,
      p_time: request.time,
      p_notes: request.notes,
    });
    if (error) throw new Error(ERRORS[error.message] ?? 'Die Reservierung ist fehlgeschlagen.');
    return fromRow(data as Row);
  }

  async listMine(): Promise<Reservation[]> {
    const supabase = await loadSupabase();
    if (!supabase) return this.readLocal();
    const { data, error } = await supabase.from('reservations').select('*').order('date').order('time');
    if (error) throw new Error('Reservierungen konnten nicht geladen werden.');
    return (data as Row[]).map(fromRow);
  }

  async cancel(id: string): Promise<void> {
    const supabase = await loadSupabase();
    if (!supabase) {
      this.writeLocal(this.readLocal().map((r) => (r.id === id ? { ...r, status: 'cancelled' } : r)));
      return;
    }
    const { error } = await supabase.rpc('cancel_reservation', { p_id: id });
    if (error) throw new Error(ERRORS[error.message] ?? 'Stornierung fehlgeschlagen.');
  }

  private readLocal(): Reservation[] {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private writeLocal(list: Reservation[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }
}
