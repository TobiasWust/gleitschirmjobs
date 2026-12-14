import slugify from "slugify";

export const SITE_URL = "https://www.gleitschirmjobs.de";
export const SITE_NAME = "Gleitschirmjobs";
export const SITE_TAGLINE = "Die Jobbörse für Gleitschirmfliegende.";

/** Kanonischer Pfad einer Anzeige (gleich für Links, Canonical, Sitemap und E-Mails) */
export function jobPath(job: { id: number; company: string; title: string }) {
  return `/job/${job.id}/${jobSlug(job)}`;
}

/** Nur Buchstaben, Ziffern und Bindestriche, damit Link, Canonical und Sitemap gleich kodiert sind */
export function jobSlug(job: { company: string; title: string }) {
  return `${slugify(job.company, { strict: true })}-${slugify(job.title, { strict: true })}`;
}

export function jobUrl(job: { id: number; company: string; title: string }) {
  return SITE_URL + jobPath(job);
}
