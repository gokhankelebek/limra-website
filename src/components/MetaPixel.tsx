"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

// Meta (Facebook/Instagram) Pixel. PageView on every page; no form data is
// ever sent. The base code fires the first PageView;
// App Router navigations don't reload the page, so later route changes fire
// their own.
export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID || "928335230352027";

// Second pixel, added Nov 2026 for the agency's ad account. The original stays
// so its history and audiences keep working; fbq('track') reports to both.
export const META_PIXEL_ID_2 = "1624744979391453";
const PIXEL_IDS = [META_PIXEL_ID, META_PIXEL_ID_2];

type Fbq = (...args: unknown[]) => void;

// Fire a standard Meta event. A no-op when the pixel isn't loaded (local
// development, blockers). Never pass personal data in params.
export function trackPixel(event: string, params?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  (window as unknown as { fbq?: Fbq }).fbq?.("track", event, params);
}

const BASE_CODE = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');${PIXEL_IDS.map((id) => `fbq('init','${id}');`).join("")}fbq('track','PageView');`;

export default function MetaPixel() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPixel("PageView");
  }, [pathname]);

  return (
    <>
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: BASE_CODE }}
      />
      <noscript>
        {PIXEL_IDS.map((id) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={id}
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`}
          />
        ))}
      </noscript>
    </>
  );
}
