import { Injectable, computed, signal } from '@angular/core';
import type { User } from '@supabase/supabase-js';
import { loadSupabase, supabaseConfigured } from './supabase';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<User | null>(null);
  readonly isLoggedIn = computed(() => this.user() !== null);
  /** In demo mode there are no accounts; reservations are stored per browser. */
  readonly available = supabaseConfigured;

  /** Resolves once the stored session has been read – the guard waits for it. */
  readonly ready: Promise<void>;

  constructor() {
    const client = loadSupabase();
    this.ready = client
      ? client.then(async (supabase) => {
          const { data } = await supabase.auth.getSession();
          this.user.set(data.session?.user ?? null);
          supabase.auth.onAuthStateChange((_event, session) => this.user.set(session?.user ?? null));
        })
      : Promise.resolve();
  }

  async signIn(email: string, password: string): Promise<void> {
    const { error } = await (await this.client()).auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message.includes('Invalid login') ? 'E-Mail oder Passwort ist falsch.' : error.message);
  }

  async signUp(email: string, password: string): Promise<void> {
    const { error } = await (await this.client()).auth.signUp({ email, password });
    if (error) throw new Error(error.message);
  }

  async signOut(): Promise<void> {
    await (await this.client()).auth.signOut();
  }

  private client() {
    const client = loadSupabase();
    if (!client) throw new Error('Im Demo-Modus gibt es keine Benutzerkonten.');
    return client;
  }
}
