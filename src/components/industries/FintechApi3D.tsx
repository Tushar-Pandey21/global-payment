import { useEffect, useRef } from 'react';

interface PartnerNode {
  code: string;
  name: string;
  sub: string;
  cy: number;
  top: number;
  targetY: number;
}

const PARTNERS: PartnerNode[] = [
  { code: 'BANK', name: 'Sponsor bank', sub: 'Contract + integration', top: 64, cy: 91, targetY: 242 },
  { code: 'LIC', name: 'Local licence', sub: 'Contract + integration', top: 140, cy: 167, targetY: 257 },
  { code: 'KYC', name: 'KYC vendor', sub: 'Contract + integration', top: 216, cy: 243, targetY: 272 },
  { code: 'FX', name: 'FX provider', sub: 'Contract + integration', top: 292, cy: 319, targetY: 287 },
  { code: 'PAY', name: 'Payout partner', sub: 'Contract + integration', top: 368, cy: 395, targetY: 302 },
  { code: 'AML', name: 'Compliance tool', sub: 'Contract + integration', top: 444, cy: 471, targetY: 317 },
];

const LOOP_SEC = 9.5;

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function seg(t: number, a: number, b: number) {
  return clamp01((t - a) / (b - a));
}

function cubicEaseInOut(p: number) {
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
}

function setText(el: Element | null, value: string) {
  if (el && el.textContent !== value) {
    el.textContent = value;
  }
}

export function FintechApi3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const capRef = useRef<HTMLDivElement | null>(null);
  const capTextRef = useRef<HTMLSpanElement | null>(null);
  const nxRef = useRef<HTMLDivElement | null>(null);
  const prodRef = useRef<HTMLDivElement | null>(null);
  const prodLedRef = useRef<HTMLSpanElement | null>(null);
  const prodSubRef = useRef<HTMLSpanElement | null>(null);
  const cleanTrackRef = useRef<SVGPathElement | null>(null);
  const cleanCoreRef = useRef<SVGPathElement | null>(null);
  const wireRefs = useRef<(SVGPathElement | null)[]>([]);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pulseRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const world = worldRef.current;
    const capEl = capRef.current;
    const nxEl = nxRef.current;
    const prodEl = prodRef.current;
    const cleanTrack = cleanTrackRef.current;
    const cleanCore = cleanCoreRef.current;

    if (!root || !stage || !world || !capEl || !nxEl || !prodEl || !cleanTrack || !cleanCore) {
      return;
    }

    const wireLens = wireRefs.current.map((p) => (p ? p.getTotalLength() : 360));

    const fit = () => {
      if (root.clientWidth > 0) {
        stage.style.transform = `scale(${root.clientWidth / 660})`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    window.addEventListener('resize', fit);

    const render = (t: number) => {
      const c = cubicEaseInOut(seg(t, 4.2, 5.6));
      const out = seg(t, 8.6, LOOP_SEC);

      world.style.opacity = String(Math.min(seg(t, 0, 0.4), 1 - out));

      wireRefs.current.forEach((p, i) => {
        if (!p) return;
        const len = wireLens[i] ?? 360;
        const draw = cubicEaseInOut(seg(t, i * 0.14, 1.35 + i * 0.14));
        p.style.strokeDasharray = String(len);
        p.style.strokeDashoffset = String(len * (1 - draw));
        p.style.opacity = String(0.72 * (1 - c));
      });

      chipRefs.current.forEach((ch, i) => {
        if (!ch) return;
        const baseZ = i % 2 ? 26 : -8;
        const dy = (280 - PARTNERS[i].cy) * c * 0.82;
        ch.style.opacity = String((1 - c) * seg(t, i * 0.08, 0.45 + i * 0.08));
        ch.style.transform = `translate3d(${118 * c}px, ${dy}px, ${baseZ - baseZ * c}px) scale(${
          1 - 0.48 * c
        })`;
      });

      nxEl.style.opacity = String(c);
      nxEl.style.transform = `translateZ(${54 * c}px) scale(${0.82 + 0.18 * c})`;

      cleanTrack.style.opacity = String(c);
      cleanCore.style.opacity = String(c);

      const unified = c > 0.95;
      pulseRefs.current.forEach((dot, i) => {
        if (!dot) return;
        dot.setAttribute('cx', String(404 + 60 * ((t * 0.72 + i / 3) % 1)));
        dot.style.opacity = unified ? '1' : '0';
      });

      capEl.classList.toggle('ok', unified);
      prodEl.classList.toggle('ok', unified);
      prodLedRef.current?.classList.toggle('ok', unified);
      setText(
        capTextRef.current,
        unified ? '1 API · 1 integration · live in weeks' : '6 partners · 6 contracts · months'
      );
      setText(prodSubRef.current, unified ? 'Embedded payments · Live' : '6 brittle integrations');
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render(7);
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', fit);
      };
    }

    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;
    let time = 0;
    let last: number | null = null;
    let visible = true;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
    };
    const onLeave = () => {
      mx = 0;
      my = 0;
    };
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      });
      io.observe(root);
    }

    const loop = (now: number) => {
      if (last !== null && visible) {
        time = (time + Math.min(now - last, 100) / 1000) % LOOP_SEC;
      }
      last = now;
      render(time);
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      world.style.transform = `rotateY(${-10 + cx * 12}deg) rotateX(${2.5 - cy * 6}deg)`;
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener('resize', fit);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="nxk"
      role="img"
      aria-label="Illustration: six separate banking partner integrations collapse into a single NixaFin API connected to your fintech product"
    >
      <div ref={stageRef} className="nxk-stage" aria-hidden="true">
        <div ref={capRef} className="nxk-cap">
          <span className="nxk-cap-pill">
            <i className="nxk-cap-dot" />
            <span ref={capTextRef}>6 partners · 6 contracts · months</span>
          </span>
        </div>

        <div ref={worldRef} className="nxk-w">
          <svg className="nxk-svg" viewBox="0 0 660 560">
            {PARTNERS.map((p, i) => {
              const offset = i % 2 ? -140 : 140;
              return (
                <path
                  key={p.code}
                  ref={(el) => {
                    wireRefs.current[i] = el;
                  }}
                  d={`M180 ${p.cy} C330 ${556 - p.cy} 330 ${p.cy + offset} 468 ${p.targetY}`}
                  stroke="#d95368"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              );
            })}

            <path
              ref={cleanTrackRef}
              d="M400 280 H468"
              stroke="#eeedff"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              ref={cleanCoreRef}
              d="M400 280 H468"
              stroke="#5850fa"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {[0, 1, 2].map((i) => (
              <circle
                key={`pulse-${i}`}
                ref={(el) => {
                  pulseRefs.current[i] = el;
                }}
                r="4.5"
                cy="280"
                fill="#ffffff"
                stroke="#4a42e8"
                strokeWidth="2.5"
              />
            ))}
          </svg>

          {PARTNERS.map((p, i) => (
            <div
              key={p.code}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              className="nxk-chip"
              style={{ top: `${p.top}px` }}
            >
              <span className="nxk-chip-code">{p.code}</span>
              <div className="nxk-chip-text">
                <strong>{p.name}</strong>
                <small>{p.sub}</small>
              </div>
              <span className="nxk-pin" />
            </div>
          ))}

          {/* NixaFin Unified API Hub */}
          <div ref={nxRef} className="nxk-nx">
            <div className="nxk-nx-head">
              <b>NixaFin</b>
              <span className="nxk-nx-status">ACTIVE</span>
            </div>
            <small>API on request · 10 currencies + INR</small>
            <em>POST /v1/…</em>
          </div>

          {/* Your Fintech Product Hardware Node */}
          <div ref={prodRef} className="nxk-prod">
            <div className="nxk-prod-port" />
            <div className="nxk-prod-top">
              <small>YOUR FINTECH</small>
              <span ref={prodLedRef} className="nxk-prod-led" />
            </div>
            <b>Your product</b>
            <span ref={prodSubRef}>6 brittle integrations</span>
          </div>
        </div>
      </div>
    </div>
  );
}
