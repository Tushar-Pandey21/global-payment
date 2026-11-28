// Precompute land dots once, so browsers don't run point-in-polygon tests.
import { readFileSync, writeFileSync } from "node:fs";
import { geoContains } from "d3-geo";
import { feature } from "topojson-client";
const [, , root, out] = process.argv;
const topo = JSON.parse(
  readFileSync(`${root}/node_modules/world-atlas/land-110m.json`, "utf8"),
);
const land = feature(topo, topo.objects.land);
const grid = (step, latMin, latMax) => {
  const pts = [];
  for (let lat = latMin; lat <= latMax; lat += step) {
    const lonStep = step / Math.max(Math.cos((lat * Math.PI) / 180), 0.2);
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (geoContains(land, [lon, lat])) {
        pts.push(Math.round(lon * 10) / 10, Math.round(lat * 10) / 10);
      }
    }
  }
  return pts;
};
const data = { globe: grid(3.2, -78, 80), map: grid(2, -58, 80) };
writeFileSync(out, JSON.stringify(data));
console.log("globe", data.globe.length / 2, "map", data.map.length / 2);
