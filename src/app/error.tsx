"use client";

import { HiOutlineExclamationTriangle } from "react-icons/hi2";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <HiOutlineExclamationTriangle aria-hidden className="mx-auto size-14 text-warning" />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Kurze Turbulenz</h1>
      <p className="mt-3 text-lg opacity-80">Die Anzeigen konnten gerade nicht geladen werden. Bitte versuch es gleich noch einmal.</p>
      <button type="button" className="btn btn-primary mt-8" onClick={reset}>Nochmal versuchen</button>
    </main>
  );
}
