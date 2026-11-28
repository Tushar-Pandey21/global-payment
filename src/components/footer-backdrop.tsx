import { useEffect, useRef } from "react";
import { loadLandDots } from "@/pages/home/components/dotted-globe";

type LonLat = [number, number];

const INDIA: LonLat = [77.2, 22];
const destinations: LonLat[] = [
  [55.3, 25.2], // Dubai
  [-0.1, 51.5], // London
  [-74, 40.7], // New York
  [103.8, 1.35], // Singapore
  [36.8, -1.3], // Nairobi
  [-79.4, 43.7], // Toronto
  [3.4, 6.5], // Lagos
  [-46.6, -23.5], // São Paulo
  [139.7, 35.7], // Tokyo
  [28, -26.2], // Johannesburg
];

/**
 * Light dotted world map behind the footer, with payment routes arcing out
 * of India and small pulses travelling along them. Decorative only.
 */
export default function FooterBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dots: LonLat[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = false;
    let last = 0;

    // Equirectangular map, scaled to cover the width, around the CTA area.
    const map = () => {
      const mw = Math.max(w * 1.05, 1100);
      const mh = mw / 2;
      const ox = (w - mw) / 2;
      const oy = -mh * 0.06;
      return {
        mw,
        project: ([lon, lat]: LonLat): [number, number] => [
          ox + ((lon + 180) / 360) * mw,
          oy + ((90 - lat) / 180) * mh,
        ],
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      if (!w || !h) return;
      const { mw, project } = map();
      ctx.clearRect(0, 0, w, h);

      // Land as dots
      const r = Math.max(1.2, mw / 900);
      ctx.fillStyle = "#5850FA";
      ctx.globalAlpha = 0.26;
      for (const p of dots) {
        const [x, y] = project(p);
        if (y < -4 || y > h + 4) continue;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Routes from India
      const [ix, iy] = project(INDIA);
      destinations.forEach((d, i) => {
        const [dx, dy] = project(d);
        const cx = (ix + dx) / 2;
        const cy = Math.min(iy, dy) - Math.abs(dx - ix) * 0.22;
        ctx.beginPath();
        ctx.moveTo(ix, iy);
        ctx.quadraticCurveTo(cx, cy, dx, dy);
        ctx.strokeStyle = "rgba(180,66,250,0.28)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        // pulse
        const t = still ? 0.55 : ((now / 3800 + i * 0.137) % 1);
        const px = (1 - t) ** 2 * ix + 2 * (1 - t) * t * cx + t ** 2 * dx;
        const py = (1 - t) ** 2 * iy + 2 * (1 - t) * t * cy + t ** 2 * dy;
        ctx.fillStyle = "#B442FA";
        ctx.globalAlpha = 0.15;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // destination
        ctx.beginPath();
        ctx.arc(dx, dy, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = "rgba(88,80,250,0.6)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      // India
      ctx.fillStyle = "rgba(88,80,250,0.18)";
      ctx.beginPath();
      ctx.arc(ix, iy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#5850FA";
      ctx.beginPath();
      ctx.arc(ix, iy, 4, 0, Math.PI * 2);
      ctx.fill();
    };

    // ~30fps is plenty for slow pulses
    const loop = (now: number) => {
      if (now - last > 33) {
        last = now;
        draw(now);
      }
      if (visible) frame = requestAnimationFrame(loop);
    };

    resize();
    loadLandDots("map").then((d) => {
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
      if (visible) frame = requestAnimationFrame(loop);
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
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 size-full [mask-image:radial-gradient(ellipse_70%_26%_at_50%_24%,rgba(0,0,0,0.12)_0%,black_100%)] sm:[mask-image:radial-gradient(ellipse_30%_18%_at_50%_26%,rgba(0,0,0,0.25)_0%,black_100%)]"
    />
  );
}
