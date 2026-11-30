import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type SearchFilterState = {
  searchText: string;
  onlyFavs: boolean;
  setSearchText: (searchText: string) => void;
  toggleOnlyFavs: () => void;
};

/** Kategorie, Anzeigenart und Seite stehen in der URL, Suche und Merkliste hier */
export const useSearchFilter = create<SearchFilterState>()(
  persist(
    (set) => ({
      searchText: "",
      onlyFavs: false,
      setSearchText: (searchText) => set({ searchText }),
      toggleOnlyFavs: () => set(({ onlyFavs }) => ({ onlyFavs: !onlyFavs })),
    }),
    {
      name: "searchFilterStore",
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ searchText, onlyFavs }) => ({ searchText, onlyFavs }),
      skipHydration: true,
    },
  ),
);
