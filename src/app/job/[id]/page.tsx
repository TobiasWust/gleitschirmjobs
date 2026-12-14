import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { HiOutlineArrowTopRightOnSquare, HiOutlineCalendar, HiOutlineGlobeAlt } from "react-icons/hi2";
import ApplyForm from "@/components/ApplyForm";
import BackLink from "@/components/BackLink";
import FavButton from "@/components/FavButton";
import { CategoryBadge, EmploymentBadges, ListingTypeBadge, Location } from "@/components/JobMeta";
import { getJob } from "@/lib/jobs";
import { jobPath, jobSlug, SITE_URL } from "@/lib/site";
import { formatDate, isDemoJob } from "@/lib/format";
import type { ClientJob } from "@/lib/types";

export const revalidate = 60;

type Props = { params: Promise<{ id: string; slug?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = await getJob(id);
  if (!job) return { robots: { index: false } };

  const description = job.description.replace(/\s+/g, " ").slice(0, 155);
  return {
    title: `${job.title} – ${job.company}`,
    description,
    alternates: { canonical: jobPath(job) },
    // Demoanzeigen zeigen nur, wie eine Anzeige aussieht, und gehören nicht in die Suche
    ...(isDemoJob(job) && { robots: { index: false, follow: true } }),
    openGraph: { title: `${job.title} – ${job.company}`, description, url: jobPath(job), type: "article" },
  };
}

const employmentTypeSchema: Record<string, string> = {
  Vollzeit: "FULL_TIME",
  Teilzeit: "PART_TIME",
  Freelance: "CONTRACTOR",
};

/** Strukturierte Daten für Google for Jobs, nur für echte Stellenangebote mit Ort */
function jobPostingSchema(job: ClientJob) {
  if (job.listingType !== "search" || !job.location || isDemoJob(job)) return null;
  const validThrough = new Date(job.created_at);
  validThrough.setMonth(validThrough.getMonth() + 6);

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description.replace(/\n/g, "<br>"),
    datePosted: job.created_at,
    validThrough: validThrough.toISOString(),
    employmentType: job.employmentType?.map((type) => employmentTypeSchema[type]).filter(Boolean),
    hiringOrganization: { "@type": "Organization", name: job.company, ...(job.companyUrl && { sameAs: job.companyUrl }) },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location } },
    directApply: true,
    url: SITE_URL + jobPath(job),
  };
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export default async function JobPage({ params }: Props) {
  const { id, slug } = await params;
  const job = await getJob(id);
  if (!job) notFound();
  // Ohne oder mit altem Slug (z. B. mit Sonderzeichen) per 301 auf die kanonische Adresse
  if (!slug || safeDecode(slug) !== jobSlug(job)) permanentRedirect(jobPath(job));

  const schema = jobPostingSchema(job);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      {schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      )}
      <BackLink />

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <article className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <ListingTypeBadge listingType={job.listingType} />
            <CategoryBadge categoryId={job.categoryId} />
            <EmploymentBadges types={job.employmentType} />
          </div>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">{job.title}</h1>

          <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <div>
              <dt className="sr-only">Inserent</dt>
              <dd className="font-semibold text-primary">{job.company}</dd>
            </div>
            {job.location && (
              <div>
                <dt className="sr-only">Ort</dt>
                <dd className="opacity-75">
                  <Location location={job.location} />
                </dd>
              </div>
            )}
            <div>
              <dt className="sr-only">Veröffentlicht</dt>
              <dd className="inline-flex items-center gap-1 opacity-75">
                <HiOutlineCalendar aria-hidden />
                <time dateTime={job.created_at}>{formatDate(job.created_at)}</time>
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-2">
            <FavButton jobId={job.id} withLabel className="btn-sm" />
            {job.companyUrl && (
              <a className="btn btn-sm btn-ghost" href={job.companyUrl} target="_blank" rel="noopener noreferrer nofollow">
                <HiOutlineGlobeAlt aria-hidden /> Website
              </a>
            )}
            {job.jobUrl && (
              <a className="btn btn-sm btn-ghost" href={job.jobUrl} target="_blank" rel="noopener noreferrer nofollow">
                Ausschreibung auf externer Seite <HiOutlineArrowTopRightOnSquare aria-hidden />
              </a>
            )}
          </div>

          <div className="mt-8 max-w-prose whitespace-pre-line break-words text-base leading-relaxed">{job.description}</div>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-box border border-base-300 bg-base-200/60 p-5">
            <h2 className="text-lg font-bold">Kontakt aufnehmen</h2>
            <p className="mt-1 text-sm opacity-75">Deine Nachricht geht direkt an {job.company}.</p>
            <ApplyForm jobId={job.id} company={job.company} isDemo={isDemoJob(job)} />
          </div>
        </aside>
      </div>
    </main>
  );
}
