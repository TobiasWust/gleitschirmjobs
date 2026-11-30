import { connection } from "next/server";
import ResultMessage from "@/components/ResultMessage";
import { createSupabase } from "@/lib/jobs";
import logger from "@/lib/logger";

export default async function DeletePage({ params }: { params: Promise<{ uuid: string }> }) {
  await connection();
  const { uuid } = await params;

  const { error } = await createSupabase().from("jobs").update({ isDeleted: true }).eq("uuid", uuid);
  if (error) logger.error({ error, uuid }, "Anzeige konnte nicht gelöscht werden");

  return (
    <ResultMessage title="Anzeige gelöscht" error={error?.message}>
      <p>Deine Anzeige ist nicht mehr online. Danke, dass du Gleitschirmjobs genutzt hast!</p>
    </ResultMessage>
  );
}
