import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidReleaseToken } from "@/lib/releaseToken";
import afterRelease from "@/emails/afterRelease";
import ResultMessage from "@/components/ResultMessage";
import { createSupabaseAdmin } from "@/lib/supabaseAdmin";
import logger from "@/lib/logger";
import { jobPath } from "@/lib/site";

/** Admin-Link aus der Freigabe-Mail: schaltet eine bestätigte Anzeige live */
export default async function ReleasePage({
  params,
  searchParams,
}: {
  params: Promise<{ uuid: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  await connection();
  const { uuid } = await params;
  const { token } = await searchParams;

  // Ohne gültige Signatur so tun, als gäbe es die Seite nicht
  if (!isValidReleaseToken(uuid, token)) {
    logger.warn({ uuid }, "Freigabe ohne gültiges Token versucht");
    notFound();
  }
  const supabase = createSupabaseAdmin();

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
  const mailRes = await afterRelease({ result });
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
