import Link from "next/link";
import { HiPlus } from "react-icons/hi2";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-base-300/70 bg-base-100/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Link href="/" className="mr-auto text-lg" aria-label="Gleitschirmjobs Startseite">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 sm:flex" aria-label="Hauptnavigation">
          <Link href="/" className="btn btn-ghost btn-sm">Anzeigen</Link>
          <Link href="/contact" className="btn btn-ghost btn-sm">Kontakt</Link>
        </nav>
        <ThemeToggle />
        <Link href="/post" className="btn btn-primary btn-sm sm:btn-md">
          <HiPlus aria-hidden className="size-4" />
          <span className="sm:hidden">Inserieren</span>
          <span className="hidden sm:inline">Kostenlos inserieren</span>
        </Link>
      </div>
    </header>
  );
}
