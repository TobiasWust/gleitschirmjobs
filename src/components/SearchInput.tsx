"use client";

import { HiMagnifyingGlass, HiXMark } from "react-icons/hi2";
import { useSearchFilter } from "@/stores/searchFilter";

export default function SearchInput() {
  const searchText = useSearchFilter((state) => state.searchText);
  const setSearchText = useSearchFilter((state) => state.setSearchText);

  return (
    <label className="input input-lg w-full rounded-2xl border-0 bg-base-100 text-base-content shadow-xl">
      <HiMagnifyingGlass aria-hidden className="size-5 opacity-50" />
      <input
        type="search"
        className="grow"
        placeholder="Suche nach Titel, Ort, Firma …"
        aria-label="Anzeigen durchsuchen"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      {searchText && (
        <button type="button" className="btn btn-ghost btn-sm btn-circle" aria-label="Suche leeren" onClick={() => setSearchText("")}>
          <HiXMark className="size-5" />
        </button>
      )}
    </label>
  );
}
