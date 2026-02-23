export const runtime = "nodejs";

const GEOJSON_URL =
  "https://raw.githubusercontent.com/josedaniel-cb/limites-peru-geojson/master/LIM_PROVINCIAL_PERU_MIN.json";

type GeoJSONFeature = {
  type: "Feature";
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: unknown;
  };
  properties: Record<string, unknown>;
};

type GeoJSON = {
  type: "FeatureCollection";
  features: GeoJSONFeature[];
};

function normalize(input: string) {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function forEachCoord(geom: GeoJSONFeature["geometry"], cb: (lon: number, lat: number) => void) {
  if (geom.type === "Polygon") {
    for (const ring of geom.coordinates as number[][][]) {
      for (const [lon, lat] of ring) cb(lon, lat);
    }
    return;
  }
  // MultiPolygon
  for (const poly of geom.coordinates as number[][][][]) {
    for (const ring of poly) {
      for (const [lon, lat] of ring) cb(lon, lat);
    }
  }
}

function projectFactory(bounds: { minLon: number; maxLon: number; minLat: number; maxLat: number }) {
  const pad = 40;
  const w = 1000;
  const h = 1000;
  const spanLon = bounds.maxLon - bounds.minLon || 1;
  const spanLat = bounds.maxLat - bounds.minLat || 1;
  const sx = (w - pad * 2) / spanLon;
  const sy = (h - pad * 2) / spanLat;
  const s = Math.min(sx, sy);
  const innerW = spanLon * s;
  const innerH = spanLat * s;
  const ox = (w - innerW) / 2;
  const oy = (h - innerH) / 2;

  return (lon: number, lat: number) => {
    const x = ox + (lon - bounds.minLon) * s;
    const y = oy + (bounds.maxLat - lat) * s;
    return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
  };
}

function polygonToPath(
  geom: GeoJSONFeature["geometry"],
  project: (lon: number, lat: number) => { x: number; y: number }
) {
  const parts: string[] = [];
  const pushRing = (ring: number[][]) => {
    if (!ring.length) return;
    const first = project(ring[0][0], ring[0][1]);
    let d = `M ${first.x} ${first.y}`;
    for (let i = 1; i < ring.length; i++) {
      const p = project(ring[i][0], ring[i][1]);
      d += ` L ${p.x} ${p.y}`;
    }
    d += " Z";
    parts.push(d);
  };

  if (geom.type === "Polygon") {
    for (const ring of geom.coordinates as number[][][]) pushRing(ring);
    return parts.join(" ");
  }

  for (const poly of geom.coordinates as number[][][][]) {
    for (const ring of poly) pushRing(ring);
  }
  return parts.join(" ");
}

function centroidOfGeometry(
  geom: GeoJSONFeature["geometry"],
  project: (lon: number, lat: number) => { x: number; y: number }
) {
  // Simple centroid: average of outer ring points (good enough for labels/pins).
  let sumX = 0;
  let sumY = 0;
  let n = 0;

  const addRing = (ring: number[][]) => {
    for (const [lon, lat] of ring) {
      const p = project(lon, lat);
      sumX += p.x;
      sumY += p.y;
      n++;
    }
  };

  if (geom.type === "Polygon") {
    const outer = (geom.coordinates as number[][][])[0] ?? [];
    addRing(outer);
  } else {
    const firstPoly = (geom.coordinates as number[][][][])[0] ?? [];
    const outer = firstPoly[0] ?? [];
    addRing(outer);
  }

  if (!n) return { x: 500, y: 500 };
  return { x: Number((sumX / n).toFixed(2)), y: Number((sumY / n).toFixed(2)) };
}

export async function GET() {
  const res = await fetch(GEOJSON_URL, {
    headers: { "user-agent": "minequest-ancash-mvp/1.0" },
    cache: "no-store"
  });

  if (!res.ok) {
    return new Response(`Failed to fetch geojson (${res.status})`, {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const data = (await res.json()) as GeoJSON;

  const ancashFeatures = (data.features ?? []).filter((f) => {
    const dep = typeof f.properties?.NOMBDEP === "string" ? (f.properties.NOMBDEP as string) : "";
    return normalize(dep) === "ancash";
  });

  if (!ancashFeatures.length) {
    return new Response("No Ancash features found.", {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  let minLon = Infinity,
    maxLon = -Infinity,
    minLat = Infinity,
    maxLat = -Infinity;

  for (const f of ancashFeatures) {
    forEachCoord(f.geometry, (lon, lat) => {
      minLon = Math.min(minLon, lon);
      maxLon = Math.max(maxLon, lon);
      minLat = Math.min(minLat, lat);
      maxLat = Math.max(maxLat, lat);
    });
  }

  const project = projectFactory({ minLon, maxLon, minLat, maxLat });

  const provinces = ancashFeatures.map((f) => {
    const id = String(f.properties?.IDPROV ?? f.properties?.CCPP ?? f.properties?.OBJECTID ?? "");
    const name = String(f.properties?.NOMBPROV ?? "Provincia");
    const d = polygonToPath(f.geometry, project);
    const centroid = centroidOfGeometry(f.geometry, project);
    return { id, name, d, centroid };
  });

  return Response.json(
    {
      viewBox: "0 0 1000 1000",
      provinces
    },
    {
      headers: {
        "cache-control": "public, max-age=3600"
      }
    }
  );
}

