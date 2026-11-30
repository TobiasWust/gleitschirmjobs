"use client";

import { HiOutlineStar, HiStar } from "react-icons/hi2";
import { useFavorites } from "@/stores/favorites";

export default function FavButton({ jobId, withLabel = false, className = "" }: { jobId: number; withLabel?: boolean; className?: string }) {
  const isFav = useFavorites((state) => state.favs.includes(jobId));
  const toggleFav = useFavorites((state) => state.toggleFav);
  const label = isFav ? "Von der Merkliste entfernen" : "Merken";

  return (
    <button
      type="button"
      className={`btn ${withLabel ? "" : "btn-circle btn-ghost"} ${className}`}
      aria-pressed={isFav}
      aria-label={withLabel ? undefined : label}
      title="Wird auf deinem Gerät gemerkt"
      onClick={() => toggleFav(jobId)}
    >
      {isFav ? <HiStar aria-hidden className="size-5 text-warning" /> : <HiOutlineStar aria-hidden className="size-5" />}
      {withLabel && (isFav ? "Gemerkt" : "Merken")}
    </button>
  );
}
