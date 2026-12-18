import { useEffect, useRef } from 'react';
import { IllustrativeTag } from '../ui/IllustrativeTag';

export function NamedSwiftCard3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const scene = sceneRef.current;
    const card = cardRef.current;

    if (!root || !stage || !scene || !card) {
      return;
    }

    const fit = () => {
      if (root.clientWidth > 0) {
        stage.style.transform = `scale(${root.clientWidth / 640})`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    window.addEventListener('resize', fit);

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rx = -4;
    let ry = -12;
    let tx = 0;
    let ty = 0;
    let hov = false;
    let visible = true;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      hov = true;
    };
    const onLeave = () => {
      hov = false;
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

    const startTime = performance.now();
    const tick = (now: number) => {
      if (visible) {
        const elapsed = now - startTime;
        const targetY = hov ? tx * 18 - 8 : calm ? -12 : -12 + Math.sin(elapsed / 2800) * 8;
        const targetX = hov ? -ty * 10 - 4 : calm ? -4 : -4 + Math.cos(elapsed / 3400) * 3;
        ry += (targetY - ry) * 0.06;
        rx += (targetX - rx) * 0.06;

        const floatY = calm ? 0 : Math.sin(elapsed / 1500) * 5;
        scene.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(${floatY}px)`;
        card.style.setProperty('--gx', `${50 + ry * 2.6}%`);
        card.style.setProperty('--gy', `${12 - rx * 3}%`);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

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
      className="nxsc"
      role="img"
      aria-label="3D corporate Named USD SWIFT bank card titled NixaFin Fintech Pvt Ltd with SWIFT BIC and inbound MT103 wire confirmation"
    >
      <div ref={stageRef} className="nxsc-stage" aria-hidden="true">
        <div className="nxsc-floor" />

        <div ref={sceneRef} className="nxsc-scene">
          {/* Layer 3: Architectural Lavender Backing Plate */}
          <div className="nxsc-card-layer nxsc-b3" />

          {/* Layer 2: Frosted Optical Glass Credential Backing */}
          <div className="nxsc-card-layer nxsc-b2">
            <span className="nxsc-b2-ref">MT103 · UETR VERIFIED</span>
          </div>

          {/* Layer 1: Machined Sapphire-Obsidian Named Corporate Card */}
          <div ref={cardRef} className="nxsc-card-layer nxsc-b1">
            <div className="nxsc-r">
              <span className="nxsc-bank-label">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M3 9l9-6 9 6M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18" />
                </svg>
                Named USD account
              </span>
              <span className="nxsc-curr">USD</span>
            </div>

            <div className="nxsc-nm">
              Your Company Pvt Ltd
              <small>Registered in your exact legal name · Illustrative</small>
            </div>

            <div className="nxsc-r nxsc-r-foot">
              <span className="nxsc-bt">•••• 4821</span>
              <span className="nxsc-rails">SWIFT · Bank transfer</span>
            </div>
          </div>
        </div>

        {/* Floating Chip 1: SWIFT / BIC */}
        <div className="nxsc-chip nxsc-c1">
          <i>BIC</i>
          <div>
            <b>SWIFT BIC · XXXXUS33XXX</b>
            <small>Illustrative · Dedicated USD</small>
          </div>
        </div>

        {/* Floating Chip 2: Inbound MT103 Wire */}
        <div className="nxsc-chip nxsc-c2">
          <i>WIRE</i>
          <div>
            <b>Meridian Oilfield Corp</b>
            <small>+$1,45,000 · T+0* cleared · Illustrative</small>
          </div>
        </div>
        <div className="pointer-events-none absolute top-3 right-3 z-20">
          <IllustrativeTag />
        </div>
      </div>
    </div>
  );
}
