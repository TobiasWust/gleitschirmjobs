import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

/** Seitenzahlen mit Auslassungen, z. B. 1 … 4 5 6 … 12 */
function pageItems(page: number, pageCount: number): (number | "gap")[] {
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ["gap" as const, p] : [p]));
}

export default function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Seiten" className="mt-6 flex justify-center">
      <div className="join">
        <button type="button" className="btn join-item" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Vorherige Seite">
          <HiChevronLeft />
        </button>
        {pageItems(page, pageCount).map((item, i) =>
          item === "gap" ? (
            <span key={`gap-${i}`} className="btn btn-disabled join-item">…</span>
          ) : (
            <button
              key={item}
              type="button"
              className={`btn join-item ${item === page ? "btn-primary" : ""}`}
              aria-current={item === page ? "page" : undefined}
              onClick={() => onChange(item)}
            >
              {item}
            </button>
          ),
        )}
        <button type="button" className="btn join-item" disabled={page === pageCount} onClick={() => onChange(page + 1)} aria-label="Nächste Seite">
          <HiChevronRight />
        </button>
      </div>
    </nav>
  );
}
