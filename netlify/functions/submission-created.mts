// Läuft bei jeder Netlify-Forms-Einsendung, die den Spamfilter passiert hat (Event "submission-created").

import { createClient } from "@supabase/supabase-js";
import pino from "pino";
import type { Database } from "../../src/lib/database.types";
import type { ApplyFormData, MailJob } from "../../src/emails/shared";
import afterPost from "../../src/emails/afterPost";
import afterApply from "../../src/emails/afterApply";
import afterApplySender from "../../src/emails/afterApplySender";

const logger = pino();

type Submission = {
  payload: { form_name: string; data: Record<string, string> };
};

const supabase = () =>
  createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false },
  });

const employmentTypes = (data: Record<string, string>) =>
  [
    data.fulltime === "on" && "Vollzeit",
    data.parttime === "on" && "Teilzeit",
    data.freelance === "on" && "Freelance",
  ].filter((type): type is string => Boolean(type));

async function handlePost(data: Record<string, string>) {
  const { data: result, error } = await supabase()
    .from("jobs")
    .insert({
      categoryId: Number(data.categoryId),
      company: data.company,
      companyUrl: data.companyUrl || null,
      description: data.description,
      employmentType: employmentTypes(data),
      isActive: false,
      isVerified: false,
      jobUrl: data.jobUrl || null,
      listingType: data.listingType,
      location: data.location || null,
      title: data.title,
      email: data.email,
    } as Database["public"]["Tables"]["jobs"]["Insert"])
    .select()
    .single();

  if (error) throw error;
  logger.info({ id: result.id }, "Anzeige angelegt");
  const mailRes = await afterPost({ result: result as MailJob });
  logger.info({ mailRes }, "Bestätigungsmail verschickt");
}

async function handleApply(data: Record<string, string>) {
  const { data: job, error } = await supabase().from("jobs").select().eq("id", Number(data.jobId)).single();

  if (error) throw error;
  const formData: ApplyFormData = { name: data.name, email: data.email, message: data.message };
  const [mailRes, mailResSender] = await Promise.all([
    afterApply({ job: job as MailJob, formData }),
    afterApplySender({ job: job as MailJob, formData }),
  ]);
  logger.info({ jobId: job.id, mailRes, mailResSender }, "Nachricht weitergeleitet");
}

export default async function handler(req: Request) {
  const { payload }: Submission = await req.json();
  logger.info({ form: payload.form_name }, "Formular eingegangen");

  try {
    if (payload.form_name === "post") await handlePost(payload.data);
    if (payload.form_name === "apply") await handleApply(payload.data);
  } catch (error) {
    logger.error({ error }, "Formular konnte nicht verarbeitet werden");
    return new Response("Error", { status: 500 });
  }

  return new Response("OK", { status: 200 });
}
