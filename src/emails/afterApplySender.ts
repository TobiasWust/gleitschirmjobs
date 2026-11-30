// Mail an Bewerbende: Kopie ihrer Nachricht

import mailer, { MAIL_FROM } from "../lib/mailer";
import { jobUrl } from "../lib/site";
import { type ApplyFormData, escapeHtml, type MailJob, SIGNATURE_HTML, SIGNATURE_TEXT } from "./shared";

export default async function afterApplySender({ job, formData }: { job: MailJob; formData: ApplyFormData }) {
  const url = jobUrl(job);
  const company = escapeHtml(job.company);

  return mailer.sendMail({
    from: MAIL_FROM,
    to: formData.email,
    subject: `Deine Nachricht an ${job.company} auf Gleitschirmjobs`,
    html: `
      <p>Du hast eine Nachricht an ${company} auf Gleitschirmjobs geschickt.</p>
      <p>Anzeige: <a href="${url}">${escapeHtml(job.title)}</a></p>
      <ul>
        <li><strong>Name:</strong> ${escapeHtml(formData.name)}</li>
        <li><strong>E-Mail:</strong> ${escapeHtml(formData.email)}</li>
        <li><strong>Nachricht:</strong><br>${escapeHtml(formData.message).replaceAll("\n", "<br>")}</li>
      </ul>
      <p>Deine Nachricht wurde direkt an ${company} gesendet.</p>
      ${SIGNATURE_HTML}`,
    text: `Du hast eine Nachricht an ${job.company} auf Gleitschirmjobs geschickt.
Anzeige: ${job.title}
${url}

    Name: ${formData.name}
    E-Mail: ${formData.email}
    Nachricht: ${formData.message}

Deine Nachricht wurde direkt an ${job.company} gesendet.

${SIGNATURE_TEXT}`,
  });
}
