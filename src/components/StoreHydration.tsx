"use client";

import { useEffect } from "react";
import { useFavorites } from "@/stores/favorites";
import { useSearchFilter } from "@/stores/searchFilter";
import { useApplyDraft } from "@/stores/applyDraft";
import { usePostDraft } from "@/stores/postDraft";

/** Lädt gespeicherte Werte erst nach dem ersten Rendern, damit Server und Browser gleich starten */
export default function StoreHydration() {
  useEffect(() => {
    for (const store of [useFavorites, useSearchFilter, useApplyDraft, usePostDraft]) {
      store.persist.rehydrate();
    }
  }, []);
  return null;
}
