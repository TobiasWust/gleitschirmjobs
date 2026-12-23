"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

type CountVars = { path: string; title: string; referrer: string };

declare global {
  interface Window {
    goatcounter?: { count?: (vars: CountVars) => void };
  }
}

/** Links aus E-Mails enthalten geheime IDs und dürfen nicht in die Statistik */
const PRIVATE_PATHS = /^\/(delete|verify|wu-release)(\/|$)/;

/** Nur fremde Herkunftsseiten melden: Eigene könnten eine geheime ID enthalten */
function externalReferrer() {
  return document.referrer.startsWith(location.origin) ? "" : document.referrer;
}

/** Cookielose Statistik. Zählt selbst, weil count.js Seitenwechsel im Browser nicht bemerkt. */
export default function GoatCounter() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const isPrivate = PRIVATE_PATHS.test(pathname);

  useEffect(() => {
    if (!ready || isPrivate) return;
    // Kurz warten, bis Next.js den neuen Seitentitel gesetzt hat
    const timer = setTimeout(() => {
      window.goatcounter?.count?.({ path: pathname, title: document.title, referrer: externalReferrer() });
    }, 300);
    return () => clearTimeout(timer);
  }, [ready, isPrivate, pathname]);

  if (process.env.NODE_ENV !== "production" || isPrivate) return null;

  return (
    <Script
      src="https://gc.zgo.at/count.js"
      data-goatcounter="https://gleitschirmjobs.goatcounter.com/count"
      data-goatcounter-settings='{"no_onload": true}'
      onReady={() => setReady(true)}
    />
  );
}
