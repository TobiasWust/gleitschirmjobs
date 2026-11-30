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
      <section className="relative overflow-hidden bg-linear-to-br from-[#007f73] via-[#00897d] to-[#0b4f5c] text-white">
        <Canopy />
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

/** Angedeuteter Gleitschirm als Hintergrund-Deko */
function Canopy() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 300"
      className="pointer-events-none absolute -right-24 -top-6 w-[42rem] max-w-none text-white opacity-[0.12] sm:-right-10"
    >
      <path d="M40 150 Q300 -40 560 150 Q300 40 40 150Z" fill="currentColor" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const x = 70 + i * 57.5;
        return <line key={i} x1={x} y1={150 - Math.sin((i / 8) * Math.PI) * 88} x2="300" y2="290" stroke="currentColor" strokeWidth="1.5" />;
      })}
      <circle cx="300" cy="292" r="7" fill="currentColor" />
    </svg>
  );
}
