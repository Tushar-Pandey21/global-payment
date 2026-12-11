import { useEffect, useRef } from 'react';

const INDIA_HUB: [number, number] = [77.2, 22];
const DEST_HUBS: [number, number][] = [
  [55.3, 25.2],
  [-0.1, 51.5],
  [-74, 40.7],
  [103.8, 1.35],
  [36.8, -1.3],
  [-79.4, 43.7],
  [3.4, 6.5],
  [-46.6, -23.5],
  [139.7, 35.7],
  [28, -26.2],
];

let cachedMapDots: [number, number][] | null = null;
async function loadMapDots(): Promise<[number, number][]> {
  if (cachedMapDots) return cachedMapDots;
  const res = await fetch('/assets/land-dots.json');
  const json = (await res.json()) as { map: number[] };
  const pts: [number, number][] = [];
  for (let i = 0; i < json.map.length; i += 2) {
    pts.push([json.map[i], json.map[i + 1]]);
  }
  cachedMapDots = pts;
  return pts;
}

export function WorldMapCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dots: [number, number][] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = false;
    let lastDraw = 0;

    const getProjection = () => {
      const mw = Math.max(width * 1.05, 1100);
      const mh = mw / 2;
      const offsetX = (width - mw) / 2;
      const offsetY = -mh * 0.06;
      return {
        mw,
        project: ([lon, lat]: [number, number]): [number, number] => [
          offsetX + ((lon + 180) / 360) * mw,
          offsetY + ((90 - lat) / 180) * mh,
        ],
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      if (!width || !height) return;
      const { mw, project } = getProjection();
      ctx.clearRect(0, 0, width, height);

      const dotR = Math.max(1.2, mw / 900);
      ctx.fillStyle = '#5850FA';
      ctx.globalAlpha = 0.24;
      for (const dot of dots) {
        const [x, y] = project(dot);
        if (y < -4 || y > height + 4) continue;
        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const [hx, hy] = project(INDIA_HUB);
      DEST_HUBS.forEach((hub, i) => {
        const [dx, dy] = project(hub);
        const mx = (hx + dx) / 2;
        const my = Math.min(hy, dy) - Math.abs(dx - hx) * 0.22;

        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.quadraticCurveTo(mx, my, dx, dy);
        ctx.strokeStyle = 'rgba(180, 66, 250, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        const t = reduced ? 0.55 : (now / 3800 + i * 0.137) % 1;
        const px = (1 - t) ** 2 * hx + 2 * (1 - t) * t * mx + t ** 2 * dx;
        const py = (1 - t) ** 2 * hy + 2 * (1 - t) * t * my + t ** 2 * dy;

        ctx.fillStyle = '#B442FA';
        ctx.globalAlpha = 0.15;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(dx, dy, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = 'rgba(88, 80, 250, 0.6)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      ctx.fillStyle = 'rgba(88, 80, 250, 0.18)';
      ctx.beginPath();
      ctx.arc(hx, hy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5850FA';
      ctx.beginPath();
      ctx.arc(hx, hy, 4, 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = (now: number) => {
      if (now - lastDraw > 33) {
        lastDraw = now;
        draw(now);
      }
      if (visible && !reduced) {
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    draw(performance.now());
    loadMapDots()
      .then((pts) => {
        dots = pts;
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
      if (visible) raf = requestAnimationFrame(tick);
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
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full [mask-image:radial-gradient(ellipse_70%_26%_at_50%_24%,rgba(0,0,0,0.12)_0%,black_100%)] sm:[mask-image:radial-gradient(ellipse_30%_18%_at_50%_26%,rgba(0,0,0,0.25)_0%,black_100%)]"
    />
  );
}
