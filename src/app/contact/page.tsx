import type { Metadata } from "next";
import { HiOutlineChatBubbleLeftRight, HiOutlineMegaphone, HiOutlineSparkles, HiOutlineUserGroup } from "react-icons/hi2";
import ContactForm from "@/components/ContactForm";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Fragen, Feedback, Highlight-Anzeigen oder Werbung auf Gleitschirmjobs: Schreib uns.",
  alternates: { canonical: "/contact" },
};

const topics = [
  { icon: HiOutlineSparkles, text: "Highlight-Anzeigen, die immer ganz oben stehen" },
  { icon: HiOutlineMegaphone, text: "Werbung auf unserer Website" },
  { icon: HiOutlineUserGroup, text: "Partnerschaften" },
  { icon: HiOutlineChatBubbleLeftRight, text: "Feedback, Fehler und Ideen" },
];

export default function ContactPage() {
  return (
    <PageShell title="Kontakt" intro="Fragen, Anregungen oder Feedback? Schreib uns, wir freuen uns auf deine Nachricht." width="max-w-5xl">
      <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-bold">Dabei helfen wir dir gern</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {topics.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-content-center rounded-field bg-primary/10 text-primary">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="pt-1.5">{text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm opacity-75">Für Highlight-Anzeigen und Werbung bekommst du ein unverbindliches Angebot.</p>
        </div>
        <ContactForm />
      </div>
    </PageShell>
  );
}
