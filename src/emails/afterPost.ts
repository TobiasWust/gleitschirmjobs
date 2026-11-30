// Mail an Inserierende: E-Mail-Adresse bestätigen

import mailer, { MAIL_FROM } from "../lib/mailer";
import { SITE_URL } from "../lib/site";
import { type MailJob, jobDetailsHtml, jobDetailsText, SIGNATURE_HTML, SIGNATURE_TEXT } from "./shared";

const FOOTNOTE =
  "Dies ist eine automatisch generierte E-Mail. Solltest du diese E-Mail nicht erwartet haben, ignoriere sie einfach. Deine E-Mail-Adresse wird nicht gespeichert.";

export default async function afterPost({ result }: { result: MailJob }) {
  const verifyUrl = `${SITE_URL}/verify/${result.uuid}`;

  return mailer.sendMail({
    from: MAIL_FROM,
    to: result.email,
    subject: "Bitte bestätige deine Anzeige auf Gleitschirmjobs",
    html: `
      <h1>Vielen Dank für deine Anzeige auf Gleitschirmjobs!</h1>
      <p>Es wurde eine neue Anzeige auf Gleitschirmjobs erstellt:</p>
      ${jobDetailsHtml(result)}
      <p>Um deine Anzeige zu veröffentlichen, bestätige sie bitte, indem du auf den folgenden Link klickst:
      <br><a href="${verifyUrl}">Anzeige bestätigen</a></p>
      ${SIGNATURE_HTML}
      <p><small>${FOOTNOTE}</small></p>`,
    text: `Vielen Dank für deine Anzeige auf Gleitschirmjobs!

Es wurde eine neue Anzeige auf Gleitschirmjobs erstellt:
${jobDetailsText(result)}

Um deine Anzeige zu veröffentlichen, bestätige sie bitte, indem du auf den folgenden Link klickst:
${verifyUrl}

${SIGNATURE_TEXT}

${FOOTNOTE}`,
  });
}
