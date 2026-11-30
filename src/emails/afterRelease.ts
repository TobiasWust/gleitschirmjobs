// Mail an Inserierende: Anzeige ist veröffentlicht

import mailer, { MAIL_FROM } from "../lib/mailer";
import { jobUrl } from "../lib/site";
import { deleteUrl, type MailJob, jobDetailsHtml, jobDetailsText, SIGNATURE_HTML, SIGNATURE_TEXT } from "./shared";

const INTRO =
  "Herzlichen Glückwunsch! Deine Anzeige ist jetzt live und für alle Besucher von Gleitschirmjobs.de sichtbar. Wir wünschen dir viel Erfolg bei der Suche!";

export default async function afterRelease({ result }: { result: MailJob }) {
  const url = jobUrl(result);

  return mailer.sendMail({
    from: MAIL_FROM,
    to: result.email,
    subject: "Anzeige auf Gleitschirmjobs veröffentlicht!",
    html: `
      <h1>Deine Anzeige auf Gleitschirmjobs.de wurde veröffentlicht!</h1>
      <p>${INTRO}</p>
      <p><a href="${url}">Zur Anzeige</a></p>
      <p>Hier sind die Details zu deiner veröffentlichten Anzeige:</p>
      ${jobDetailsHtml(result)}
      <p>Falls du die Anzeige löschen möchtest, kannst du das jederzeit über den folgenden Link tun:</p>
      <p><a href="${deleteUrl(result)}">Anzeige löschen</a></p>
      <p>Wir freuen uns, dich auf deinem Weg zu begleiten. Viel Erfolg mit deiner Anzeige!</p>
      ${SIGNATURE_HTML}`,
    text: `Deine Anzeige auf Gleitschirmjobs.de wurde veröffentlicht!

${INTRO}

Zur Anzeige: ${url}

Hier sind die Details zu deiner veröffentlichten Anzeige:
${jobDetailsText(result)}

Falls du die Anzeige löschen möchtest, kannst du das jederzeit über den folgenden Link tun:
${deleteUrl(result)}

Wir freuen uns, dich auf deinem Weg zu begleiten. Viel Erfolg mit deiner Anzeige!

${SIGNATURE_TEXT}`,
  });
}
