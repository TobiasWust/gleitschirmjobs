import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type FavoritesState = {
  favs: number[];
  toggleFav: (jobId: number) => void;
  /** Entfernt gemerkte Anzeigen, die nicht mehr online sind */
  cleanUpFavs: (activeJobIds: number[]) => void;
};

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      favs: [],
      toggleFav: (jobId) =>
        set(({ favs }) => ({
          favs: favs.includes(jobId) ? favs.filter((id) => id !== jobId) : [...favs, jobId],
        })),
      cleanUpFavs: (activeJobIds) =>
        set(({ favs }) => ({ favs: favs.filter((id) => activeJobIds.includes(id)) })),
    }),
    {
      name: "favStore",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
