// Mail an Admin: neue Anzeige freigeben (setzt isActive auf true)

import mailer, { ADMIN_MAIL, MAIL_FROM } from "../lib/mailer";
import { releaseToken } from "../lib/releaseToken";
import { SITE_URL } from "../lib/site";
import { escapeHtml, type MailJob } from "./shared";

export default async function afterVerify({ result }: { result: MailJob }) {
  const rows = Object.entries(result)
    .map(([key, value]) => `<br>${key}: ${escapeHtml(value)}`)
    .join("\n");

  return mailer.sendMail({
    from: MAIL_FROM,
    to: ADMIN_MAIL,
    subject: "Neue Anzeige auf Gleitschirmjobs von " + result.company,
    html: `
      <h1>Neue Anzeige auf Gleitschirmjobs</h1>
      <p>Es wurde eine neue Anzeige auf Gleitschirmjobs erstellt:</p>
      <hr>${rows}<hr>
      <p>Klicke hier zum Veröffentlichen: <a href="${SITE_URL}/wu-release/${result.uuid}?token=${releaseToken(result.uuid)}">Anzeige freigeben</a></p>`,
  });
}
