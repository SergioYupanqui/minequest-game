export const runtime = "nodejs";

const SVG_URL = "https://simplemaps.com/static/svg/country/pe/admin1/pe.svg";

export async function GET() {
  const res = await fetch(SVG_URL, {
    headers: {
      // Some hosts require a UA; harmless if ignored.
      "user-agent": "minequest-ancash-mvp/1.0"
    },
    // Revalidate cached response periodically.
    next: { revalidate: 60 * 60 * 24 }
  });

  if (!res.ok) {
    return new Response(`Failed to fetch map (${res.status})`, {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const svg = await res.text();

  return new Response(svg, {
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "public, max-age=3600"
    }
  });
}

