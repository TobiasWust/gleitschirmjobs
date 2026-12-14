import type { MetadataRoute } from "next";
import { getActiveJobs } from "@/lib/jobs";
import { isDemoJob } from "@/lib/format";
import { jobPath, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = (await getActiveJobs()) ?? [];
  const pages = ["", "/post", "/contact", "/imprint", "/privacy"].map((p) => ({ url: `${SITE_URL}${p || "/"}` }));
  return [...pages, ...jobs.filter((job) => !isDemoJob(job)).map((job) => ({ url: `${SITE_URL}${jobPath(job)}`, lastModified: job.created_at }))];
}
