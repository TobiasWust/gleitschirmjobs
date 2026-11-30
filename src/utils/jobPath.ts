import slugify from "slugify";

export const SITE_URL = "https://www.gleitschirmjobs.de";

/** Kanonischer Pfad einer Anzeige (gleich für Links, Canonical und Sitemap) */
export function jobPath(job: { id: number; company: string; title: string }) {
  return `/job/${job.id}/${slugify(job.company)}-${slugify(job.title)}`;
}
