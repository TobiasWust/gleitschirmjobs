"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiArrowLeft } from "react-icons/hi2";

export const LIST_URL_KEY = "gsj:listUrl";

/** Zurück zur Liste mit den zuletzt gesetzten Filtern (siehe JobBoard) */
export default function BackLink() {
  const router = useRouter();

  return (
    <Link
      href="/"
      className="btn btn-ghost btn-sm -ml-3"
      onClick={(e) => {
        const listUrl = sessionStorage.getItem(LIST_URL_KEY);
        if (listUrl && listUrl !== "/") {
          e.preventDefault();
          router.push(listUrl);
        }
      }}
    >
      <HiArrowLeft aria-hidden /> Alle Anzeigen
    </Link>
  );
}
