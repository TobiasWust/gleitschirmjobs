import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PostForm from "@/components/PostForm";

export const metadata: Metadata = {
  title: "Kostenlos inserieren",
  description: "Gib kostenlos und ohne Anmeldung eine Stellenanzeige oder ein Stellengesuch für die Gleitschirmbranche auf.",
  alternates: { canonical: "/post" },
};

export default function PostPage() {
  return (
    <PageShell
      title="Anzeige aufgeben"
      intro="Kostenlos und ohne Anmeldung. Du bestätigst deine E-Mail-Adresse, wir prüfen die Anzeige kurz und schalten sie frei."
    >
      <PostForm />
    </PageShell>
  );
}
