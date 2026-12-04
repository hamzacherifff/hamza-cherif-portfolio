// Builds public/images/journey-land.svg: a line-art coastline for the journey map.
// Data: Natural Earth (public domain) via the world-atlas package (ISC). Run: npm run make:map
// The projection MUST match src/lib/journey-projection.ts (same constants, same formula).
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";

const W = 760;
const H = 300;
const LON0 = -130;
const LON1 = 60;
const LAT0 = 64;
const K = Math.cos((40 * Math.PI) / 180); // standard parallel: keeps shapes close to true proportions
const LAT1 = LAT0 - ((LON1 - LON0) * K * H) / W;
const px = (lon) => ((lon - LON0) / (LON1 - LON0)) * W;
const py = (lat) => ((LAT0 - lat) / (LAT0 - LAT1)) * H;

const scale = process.argv[2] ?? "50m";
const topo = JSON.parse(readFileSync(new URL(`../node_modules/world-atlas/land-${scale}.json`, import.meta.url), "utf8"));
const land = feature(topo, topo.objects.land);

const M = 20; // margin outside the frame that is still drawn, so strokes leave the frame cleanly
const inside = ([x, y]) => x > -M && x < W + M && y > -M && y < H + M;
const parts = [];

for (const f of land.features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    for (const ring of poly) {
      let cur = [];
      let prevLon = null;
      const flush = () => {
        if (cur.length > 1) parts.push(cur);
        cur = [];
      };
      for (const [lon, lat] of ring) {
        if (prevLon !== null && Math.abs(lon - prevLon) > 180) flush(); // antimeridian
        prevLon = lon;
        const p = [px(lon), py(lat)];
        if (!inside(p)) {
          if (cur.length) cur.push(p);
          flush();
          continue;
        }
        const last = cur[cur.length - 1];
        if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < 1.4) continue; // under ~1.5 px: invisible at this size
        cur.push(p);
      }
      flush();
    }
  }
}

const n = (v) => Math.round(v * 10) / 10;
const d = parts
  .filter((pts) => pts.length > 4) // drops specks (tiny islands) that read as noise
  .map((pts) => {
    let s = `M${n(pts[0][0])} ${n(pts[0][1])}`;
    let lx = n(pts[0][0]);
    let ly = n(pts[0][1]);
    for (const [x, y] of pts.slice(1)) {
      s += `l${n(x - lx)} ${n(y - ly)}`;
      lx = n(lx + n(x - lx));
      ly = n(ly + n(y - ly));
    }
    return s;
  })
  .join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="#000" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round"/></svg>\n`;
writeFileSync(new URL("../public/images/journey-land.svg", import.meta.url), svg);
console.log(`journey-land.svg: ${parts.length} strokes, ${(svg.length / 1024).toFixed(1)} KiB (land-${scale})`);
