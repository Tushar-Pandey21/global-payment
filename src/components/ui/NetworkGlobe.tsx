import { useEffect, useRef } from 'react';
import { geoDistance, geoInterpolate, geoOrthographic } from 'd3-geo';

const HUBS: Record<string, [number, number]> = {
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

const ARCS = (
  [
    ['mumbai', 'dubai'],
    ['mumbai', 'london'],
    ['mumbai', 'singapore'],
    ['dubai', 'nairobi'],
    ['riyadh', 'london'],
    ['london', 'newYork'],
    ['newYork', 'saoPaulo'],
    ['singapore', 'tokyo'],
  ] as const
).map(([from, to], idx) => {
  const interp = geoInterpolate(HUBS[from], HUBS[to]);
  return {
    pts: Array.from({ length: 49 }, (_, i) => interp(i / 48)),
    lift: 0.04 + geoDistance(HUBS[from], HUBS[to]) * 0.06,
    offset: (idx * 0.29) % 1,
  };
});

let cachedDots: [number, number][] | null = null;
async function loadGlobeDots(): Promise<[number, number][]> {
  if (cachedDots) return cachedDots;
  const res = await fetch('/assets/land-dots.json');
  const json = (await res.json()) as { globe: number[] };
  const pts: [number, number][] = [];
  for (let i = 0; i < json.globe.length; i += 2) {
    pts.push([json.globe[i], json.globe[i + 1]]);
  }
  cachedDots = pts;
  return pts;
}

export function NetworkGlobe({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const projection = geoOrthographic().clipAngle(90);
    let dots: [number, number][] = [];
    let size = 0;
    let lon = 55;
    let raf = 0;
    let visible = false;
    let lastTs = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      if (!size) return;
      const r = size / 2;
      const scale = size * 0.45;
      projection.scale(scale).translate([r, r]).rotate([-lon, -18]);
      const center: [number, number] = [lon, 18];

      ctx.clearRect(0, 0, size, size);

      const grad = ctx.createRadialGradient(r - scale * 0.3, r - scale * 0.35, scale * 0.1, r, r, scale);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.7, '#EEEDFF');
      grad.addColorStop(1, '#DCD9FF');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(r, r, scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(88,80,250,0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#4A42E8';
      for (const pt of dots) {
        const d = geoDistance(pt, center);
        if (d > Math.PI / 2 - 0.02) continue;
        const proj = projection(pt);
        if (!proj) continue;
        const lum = Math.cos(d);
        ctx.globalAlpha = 0.25 + lum * 0.75;
        ctx.beginPath();
        ctx.arc(proj[0], proj[1], (0.8 + lum * 1.1) * (size / 320), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const projectElevated = (pt: [number, number], lift: number): [number, number] | null => {
        if (geoDistance(pt, center) > Math.PI / 2) return null;
        const p = projection(pt);
        return p ? [r + (p[0] - r) * (1 + lift), r + (p[1] - r) * (1 + lift)] : null;
      };

      for (const arc of ARCS) {
        const n = arc.pts.length - 1;
        const projected = arc.pts.map((pt, i) =>
          projectElevated(pt, Math.sin((Math.PI * i) / n) * arc.lift)
        );
        ctx.beginPath();
        let started = false;
        for (const p of projected) {
          if (p) {
            if (started) ctx.lineTo(p[0], p[1]);
            else ctx.moveTo(p[0], p[1]);
            started = true;
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(180,66,250,0.55)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        const progress = reduced ? 0.6 : (time / 2600 + arc.offset) % 1;
        const pulse = projected[Math.round(progress * n)];
        if (pulse) {
          ctx.fillStyle = '#B442FA';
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

      for (const hub of Object.values(HUBS)) {
        if (geoDistance(hub, center) > Math.PI / 2 - 0.05) continue;
        const p = projection(hub);
        if (p) {
          ctx.beginPath();
          ctx.arc(p[0], p[1], 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = '#B442FA';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 64);
      lastTs = now;
      lon += (6 * dt) / 1000;
      draw(now);
      if (visible && !reduced) {
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    draw(performance.now());
    loadGlobeDots()
      .then((loaded) => {
        dots = loaded;
        draw(performance.now());
      })
      .catch(() => {});

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !reduced;
      cancelAnimationFrame(raf);
      if (visible) {
        lastTs = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Globe turning slowly, with payments moving between India, the Middle East, Africa, Europe, Asia and the Americas"
      className={className}
    />
  );
}
