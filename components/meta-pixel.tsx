"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// The existing Talbetal data source selected in the logged-in Meta account.
// An environment value can still override this for a separate deployment.
const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "2419577928857122";

declare global {
  interface Window { fbq?: (...args: unknown[]) => void; }
}

export function MetaPixel() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);
  useEffect(() => {
    if (pathname && typeof window.fbq === "function" && lastTrackedPath.current !== pathname) {
      window.fbq("track", "PageView");
      lastTrackedPath.current = pathname;
    }
  }, [pathname]);
  if (!pixelId) return null;
  return <>
    <Script id="meta-pixel" strategy="afterInteractive" onReady={() => {
      // The base code below sends the first PageView. The route effect only
      // needs to send events after a client-side navigation.
      if (pathname) lastTrackedPath.current = pathname;
    }}>{`
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init','${pixelId}');
      fbq('track','PageView');
    `}</Script>
    <noscript><img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`} /></noscript>
  </>;
}
