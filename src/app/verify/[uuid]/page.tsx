import { connection } from "next/server";
import afterVerify from "@/emails/afterVerify";
import type { MailJob } from "@/emails/shared";
import ResultMessage from "@/components/ResultMessage";
import { createSupabase } from "@/lib/jobs";
import logger from "@/lib/logger";

export default async function VerifyPage({ params }: { params: Promise<{ uuid: string }> }) {
  await connection();
  const { uuid } = await params;
  const supabase = createSupabase();

  const { data: existing } = await supabase.from("jobs").select("isVerified").eq("uuid", uuid).maybeSingle();

  if (!existing?.isVerified) {
    const { data: result, error } = await supabase.from("jobs").update({ isVerified: true }).eq("uuid", uuid).select().single();

    if (error) {
      logger.error({ error, uuid }, "Anzeige konnte nicht bestätigt werden");
      return <ResultMessage title="" error={error.message} />;
    }

    logger.info({ id: result.id }, "Anzeige bestätigt");
    const mailRes = await afterVerify({ result: result as MailJob });
    logger.info({ mailRes }, "Freigabe-Mail verschickt");
  }

  return (
    <ResultMessage title={existing?.isVerified ? "Schon bestätigt" : "Danke, E-Mail bestätigt!"}>
      <p>Als Nächstes prüfen wir deine Anzeige und sagen dir Bescheid, sobald sie online ist.</p>
    </ResultMessage>
  );
}
