/**
 * Google AdSense config — entirely optional so the site still deploys with zero
 * environment variables. Set NEXT_PUBLIC_ADSENSE_CLIENT (e.g. "ca-pub-1234...")
 * in the environment to enable ads. These NEXT_PUBLIC_* values are inlined at
 * build time.
 */
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";

/** True only when a real AdSense publisher id is configured. */
export const adsEnabled = ADSENSE_CLIENT.startsWith("ca-pub-");

/**
 * Optional manual ad-unit slot ids (created in the AdSense dashboard). When a
 * slot is empty, the corresponding <AdUnit> stays inert and Auto Ads (if turned
 * on in AdSense) handle placement instead.
 */
export const adSlots = {
  article: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE ?? "",
  list: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LIST ?? "",
};
