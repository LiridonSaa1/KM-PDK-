import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/* Klienti i Supabase – VETËM në server, me çelësin "service_role".
   Ky çelës anashkalon RLS-në, ndaj kurrë s'duhet të dalë në shfletues
   (mos e vendosni me prefiksin NEXT_PUBLIC_). */

let client: SupabaseClient | null = null;

export function supabaseConfigured() {
  return !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function db(): SupabaseClient {
  if (!supabaseConfigured()) throw new Error("Supabase nuk është konfiguruar (SUPABASE_URL dhe SUPABASE_SERVICE_ROLE_KEY te .env.local).");
  client ??= createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

export const MEDIA_BUCKET = "media"; // publik: fotot e adminit
export const UPLOADS_BUCKET = "uploads"; // privat: fotot e qytetarëve
