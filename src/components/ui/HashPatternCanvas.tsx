import { useEffect, useRef } from 'react';

interface HashPatternCanvasProps {
  className?: string;
  density?: number;
  baseAlpha?: number;
}

/**
 * Fin.com-inspired interactive "#" geometric grid canvas.
 * Draws hairline architectural hash marks that subtly illuminate near the cursor
 * in NixaFin Indigo (#5850FA) and Purple (#B442FA).
 */
export function HashPatternCanvas({
  className = '',
  density = 28,
  baseAlpha = 0.08,
}: HashPatternCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / density) + 1;
      const rows = Math.ceil(height / density) + 1;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const isHovering = pointerRef.current.active;

      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * density + density * 0.5;
          const y = r * density + density * 0.5;

          const wave = reduced ? 0 : Math.sin(c * 0.25 + r * 0.22 + time * 0.0011) * 0.5 + 0.5;
          let alpha = baseAlpha + wave * 0.035;
          let color = '88, 80, 250';

          if (isHovering) {
            const dx = x - px;
            const dy = y - py;
            const dist = Math.hypot(dx, dy);
            if (dist < 170) {
              const boost = (1 - dist / 170) * 0.42;
              alpha += boost;
              if (dist < 75) color = '180, 66, 250';
            }
          }

          ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.fillText('+', x, y);
        }
      }
    };

    const loop = (t: number) => {
      draw(t);
      if (!reduced && visible) {
        raf = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active:
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom,
      };
    };

    const onLeave = () => {
      pointerRef.current.active = false;
    };

    resize();
    draw(0);
    if (!reduced) {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) {
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [density, baseAlpha]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    />
  );
}
