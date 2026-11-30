import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

/**
 * Supabase mit Service-Role-Key: umgeht RLS und darf alles.
 * Nur auf dem Server benutzen (Server-Komponenten, Netlify-Funktionen), nie im Browser.
 * Absichtlich ohne "server-only", weil die Netlify-Funktion dieses Modul auch importiert.
 */
export function createSupabaseAdmin() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY fehlt");
  return createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
