"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics({
  measurementId,
  tagManagerId,
}: {
  measurementId: string;
  tagManagerId: string;
}) {
  const pathname = usePathname();
  const isValidTagManagerId = /^GTM-[A-Z0-9]+$/i.test(tagManagerId);
  const isValidMeasurementId = /^G-[A-Z0-9]+$/i.test(measurementId);
  const useTagManager = isValidTagManagerId;
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (useTagManager || !isValidMeasurementId || !pathname || !window.gtag) return;
    if (lastPath.current === null) {
      lastPath.current = pathname;
      return;
    }
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [isValidMeasurementId, pathname, useTagManager]);

  if (useTagManager) {
    return <>
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || []; window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'}); var firstScript = document.getElementsByTagName('script')[0]; var gtmScript = document.createElement('script'); gtmScript.async = true; gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=${tagManagerId}'; firstScript.parentNode.insertBefore(gtmScript, firstScript);`,
        }}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${tagManagerId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>;
  }

  if (!isValidMeasurementId) return null;

  return <>
    <Script
      id="google-analytics-init"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `window.dataLayer = window.dataLayer || []; window.gtag = function(){window.dataLayer.push(arguments);}; window.gtag('js', new Date()); window.gtag('config', '${measurementId}', { send_page_view: false }); window.gtag('event', 'page_view', { page_path: window.location.pathname, page_location: window.location.href, page_title: document.title });`,
      }}
    />
    <Script
      id="google-analytics-src"
      strategy="afterInteractive"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
    />
  </>;
}
