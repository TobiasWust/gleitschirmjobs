import slugify from "slugify";

export const SITE_URL = "https://www.gleitschirmjobs.de";
export const SITE_NAME = "Gleitschirmjobs";
export const SITE_TAGLINE = "Die Jobbörse für Gleitschirmfliegende.";

/** Kanonischer Pfad einer Anzeige (gleich für Links, Canonical, Sitemap und E-Mails) */
export function jobPath(job: { id: number; company: string; title: string }) {
  return `/job/${job.id}/${slugify(job.company)}-${slugify(job.title)}`;
}

export function jobUrl(job: { id: number; company: string; title: string }) {
  return SITE_URL + jobPath(job);
}
