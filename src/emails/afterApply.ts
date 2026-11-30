// Mail an Inserierende: neue Nachricht zu ihrer Anzeige

import mailer, { MAIL_FROM } from "../lib/mailer";
import { jobUrl } from "../lib/site";
import { type ApplyFormData, deleteUrl, escapeHtml, type MailJob, SIGNATURE_HTML, SIGNATURE_TEXT } from "./shared";

export default async function afterApply({ job, formData }: { job: MailJob; formData: ApplyFormData }) {
  const url = jobUrl(job);
  const name = escapeHtml(formData.name);

  return mailer.sendMail({
    from: MAIL_FROM,
    to: job.email,
    replyTo: formData.email,
    subject: `Neue Nachricht von ${formData.name} auf Gleitschirmjobs`,
    html: `
      <p>${name} hat dir eine Nachricht auf Gleitschirmjobs geschickt.</p>
      <p>Deine Anzeige: <a href="${url}">${escapeHtml(job.title)}</a></p>
      <ul>
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>E-Mail:</strong> ${escapeHtml(formData.email)}</li>
        <li><strong>Nachricht:</strong><br>${escapeHtml(formData.message).replaceAll("\n", "<br>")}</li>
      </ul>
      <p>Du kannst direkt auf diese E-Mail antworten.</p>
      ${SIGNATURE_HTML}
      <br>
      <p>Diese Anzeige ist nicht mehr aktuell?<br>
      <a href="${deleteUrl(job)}">Anzeige löschen</a></p>`,
    text: `${formData.name} hat dir eine Nachricht auf Gleitschirmjobs geschickt.
Deine Anzeige: ${job.title}
${url}

    Name: ${formData.name}
    E-Mail: ${formData.email}
    Nachricht: ${formData.message}

Du kannst direkt auf diese E-Mail antworten.

${SIGNATURE_TEXT}

Diese Anzeige ist nicht mehr aktuell?
Anzeige löschen: ${deleteUrl(job)}`,
  });
}
