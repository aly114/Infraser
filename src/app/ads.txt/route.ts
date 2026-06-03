import { ADSENSE_CLIENT, adsEnabled } from "@/lib/ads";

// Prerendered at build from the (build-time) NEXT_PUBLIC_ADSENSE_CLIENT value.
export const dynamic = "force-static";

export function GET() {
  const body = adsEnabled
    ? // ca-pub-XXXX -> pub-XXXX
      `google.com, ${ADSENSE_CLIENT.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`
    : "# Set NEXT_PUBLIC_ADSENSE_CLIENT to generate a valid ads.txt\n";

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
