import { getCategoryNameById } from "../lib/categories";
import { SITE_URL } from "../lib/site";
import type { Job } from "../lib/types";

/** Nutzereingaben landen in HTML-Mails, also immer escapen */
export function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const listingTypeNames: Record<string, string> = {
  search: "Stellenangebot (Arbeitgebende)",
  offer: "Stellengesuch (Arbeitende)",
};

/** Job inkl. E-Mail, wie er aus der Datenbank kommt (die Spalte fehlt in den generierten Typen) */
export type MailJob = Job & { email: string };

export type ApplyFormData = { name: string; email: string; message: string };

export const deleteUrl = (job: Pick<Job, "uuid">) => `${SITE_URL}/delete/${job.uuid}`;

function jobDetails(job: Job) {
  return [
    ["Typ", listingTypeNames[job.listingType ?? ""] ?? job.listingType],
    ["Titel", job.title],
    ["Unternehmen", job.company],
    ["Website", job.companyUrl],
    ["Ort", job.location],
    ["Beschreibung", job.description],
    ["Externer Link", job.jobUrl],
    ["Kategorie", getCategoryNameById(job.categoryId)],
    ["Beschäftigungsart", job.employmentType?.join(", ")],
  ] as const;
}

export function jobDetailsHtml(job: Job) {
  const items = jobDetails(job)
    .filter(([, value]) => value)
    .map(([label, value]) => {
      const isLink = label === "Website" || label === "Externer Link";
      const safe = escapeHtml(value);
      return `<li><strong>${label}:</strong> ${isLink ? `<a href="${safe}">${safe}</a>` : safe}</li>`;
    });
  return `<ul>${items.join("")}</ul>`;
}

export function jobDetailsText(job: Job) {
  return jobDetails(job)
    .filter(([, value]) => value)
    .map(([label, value]) => `    ${label}: ${value}`)
    .join("\n");
}

export const SIGNATURE_HTML = "<p>Mit besten Grüßen,<br>Dein Team von Gleitschirmjobs</p>";
export const SIGNATURE_TEXT = "Mit besten Grüßen,\nDein Team von Gleitschirmjobs";
