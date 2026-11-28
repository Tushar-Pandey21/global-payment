import { useEffect, useRef } from "react";
import { geoDistance, geoInterpolate, geoOrthographic } from "d3-geo";
// Land dots are precomputed by scripts/gen-land-dots.mjs, so the browser
// doesn't run thousands of point-in-polygon tests on load.
import dotsUrl from "@/data/land-dots.json?url";

type LonLat = [number, number];

const TILT = -18;
const START_LON = 55; // Middle East / India facing the viewer
const SPEED = 6; // degrees per second

const cities: Record<string, LonLat> = {
  mumbai: [72.9, 19.1],
  dubai: [55.3, 25.2],
  london: [-0.1, 51.5],
  nairobi: [36.8, -1.3],
  singapore: [103.8, 1.35],
  riyadh: [46.7, 24.7],
  newYork: [-74, 40.7],
  saoPaulo: [-46.6, -23.5],
  tokyo: [139.7, 35.7],
};
const routes: [string, string][] = [
  ["mumbai", "dubai"],
  ["mumbai", "london"],
  ["mumbai", "singapore"],
  ["dubai", "nairobi"],
  ["riyadh", "london"],
  ["london", "newYork"],
  ["newYork", "saoPaulo"],
  ["singapore", "tokyo"],
];

// Great-circle points for every route, computed once.
const arcs = routes.map(([a, b], i) => {
  const f = geoInterpolate(cities[a], cities[b]);
  return {
    pts: Array.from({ length: 49 }, (_, s) => f(s / 48) as LonLat),
    lift: 0.04 + geoDistance(cities[a], cities[b]) * 0.06,
    offset: (i * 0.29) % 1,
  };
});

// Land dots, fetched once and shared between every map on the page.
type DotSet = "globe" | "map";
let dotsPromise: Promise<Record<DotSet, LonLat[]>> | null = null;
export function loadLandDots(set: DotSet = "globe") {
  dotsPromise ??= fetch(dotsUrl)
    .then((r) => r.json())
    .then((raw: Record<DotSet, number[]>) => {
      const unpack = (flat: number[]) => {
        const out: LonLat[] = [];
        for (let i = 0; i < flat.length; i += 2) {
          out.push([flat[i], flat[i + 1]]);
        }
        return out;
      };
      return { globe: unpack(raw.globe), map: unpack(raw.map) };
    });
  return dotsPromise.then((d) => d[set]);
}

/**
 * Dotted globe that turns slowly, with payments travelling along routes.
 * Pauses off screen and stays still with reduced motion.
 */
export default function DottedGlobe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const projection = geoOrthographic().clipAngle(90);
    let dots: LonLat[] = [];
    let size = 0;
    let lon = START_LON;
    let frame = 0;
    let visible = false;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      if (!size) return;
      const c = size / 2;
      const r = size * 0.47;
      projection.scale(r).translate([c, c]).rotate([-lon, TILT]);
      const centre: LonLat = [lon, -TILT];
      ctx.clearRect(0, 0, size, size);

      // Sphere
      const g = ctx.createRadialGradient(
        c - r * 0.3,
        c - r * 0.35,
        r * 0.1,
        c,
        c,
        r,
      );
      g.addColorStop(0, "#FFFFFF");
      g.addColorStop(0.7, "#EEEDFF");
      g.addColorStop(1, "#DCD9FF");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(88,80,250,0.15)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Land dots, smaller and fainter towards the rim
      ctx.fillStyle = "#4A42E8";
      for (const p of dots) {
        const d = geoDistance(p, centre);
        if (d > Math.PI / 2 - 0.02) continue;
        const xy = projection(p);
        if (!xy) continue;
        const facing = Math.cos(d);
        ctx.globalAlpha = 0.25 + facing * 0.75;
        ctx.beginPath();
        ctx.arc(
          xy[0],
          xy[1],
          (0.8 + facing * 1.1) * (size / 320),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Routes, lifted off the surface, with a travelling pulse
      const lifted = (p: LonLat, h: number): [number, number] | null => {
        if (geoDistance(p, centre) > Math.PI / 2) return null;
        const xy = projection(p);
        if (!xy) return null;
        return [c + (xy[0] - c) * (1 + h), c + (xy[1] - c) * (1 + h)];
      };
      for (const arc of arcs) {
        const n = arc.pts.length - 1;
        const pts = arc.pts.map((p, i) =>
          lifted(p, Math.sin((Math.PI * i) / n) * arc.lift)
        );
        ctx.beginPath();
        let pen = false;
        for (const pt of pts) {
          if (!pt) {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(pt[0], pt[1]);
          else ctx.moveTo(pt[0], pt[1]);
          pen = true;
        }
        ctx.strokeStyle = "rgba(180,66,250,0.55)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        const t = still ? 0.6 : (now / 2600 + arc.offset) % 1;
        const pulse = pts[Math.round(t * n)];
        if (pulse) {
          ctx.fillStyle = "#B442FA";
          ctx.globalAlpha = 0.25;
          ctx.beginPath();
          ctx.arc(pulse[0], pulse[1], 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(pulse[0], pulse[1], 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cities
      for (const p of Object.values(cities)) {
        if (geoDistance(p, centre) > Math.PI / 2 - 0.05) continue;
        const xy = projection(p);
        if (!xy) continue;
        ctx.beginPath();
        ctx.arc(xy[0], xy[1], 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = "#B442FA";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      lon += (SPEED * dt) / 1000;
      draw(now);
      if (visible) frame = requestAnimationFrame(loop);
    };

    resize();
    draw(performance.now());
    loadLandDots().then((d) => {
      dots = d;
      draw(performance.now());
    }).catch(() => {});

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !still;
      cancelAnimationFrame(frame);
      if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Globe turning slowly, with payments moving between India, the Middle East, Africa, Europe, Asia and the Americas"
      className={className}
    />
  );
}
