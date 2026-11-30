import type { Metadata } from "next";
import { Suspense } from "react";
import { HiOutlineCheckBadge } from "react-icons/hi2";
import { getActiveJobs } from "@/lib/jobs";
import JobBoard from "@/components/JobBoard";
import JobCard from "@/components/JobCard";
import SearchInput from "@/components/SearchInput";
import Sidebar from "@/components/Sidebar";

// Neue und gelöschte Anzeigen tauchen spätestens nach einer Minute auf
export const revalidate = 60;

// Filter (?category=…&listingType=…&page=…) sind keine eigenen Seiten für Google
export const metadata: Metadata = { alternates: { canonical: "/" } };

const promises = ["Kostenlos", "Ohne Anmeldung", "Deutschland & Österreich"];

export default async function Home() {
  const jobs = await getActiveJobs();

  return (
    <main>
      <section className="relative overflow-hidden bg-[#0b4f5c] text-white">
        <HeroBackground />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:pt-16">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur">
            <span className="size-2 rounded-full bg-accent" />
            {jobs.length} {jobs.length === 1 ? "Anzeige" : "Anzeigen"} online
          </p>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl">
            Die Jobbörse für Gleitschirmfliegende
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">
            Fluglehrer:innen, Tandempilot:innen, Büro und Werkstatt: Hier finden Flugschulen und Pilot:innen zusammen.
          </p>
          <div className="mt-8 max-w-2xl">
            <SearchInput />
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/90">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-1.5">
                <HiOutlineCheckBadge aria-hidden className="size-5 text-accent" />
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 lg:grid-cols-[1fr_18rem]">
        {/* Bis die Filter aus der URL im Browser feststehen: erste Seite direkt im HTML (auch für Suchmaschinen) */}
        <Suspense fallback={<StaticJobList jobs={jobs} />}>
          <JobBoard jobs={jobs} />
        </Suspense>
        <Sidebar />
      </div>
    </main>
  );
}

function StaticJobList({ jobs }: { jobs: Awaited<ReturnType<typeof getActiveJobs>> }) {
  const firstPage = [...jobs].sort((a, b) => Number(Boolean(b.highlight)) - Number(Boolean(a.highlight))).slice(0, 10);
  return (
    <section aria-label="Anzeigen" className="min-w-0">
      <ul className="mt-[7.5rem] flex flex-col gap-3">
        {firstPage.map((job) => (
          <li key={job.id}>
            <JobCard job={job} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Illustration Alpental mit Gleitschirmen, links abgedunkelt für den Text */
function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <picture>
        <source media="(max-width: 640px)" type="image/avif" srcSet="/img/hero-mobile-480.avif 480w, /img/hero-mobile-753.avif 753w" sizes="100vw" />
        <source media="(max-width: 640px)" type="image/webp" srcSet="/img/hero-mobile-480.webp 480w, /img/hero-mobile-753.webp 753w" sizes="100vw" />
        <source type="image/avif" srcSet="/img/hero-480.avif 480w, /img/hero-960.avif 960w, /img/hero-1440.avif 1440w, /img/hero-1672.avif 1672w" sizes="100vw" />
        <img
          src="/img/hero-960.webp"
          srcSet="/img/hero-480.webp 480w, /img/hero-960.webp 960w, /img/hero-1440.webp 1440w, /img/hero-1672.webp 1672w"
          sizes="100vw"
          width={1672}
          height={941}
          alt=""
          fetchPriority="high"
          className="size-full bg-[#168d89] object-cover object-[70%_25%]"
        />
      </picture>
      {/* Kontrast für Überschrift und Suche */}
      <div className="absolute inset-0 bg-linear-to-r from-[#0b4f5c]/85 via-[#0b4f5c]/45 to-transparent max-sm:bg-[#0b4f5c]/55" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#0b4f5c]/40 to-transparent" />
    </div>
  );
}
