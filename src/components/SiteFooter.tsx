import Link from "next/link";
import { GiHearts } from "react-icons/gi";
import Logo from "./Logo";
import { SITE_TAGLINE } from "@/lib/site";

const columns = [
  {
    title: "Für Inserierende",
    links: [
      { href: "/post", label: "Anzeige aufgeben" },
      { href: "/contact", label: "Highlight-Anzeige" },
      { href: "/contact", label: "Werbung schalten" },
    ],
  },
  {
    title: "Informationen",
    links: [
      { href: "/contact", label: "Kontakt" },
      { href: "/privacy", label: "Datenschutz" },
      { href: "/imprint", label: "Impressum" },
      { href: "https://www.gleitschirmfunk.de/", label: "Gleitschirmfunk" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-16 bg-neutral text-neutral-content">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo className="text-lg" />
          <p className="max-w-xs text-sm opacity-75">
            {SITE_TAGLINE} Für Flugschulen, Tandemunternehmen, Werkstätten und alle, die dort arbeiten wollen.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} className="flex flex-col gap-2 text-sm" aria-label={column.title}>
            <h2 className="mb-1 text-xs font-bold uppercase tracking-wider opacity-60">{column.title}</h2>
            {column.links.map((link) => (
              <Link key={link.label} href={link.href} className="link link-hover opacity-90">
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="border-t border-neutral-content/10 py-5 text-center text-sm opacity-70">
        © 2024–{new Date().getFullYear()} · Made with <GiHearts aria-label="Liebe" className="inline text-wuorange" /> by{" "}
        <a className="link" rel="noopener noreferrer" target="_blank" href="https://www.wust.dev">
          Wust
        </a>
      </div>
    </footer>
  );
}
