import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ApplyDraft = {
  name: string;
  email: string;
  message: string;
};

type ApplyDraftState = ApplyDraft & {
  update: (patch: Partial<ApplyDraft>) => void;
  clearMessage: () => void;
};

/** Name und E-Mail bleiben für die nächste Nachricht gespeichert */
export const useApplyDraft = create<ApplyDraftState>()(
  persist(
    (set) => ({
      name: "",
      email: "",
      message: "",
      update: (patch) => set(patch),
      clearMessage: () => set({ message: "" }),
    }),
    {
      name: "applyStore",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ name, email, message }) => ({ name, email, message }),
      skipHydration: true,
    },
  ),
);
