-- Öffentlicher Zugriff (anon/authenticated) nur noch lesend und nur auf veröffentlichte Anzeigen.
-- E-Mail und uuid sind nicht mehr öffentlich lesbar. Schreiben läuft über den Service-Role-Key auf dem Server.
-- Erst einspielen, wenn der Code mit SUPABASE_SERVICE_ROLE_KEY live ist.

drop policy if exists "anon can to all" on public.jobs;

revoke all on table public.jobs from anon, authenticated;
revoke all on sequence public.jobs_id_seq from anon, authenticated;

grant select (
  id, "categoryId", company, "companyUrl", created_at, description, "employmentType",
  highlight, "jobUrl", "listingType", location, title, "isActive", "isVerified", "isDeleted"
) on table public.jobs to anon, authenticated;

create policy "Veröffentlichte Anzeigen sind öffentlich lesbar"
  on public.jobs
  for select
  to anon, authenticated
  using ("isActive" is true and "isVerified" is true and "isDeleted" is not true);
