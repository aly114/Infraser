"use client";

import { useEffect } from "react";
import { ADSENSE_CLIENT, adsEnabled } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * A responsive display ad. Renders the AdSense <ins> only when a publisher id
 * AND a slot are configured. Otherwise: a labelled placeholder in development
 * (so layout is visible) and nothing in production.
 */
export function AdUnit({ slot, className }: { slot?: string; className?: string }) {
  const active = adsEnabled && !!slot;

  useEffect(() => {
    if (!active) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense not ready yet; ignore.
    }
  }, [active]);

  if (!active) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <div
        className={`flex min-h-24 items-center justify-center rounded-[4px] border border-dashed border-rule-strong font-mono text-xs uppercase tracking-wider text-ink-3 ${className ?? ""}`}
      >
        Spațiu publicitar
      </div>
    );
  }

  return (
    <ins
      className={`adsbygoogle block ${className ?? ""}`}
      style={{ display: "block" }}
      data-ad-client={ADSENSE_CLIENT}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
