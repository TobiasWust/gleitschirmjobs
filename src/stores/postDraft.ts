import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { ListingType } from "@/lib/types";

export type PostDraft = {
  listingType: ListingType;
  title: string;
  company: string;
  companyUrl: string;
  location: string;
  message: string;
  jobUrl: string;
  categoryId: number;
  fulltime: boolean;
  parttime: boolean;
  freelance: boolean;
  email: string;
};

const emptyDraft: PostDraft = {
  listingType: "search",
  title: "",
  company: "",
  companyUrl: "",
  location: "",
  message: "",
  jobUrl: "",
  categoryId: 0,
  fulltime: false,
  parttime: false,
  freelance: false,
  email: "",
};

type PostDraftState = PostDraft & {
  update: (patch: Partial<PostDraft>) => void;
  /** Nach dem Absenden leeren, Kontaktdaten bleiben für die nächste Anzeige */
  reset: () => void;
};

export const usePostDraft = create<PostDraftState>()(
  persist(
    (set) => ({
      ...emptyDraft,
      update: (patch) => set(patch),
      reset: () =>
        set(({ company, companyUrl, email, location }) => ({ ...emptyDraft, company, companyUrl, email, location })),
    }),
    {
      name: "postStore",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) =>
        Object.fromEntries(Object.keys(emptyDraft).map((key) => [key, state[key as keyof PostDraft]])) as PostDraft,
      skipHydration: true,
    },
  ),
);
