import Link from "next/link";
import { MdParagliding } from "react-icons/md";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <MdParagliding aria-hidden className="mx-auto size-16 text-primary" />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Hier ist niemand gelandet</h1>
      <p className="mt-3 text-lg opacity-80">
        Die Seite gibt es nicht. Wenn du einer Anzeige gefolgt bist, wurde sie wahrscheinlich gelöscht oder ist nicht mehr aktuell.
      </p>
      <Link href="/" className="btn btn-primary mt-8">Zu den aktuellen Anzeigen</Link>
    </main>
  );
}
