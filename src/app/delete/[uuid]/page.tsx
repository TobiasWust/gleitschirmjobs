import { notFound } from "next/navigation";
import { connection } from "next/server";
import ResultMessage from "@/components/ResultMessage";
import { createSupabaseAdmin } from "@/lib/supabaseAdmin";
import logger from "@/lib/logger";

export default async function DeletePage({ params }: { params: Promise<{ uuid: string }> }) {
  await connection();
  const { uuid } = await params;

  const { data, error } = await createSupabaseAdmin()
    .from("jobs")
    .update({ isDeleted: true })
    .eq("uuid", uuid)
    .select("id")
    .maybeSingle();
  if (error) logger.error({ error, uuid }, "Anzeige konnte nicht gelöscht werden");
  if (!error && !data) notFound();

  return (
    <ResultMessage title="Anzeige gelöscht" error={error?.message}>
      <p>Deine Anzeige ist nicht mehr online. Danke, dass du Gleitschirmjobs genutzt hast!</p>
    </ResultMessage>
  );
}
