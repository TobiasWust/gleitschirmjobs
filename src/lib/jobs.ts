import "server-only";
import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import type { ClientJob } from "./types";
import logger from "./logger";

const PUBLIC_COLUMNS =
  "id, categoryId, company, companyUrl, created_at, description, employmentType, highlight, jobUrl, listingType, location, title";

/** Öffentlicher Client (Anon-Key): darf laut RLS nur veröffentlichte Anzeigen lesen */
function createPublicSupabase() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } },
  );
}

function publishedJobs() {
  return createPublicSupabase()
    .from("jobs")
    .select(PUBLIC_COLUMNS)
    .eq("isVerified", true)
    .eq("isDeleted", false)
    .eq("isActive", true);
}

export const getActiveJobs = cache(async (): Promise<ClientJob[]> => {
  const { data, error } = await publishedJobs().order("id", { ascending: false });
  if (error) {
    // Werfen statt leerer Liste: Next behält dann die letzte gute Version der Seite
    logger.error({ error }, "Anzeigen konnten nicht geladen werden");
    throw new Error("Anzeigen konnten nicht geladen werden");
  }
  return data;
});

export const getJob = cache(async (id: string): Promise<ClientJob | null> => {
  if (!/^\d+$/.test(id)) return null;
  const { data, error } = await publishedJobs().eq("id", Number(id)).maybeSingle();
  if (error) {
    logger.error({ error, id }, "Anzeige konnte nicht geladen werden");
    throw new Error("Anzeige konnte nicht geladen werden");
  }
  return data;
});
