import Script from "next/script";
import { ADSENSE_CLIENT, adsEnabled } from "@/lib/ads";

/** Loads the AdSense library site-wide (also enables Auto Ads). No-op when unset. */
export function AdScript() {
  if (!adsEnabled) return null;
  return (
    <Script
      id="adsbygoogle-loader"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
    />
  );
}
