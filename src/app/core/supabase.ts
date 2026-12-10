import type { SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

export const supabaseConfigured = Boolean(environment.supabaseUrl && environment.supabaseAnonKey);

let client: Promise<SupabaseClient> | null = null;

/**
 * Loads the Supabase SDK on first use only, so demo visitors never download it
 * (keeps the initial bundle small). Returns null in demo mode.
 */
export function loadSupabase(): Promise<SupabaseClient> | null {
  if (!supabaseConfigured) return null;
  client ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(environment.supabaseUrl, environment.supabaseAnonKey));
  return client;
}
