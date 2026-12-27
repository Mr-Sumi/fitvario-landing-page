// Built per request on purpose: Vercel adds a Content-Disposition header to
// files in public/ and to static routes, and ad crawlers expect plain text only.
export const dynamic = "force-dynamic";

const APP_ADS = "google.com, pub-8595231966607549, DIRECT, f08c47fec0942fa0\n";

export function GET() {
  return new Response(APP_ADS, {
    headers: {
      "Content-Type": "text/plain; charset=UTF-8",
      "Cache-Control": "private, max-age=0",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
