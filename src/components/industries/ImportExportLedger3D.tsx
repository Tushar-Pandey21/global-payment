import { useEffect, useRef } from 'react';

interface SupplierRoute {
  code: string;
  party: string;
  rail: string;
  landedTime: string;
  clearAt: number;
}

const SUPPLIER_ROUTES: SupplierRoute[] = [
  {
    code: 'USD',
    party: 'Pacific Apparel Inc · PO-891',
    rail: 'Named USD SWIFT',
    landedTime: '8 min',
    clearAt: 1.5,
  },
  {
    code: 'AED',
    party: 'Al Noor Raw Materials LLC',
    rail: 'UAEFTS',
    landedTime: '14 min',
    clearAt: 2.7,
  },
  {
    code: 'EUR',
    party: 'Stuttgart Machinery GmbH',
    rail: 'SEPA Instant',
    landedTime: '22 min',
    clearAt: 4.0,
  },
  {
    code: 'SAR',
    party: 'Riyadh Polymers Co',
    rail: 'SARIE · rate locked upfront',
    landedTime: '41 min',
    clearAt: 5.5,
  },
];

const LOOP_SEC = 10.4;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function setText(el: Element | null, value: string) {
  if (el && el.textContent !== value) {
    el.textContent = value;
  }
}

export function ImportExportLedger3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);

  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const badgeTextRef = useRef<HTMLSpanElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const rig = rigRef.current;
    if (!root || !stage || !rig) return;

    const fit = () => {
      if (root.clientWidth > 0) {
        stage.style.transform = `scale(${root.clientWidth / 600})`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    window.addEventListener('resize', fit);

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const BASE_X = 5.5;
    const BASE_Y = -12;
    let rx = BASE_X;
    let ry = BASE_Y;
    let tx = 0;
    let ty = 0;
    let hov = false;
    let visible = true;
    let time = 6.2;
    let lastNow: number | null = null;
    let rafId = 0;

    const render = (t: number) => {
      const resetPhase = !calm && t >= 9.5;
      let landedCount = 0;

      SUPPLIER_ROUTES.forEach((route, i) => {
        const rowEl = rowRefs.current[i];
        const barEl = barRefs.current[i];
        const progress = calm ? 1 : resetPhase ? 0 : clamp01(t / route.clearAt);
        const done = calm || (!resetPhase && t >= route.clearAt);
        const active = !calm && !resetPhase && !done && progress > 0.03;

        rowEl?.classList.toggle('is-active', active);
        rowEl?.classList.toggle('is-done', done);

        if (barEl) {
          barEl.style.width = `${(done ? 100 : progress * 100).toFixed(1)}%`;
          barEl.style.opacity = done || resetPhase ? '0' : '1';
        }

        setText(timeRefs.current[i], done ? route.landedTime : 'in flight');
        if (done) landedCount++;
      });

      const allDone = landedCount === SUPPLIER_ROUTES.length;
      badgeRef.current?.classList.toggle('is-ok', allDone);
      setText(
        badgeTextRef.current,
        allDone ? `${landedCount} of 4 landed` : `${landedCount} of 4 landed`
      );

      if (sheenRef.current) {
        const sweep = calm ? 1 : clamp01((t - 5.6) / 1.9);
        sheenRef.current.style.opacity = allDone && sweep < 1 ? '1' : '0';
        sheenRef.current.style.transform = `translateX(${(-140 + sweep * 780).toFixed(1)}px) skewX(-18deg)`;
      }
    };

    if (calm) {
      render(LOOP_SEC);
      rig.style.transform = `rotateX(${BASE_X}deg) rotateY(${BASE_Y}deg)`;
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', fit);
      };
    }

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

    const loop = (now: number) => {
      if (lastNow !== null && visible) {
        time = (time + Math.min(now - lastNow, 100) / 1000) % LOOP_SEC;
      }
      lastNow = now;
      render(time);

      const targetY = BASE_Y + (hov ? tx * 9 : Math.sin(now / 3300) * 2.2);
      const targetX = BASE_X + (hov ? -ty * 5.5 : Math.cos(now / 3900) * 1.2);
      ry += (targetY - ry) * 0.06;
      rx += (targetX - rx) * 0.06;
      rig.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;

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
      className="nxi"
      role="img"
      aria-label="3D Supplier Rails card clearing USD, AED, EUR, and SAR trade transfers under 60 minutes with zero correspondent deductions"
    >
      <div ref={stageRef} className="nxi-stage" aria-hidden="true">
        <div className="nxi-floor" />
        <div ref={rigRef} className="nxi-rig">
          <div className="nxi-card">
            <div className="nxi-hd">
              <div>
                <div className="nxi-lab">SUPPLIER RAILS</div>
                <div className="nxi-h">Under 60 min, every route</div>
              </div>
              <span ref={badgeRef} className="nxi-bd is-ok">
                <i />
                <span ref={badgeTextRef}>4 of 4 landed</span>
              </span>
            </div>

            <div className="nxi-list">
              {SUPPLIER_ROUTES.map((route, i) => (
                <div
                  key={route.code}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  className="nxi-row is-done"
                >
                  <span className="nxi-code">
                    {route.code}
                    <b>✓</b>
                  </span>
                  <div className="nxi-row-info">
                    <b>{route.party}</b>
                    <small>{route.rail}</small>
                  </div>
                  <span
                    ref={(el) => {
                      timeRefs.current[i] = el;
                    }}
                    className="nxi-rt"
                  >
                    {route.landedTime}
                  </span>
                  <div
                    ref={(el) => {
                      barRefs.current[i] = el;
                    }}
                    className="nxi-bar"
                  />
                </div>
              ))}
            </div>

            <div className="nxi-ft">
              <span className="nxi-dot" />
              Direct local clearing rails · Zero correspondent deductions
            </div>

            <div ref={sheenRef} className="nxi-sheen" />
          </div>
        </div>
      </div>
    </div>
  );
}
