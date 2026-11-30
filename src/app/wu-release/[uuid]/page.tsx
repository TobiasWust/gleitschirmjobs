import { connection } from "next/server";
import Link from "next/link";
import afterRelease from "@/emails/afterRelease";
import type { MailJob } from "@/emails/shared";
import ResultMessage from "@/components/ResultMessage";
import { createSupabase } from "@/lib/jobs";
import logger from "@/lib/logger";
import { jobPath } from "@/lib/site";

/** Admin-Link aus der Freigabe-Mail: schaltet eine bestätigte Anzeige live */
export default async function ReleasePage({ params }: { params: Promise<{ uuid: string }> }) {
  await connection();
  const { uuid } = await params;
  const supabase = createSupabase();

  const { data: existing } = await supabase.from("jobs").select("isActive").eq("uuid", uuid).maybeSingle();
  if (existing?.isActive) {
    return (
      <ResultMessage title="Schon veröffentlicht">
        <p>Die Anzeige ist bereits online.</p>
      </ResultMessage>
    );
  }

  const { data: result, error } = await supabase.from("jobs").update({ isActive: true }).eq("uuid", uuid).select().single();

  if (error) {
    logger.error({ error, uuid }, "Anzeige konnte nicht freigegeben werden");
    return <ResultMessage title="" error={error.message} />;
  }

  logger.info({ id: result.id }, "Anzeige freigegeben");
  const mailRes = await afterRelease({ result: result as MailJob });
  logger.info({ mailRes }, "Veröffentlichungs-Mail verschickt");

  return (
    <ResultMessage title="Anzeige veröffentlicht">
      <p>
        <Link className="link link-primary" href={jobPath(result)}>{result.title}</Link> ist jetzt online.
      </p>
      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-box bg-base-200 p-4 text-left text-sm">
        {Object.entries(result).map(([key, value]) => (
          <div key={key} className="contents">
            <dt className="font-semibold">{key}</dt>
            <dd className="break-words">{Array.isArray(value) ? value.join(", ") : String(value ?? "")}</dd>
          </div>
        ))}
      </dl>
    </ResultMessage>
  );
}
