import type { Metadata } from "next";

// Bestätigungs- und Löschlinks aus E-Mails gehören nicht in die Suche
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
