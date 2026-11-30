import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StoreHydration from "@/components/StoreHydration";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { themeScript } from "@/lib/theme";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

const description =
  "Die Jobbörse für Gleitschirmfliegende im deutschsprachigen Raum. Finde Jobs als Fluglehrer:in, Tandempilot:in, im Büro oder in der Werkstatt in Deutschland und Österreich. Kostenlos und ohne Anmeldung.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} – ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE_NAME,
    title: `${SITE_NAME} – ${SITE_TAGLINE}`,
    description,
    images: [{ url: "/logo.jpg", width: 512, height: 512, alt: SITE_NAME }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1819" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <Script id="theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="flex min-h-dvh flex-col bg-base-100 font-sans text-base-content antialiased">
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 btn btn-sm">
          Zum Inhalt springen
        </a>
        <SiteHeader />
        <div id="inhalt" className="flex-1">
          {children}
        </div>
        <SiteFooter />
        <StoreHydration />
      </body>
      <GoogleAnalytics gaId="G-E1TYV6R9DM" />
    </html>
  );
}
