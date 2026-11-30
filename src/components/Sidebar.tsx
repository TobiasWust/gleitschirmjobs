import Link from "next/link";
import { HiOutlineMegaphone, HiOutlineSparkles, HiPlus } from "react-icons/hi2";

export default function Sidebar() {
  return (
    <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-box bg-linear-to-br from-[#007f73] to-[#0b4f5c] p-5 text-white">
        <h2 className="text-lg font-bold">Personal gesucht?</h2>
        <p className="mt-1 text-sm opacity-90">
          Anzeige in zwei Minuten aufgeben. Kostenlos, ohne Konto, nach kurzer Prüfung online.
        </p>
        <Link href="/post" className="btn btn-accent btn-sm mt-4">
          <HiPlus aria-hidden /> Anzeige aufgeben
        </Link>
      </div>
      <div className="rounded-box border border-base-300 p-5">
        <h2 className="flex items-center gap-2 font-bold">
          <HiOutlineSparkles aria-hidden className="text-warning" /> Highlight-Anzeige
        </h2>
        <p className="mt-1 text-sm opacity-75">Deine Anzeige steht immer ganz oben und fällt sofort auf.</p>
        <Link href="/contact" className="link link-primary mt-3 inline-block text-sm font-semibold">
          Angebot anfragen →
        </Link>
      </div>
      <div className="rounded-box border border-dashed border-base-300 p-5">
        <h2 className="flex items-center gap-2 font-bold">
          <HiOutlineMegaphone aria-hidden className="text-primary" /> Werben auf Gleitschirmjobs
        </h2>
        <p className="mt-1 text-sm opacity-75">Erreiche Pilot:innen und Flugschulen im deutschsprachigen Raum.</p>
        <Link href="/contact" className="link link-primary mt-3 inline-block text-sm font-semibold">
          Werbung schalten →
        </Link>
      </div>
    </aside>
  );
}
