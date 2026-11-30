import Link from "next/link";
import { HiOutlineSparkles } from "react-icons/hi2";
import type { ClientJob } from "@/lib/types";
import { jobPath } from "@/lib/site";
import { formatDate } from "@/lib/format";
import FavButton from "./FavButton";
import { CategoryBadge, EmploymentBadges, ListingTypeBadge, Location } from "./JobMeta";

export default function JobCard({ job }: { job: ClientJob }) {
  return (
    <article
      className={`group relative rounded-box border bg-base-100 p-5 transition hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-primary ${
        job.highlight ? "border-warning/70 bg-warning/5 shadow-md" : "border-base-300"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            {job.highlight && (
              <span className="badge badge-sm badge-warning gap-1 font-semibold">
                <HiOutlineSparkles aria-hidden /> Top
              </span>
            )}
            <ListingTypeBadge listingType={job.listingType} />
            <CategoryBadge categoryId={job.categoryId} />
          </div>
          <h2 className="text-lg font-bold leading-snug">
            {/* Der Link deckt per ::after die ganze Karte ab, der Merken-Knopf liegt darüber */}
            <Link href={jobPath(job)} className="after:absolute after:inset-0 after:rounded-box focus:outline-none group-hover:text-primary">
              {job.title}
            </Link>
          </h2>
          <p className="mt-1 flex flex-wrap gap-x-3 text-sm">
            <span className="font-semibold text-primary">{job.company}</span>
            <span className="opacity-70">
              <Location location={job.location} />
            </span>
          </p>
        </div>
        <FavButton jobId={job.id} className="relative z-10 -mr-2 -mt-2" />
      </div>
      <p className="mt-3 line-clamp-2 text-sm opacity-80">{job.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <EmploymentBadges types={job.employmentType} />
        <time dateTime={job.created_at} className="ml-auto text-xs opacity-60">
          {formatDate(job.created_at)}
        </time>
      </div>
    </article>
  );
}
