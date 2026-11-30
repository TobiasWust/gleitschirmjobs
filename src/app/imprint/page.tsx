import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = { title: "Impressum", alternates: { canonical: "/imprint" } };

export default function Imprint() {
  return (
    <PageShell title="Impressum">
      <div className="prose max-w-none prose-headings:mt-8 prose-a:text-primary">
        <p>§ 5 TMG</p>

        <p>Tobias Wust<br />
          Vor den Kämpen 20<br />
          30851 Langenhagen</p>

        <p>
          <b>Kontakt: </b> <Link className="link" href="/contact">Bitte nutzen Sie das Kontaktformular.</Link> <br />
          <b>Mail:</b> Webmaster (at) tobiaswust.de<br />
          <b>USt-IdNr.:</b> DE317980584
        </p>
      </div>
    </PageShell>
  )
}
