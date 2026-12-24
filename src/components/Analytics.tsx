"use client";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

declare global { interface Window { gtag?: (...args: unknown[]) => void } }

/** Fire a GA4 event if configured. Never send client contact details to analytics (Launch Brief 05). */
export function trackEvent(action: string, label?: string) {
  if (typeof window !== "undefined" && window.gtag) window.gtag("event", action, label ? { event_label: label } : {});
}

function Pageview() {
  const pathname = usePathname();
  const params = useSearchParams();
  useEffect(() => {
    if (pathname && window.gtag) window.gtag("config", process.env.NEXT_PUBLIC_GA_ID!, { page_path: pathname + (params.toString() ? `?${params}` : "") });
  }, [pathname, params]);
  return null;
}

/** Google Analytics — only when NEXT_PUBLIC_GA_ID is set. */
export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${id}', { send_page_view: false });`}
      </Script>
      <Suspense fallback={null}><Pageview /></Suspense>
    </>
  );
}
