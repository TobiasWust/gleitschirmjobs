"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { HiBuildingOffice, HiOutlineMagnifyingGlass, HiOutlineStar, HiStar, HiUser } from "react-icons/hi2";
import categories, { getCategoryNameById } from "@/lib/categories";
import type { ClientJob } from "@/lib/types";
import { useFavorites } from "@/stores/favorites";
import { useSearchFilter } from "@/stores/searchFilter";
import JobCard from "./JobCard";
import Pagination from "./Pagination";
import { LIST_URL_KEY } from "./BackLink";

const ITEMS_PER_PAGE = 10;

const listingTypes = [
  { value: null, label: "Alle", icon: null },
  { value: "search", label: "Stellenangebote", icon: HiBuildingOffice },
  { value: "offer", label: "Stellengesuche", icon: HiUser },
] as const;

function matchesSearch(job: ClientJob, query: string) {
  if (!query) return true;
  const haystack = [
    job.title,
    job.company,
    job.location,
    job.description,
    getCategoryNameById(job.categoryId),
    ...(job.employmentType ?? []),
  ]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

export default function JobBoard({ jobs }: { jobs: ClientJob[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const listingType = searchParams.get("listingType");
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const favs = useFavorites((state) => state.favs);
  const cleanUpFavs = useFavorites((state) => state.cleanUpFavs);
  const searchText = useSearchFilter((state) => state.searchText.trim());
  const onlyFavs = useSearchFilter((state) => state.onlyFavs);
  const toggleOnlyFavs = useSearchFilter((state) => state.toggleOnlyFavs);
  const setSearchText = useSearchFilter((state) => state.setSearchText);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = searchParams.toString();
    sessionStorage.setItem(LIST_URL_KEY, query ? `${pathname}?${query}` : pathname);
  }, [pathname, searchParams]);

  useEffect(() => {
    if (jobs.length) cleanUpFavs(jobs.map((job) => job.id));
  }, [jobs, cleanUpFavs]);

  /** Filter landen per replaceState in der URL: kein Neuladen, Zurück-Taste bleibt sauber */
  const setParams = (changes: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === null) params.delete(key);
      else params.set(key, value);
    }
    const query = params.toString();
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  };

  const filteredJobs = useMemo(
    () =>
      jobs
        .filter((job) => !onlyFavs || favs.includes(job.id))
        .filter((job) => !listingType || job.listingType === listingType)
        .filter((job) => !category || getCategoryNameById(job.categoryId) === category)
        .filter((job) => matchesSearch(job, searchText))
        // Highlights zuerst, sonst bleibt die Reihenfolge (neueste zuerst)
        .sort((a, b) => Number(Boolean(b.highlight)) - Number(Boolean(a.highlight))),
    [jobs, onlyFavs, favs, listingType, category, searchText],
  );

  const pageCount = Math.max(1, Math.ceil(filteredJobs.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const pageJobs = filteredJobs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Wenn Filter die Trefferzahl verkleinern, auf die letzte vorhandene Seite springen
  useEffect(() => {
    if (page !== currentPage) {
      const params = new URLSearchParams(searchParams.toString());
      if (currentPage === 1) params.delete("page");
      else params.set("page", String(currentPage));
      const query = params.toString();
      window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
    }
  }, [page, currentPage, pathname, searchParams]);

  const changePage = (newPage: number) => {
    setParams({ page: newPage === 1 ? null : String(newPage) });
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const hasFilters = Boolean(category || listingType || onlyFavs || searchText);
  const resetFilters = () => {
    setParams({ category: null, listingType: null, page: null });
    setSearchText("");
    if (onlyFavs) toggleOnlyFavs();
  };

  return (
    <section aria-label="Anzeigen" className="min-w-0">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Anzeigenart" className="join">
            {listingTypes.map(({ value, label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                aria-pressed={listingType === value}
                className={`btn btn-sm join-item ${listingType === value ? "btn-primary" : "btn-soft"}`}
                onClick={() => setParams({ listingType: value, page: null })}
              >
                {Icon && <Icon aria-hidden />}
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-pressed={onlyFavs}
            className={`btn btn-sm ${onlyFavs ? "btn-warning" : "btn-soft"}`}
            onClick={toggleOnlyFavs}
          >
            {onlyFavs ? <HiStar aria-hidden /> : <HiOutlineStar aria-hidden />}
            Merkliste
            <span className="badge badge-sm" suppressHydrationWarning>
              {favs.length}
            </span>
          </button>
        </div>

        <div
          role="group"
          aria-label="Kategorie"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          <button
            type="button"
            aria-pressed={!category}
            className={`btn btn-sm shrink-0 rounded-full ${!category ? "btn-neutral" : "btn-outline border-base-300"}`}
            onClick={() => setParams({ category: null, page: null })}
          >
            Alle Bereiche
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              title={c.description}
              aria-pressed={category === c.name}
              className={`btn btn-sm shrink-0 rounded-full ${category === c.name ? "btn-neutral" : "btn-outline border-base-300"}`}
              onClick={() => setParams({ category: c.name, page: null })}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div ref={listRef} className="mt-6 flex scroll-mt-24 items-baseline justify-between gap-4">
        <p className="text-sm opacity-70" aria-live="polite">
          {filteredJobs.length} {filteredJobs.length === 1 ? "Anzeige" : "Anzeigen"} gefunden
        </p>
        {hasFilters && (
          <button type="button" className="link link-primary text-sm" onClick={resetFilters}>
            Filter zurücksetzen
          </button>
        )}
      </div>

      {pageJobs.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-3">
          {pageJobs.map((job) => (
            <li key={job.id}>
              <JobCard job={job} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3 flex flex-col items-center gap-3 rounded-box border border-dashed border-base-300 px-6 py-14 text-center">
          <HiOutlineMagnifyingGlass aria-hidden className="size-10 opacity-40" />
          <h2 className="text-lg font-bold">
            {jobs.length === 0 ? "Gerade sind keine Anzeigen online" : "Keine passenden Anzeigen"}
          </h2>
          <p className="max-w-sm text-sm opacity-70">
            {onlyFavs && favs.length === 0
              ? "Deine Merkliste ist noch leer. Mit dem Stern merkst du dir Anzeigen auf diesem Gerät."
              : "Probier andere Filter oder gib selbst eine Anzeige auf. Das ist kostenlos."}
          </p>
          <div className="flex gap-2">
            {hasFilters && (
              <button type="button" className="btn btn-sm" onClick={resetFilters}>
                Filter zurücksetzen
              </button>
            )}
            <Link href="/post" className="btn btn-primary btn-sm">
              Anzeige aufgeben
            </Link>
          </div>
        </div>
      )}

      <Pagination page={currentPage} pageCount={pageCount} onChange={changePage} />
    </section>
  );
}
