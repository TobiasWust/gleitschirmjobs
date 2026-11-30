import Link from "next/link";
import { HiOutlineCheckCircle, HiOutlineExclamationTriangle } from "react-icons/hi2";

/** Rückmeldung nach Klick auf einen Link aus einer E-Mail (bestätigen, löschen, freigeben) */
export default function ResultMessage({
  title,
  error,
  children,
}: {
  title: string;
  error?: string | null;
  children?: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      {error ? (
        <HiOutlineExclamationTriangle aria-hidden className="mx-auto size-14 text-error" />
      ) : (
        <HiOutlineCheckCircle aria-hidden className="mx-auto size-14 text-success" />
      )}
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">{error ? "Das hat nicht geklappt" : title}</h1>
      <div className="mt-4 space-y-2 text-lg opacity-80">
        {error ? (
          <>
            <p>Bitte versuch es später noch einmal oder schreib uns über das Kontaktformular.</p>
            <p className="text-sm opacity-70">Technische Info: {error}</p>
          </>
        ) : (
          children
        )}
      </div>
      <div className="mt-8 flex justify-center gap-2">
        <Link href="/" className="btn btn-primary">Zu den Anzeigen</Link>
        {error && <Link href="/contact" className="btn btn-ghost">Kontakt</Link>}
      </div>
    </main>
  );
}
