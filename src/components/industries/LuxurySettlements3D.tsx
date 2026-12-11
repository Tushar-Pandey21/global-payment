import { useEffect, useRef } from 'react';

interface LuxuryRow {
  code: string;
  client: string;
  sub: string;
  amount: string;
  toastSub: string;
  times: [string, string, string];
}

const LUXURY_ROWS: LuxuryRow[] = [
  {
    code: 'USD',
    client: 'Geneva Boutique Consignment',
    sub: 'Named USD SWIFT · same-day',
    amount: '+$3,20,000',
    toastSub: 'USD 3,20,000 · Named SWIFT · full net landed',
    times: ['09:41', '09:42', '09:43'],
  },
  {
    code: 'AED',
    client: 'Dubai Flagship Collector',
    sub: 'UAEFTS · verified KYB clearance',
    amount: '+AED 8,90,000',
    toastSub: 'AED 8,90,000 · UAEFTS · same-day credit',
    times: ['09:47', '09:47', '09:48'],
  },
  {
    code: 'GBP',
    client: 'Mayfair Private Acquisition',
    sub: 'Faster Payments · full net landed',
    amount: '+£1,85,000',
    toastSub: '£1,85,000 · Faster Payments · full value',
    times: ['09:52', '09:53', '09:53'],
  },
  {
    code: 'EUR',
    client: 'Milan Craft Atelier Settlement',
    sub: 'SEPA Instant · rate locked',
    amount: '€1,40,000',
    toastSub: '€1,40,000 · SEPA Instant · rate locked',
    times: ['09:58', '09:58', '09:59'],
  },
];

const STATUS_LABELS = ['Entity verified', 'Rate locked', 'Settled'] as const;
const LOOP_SEC = 11.2;

function setText(el: Element | null, value: string) {
  if (el && el.textContent !== value) {
    el.textContent = value;
  }
}

export function LuxurySettlements3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);

  const badgeTextRef = useRef<HTMLSpanElement | null>(null);
  const toastTitleRef = useRef<HTMLSpanElement | null>(null);
  const toastSubRef = useRef<HTMLSpanElement | null>(null);
  const footTextRef = useRef<HTMLSpanElement | null>(null);

  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const rig = rigRef.current;
    if (!root || !stage || !rig) return;

    const fit = () => {
      if (root.clientWidth > 0) {
        stage.style.transform = `scale(${root.clientWidth / 660})`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    window.addEventListener('resize', fit);

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const BASE_X = 6;
    const BASE_Y = -12;
    let rx = BASE_X;
    let ry = BASE_Y;
    let tx = 0;
    let ty = 0;
    let hov = false;
    let visible = true;
    let time = 7.6;
    let lastNow: number | null = null;
    let rafId = 0;

    const render = (t: number) => {
      // Smooth continuous cycle of high-value settlements without disappearing
      const slot = calm ? 3 : Math.floor(t / 2.2) % LUXURY_ROWS.length;
      const inSlot = calm ? 2.2 : t % 2.2;
      const settledCount = calm || t >= 8.2 ? 4 : Math.min(4, slot + (inSlot >= 1.25 ? 1 : 0));
      const allSettled = settledCount === 4;

      rowRefs.current.forEach((el, i) => {
        if (!el) return;
        const isActive = !calm && !allSettled && i === slot && inSlot < 1.25;
        const isDone = calm || allSettled || i < slot || (i === slot && inSlot >= 1.25);
        el.classList.toggle('is-active', isActive);
        el.classList.toggle('is-done', isDone);
      });

      const currentRow = LUXURY_ROWS[allSettled ? 0 : slot];
      stepRefs.current.forEach((el, k) => {
        if (!el) return;
        const stepThreshold = k === 0 ? 0.15 : k === 1 ? 0.65 : 1.25;
        const stepOk = calm || allSettled || inSlot >= stepThreshold;
        const stepRunning = !calm && !allSettled && !stepOk && inSlot >= stepThreshold - 0.45;
        el.classList.toggle('is-ok', stepOk);
        el.classList.toggle('is-on', stepRunning);
        setText(timeRefs.current[k], currentRow.times[k]);
      });

      setText(badgeTextRef.current, `${settledCount} settled`);
      setText(
        toastTitleRef.current,
        inSlot >= 1.25 || allSettled || calm ? 'Settlement received' : 'Clearing wire…'
      );
      setText(
        toastSubRef.current,
        inSlot >= 1.25 || allSettled || calm
          ? LUXURY_ROWS[calm ? 0 : slot].toastSub
          : `${currentRow.client} · verifying KYB & rate`
      );
      setText(
        footTextRef.current,
        allSettled
          ? 'All four settled in full · e-FIRA & Form A2 ready'
          : 'Dedicated GIFT City desk · zero correspondent cuts'
      );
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

      const targetY = BASE_Y + (hov ? tx * 9 : Math.sin(now / 3300) * 2.4);
      const targetX = BASE_X + (hov ? -ty * 6 : Math.cos(now / 3900) * 1.3);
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
      className="nxl"
      role="img"
      aria-label="3D High-Value Settlements private client ledger showing USD, AED, GBP, and EUR luxury transactions with entity verification, locked FX, and e-FIRA clearance"
    >
      <div ref={stageRef} className="nxl-stage" aria-hidden="true">
        <div className="nxl-floor" />
        <div ref={rigRef} className="nxl-rig">
          {/* Centerpiece High-Value Settlements Card */}
          <div className="nxl-pc nxl-main">
            <div className="nxl-hd">
              <div className="nxl-hd-top">
                <div className="nxl-lab">PRIVATE CLIENT LEDGER</div>
                <span className="nxl-bd">
                  <i className="nxl-bd-dot" />
                  <span ref={badgeTextRef}>4 settled</span>
                </span>
              </div>
              <div className="nxl-h">High-Value Settlements</div>
            </div>

            {LUXURY_ROWS.map((row, i) => (
              <div
                key={row.code}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className="nxl-row is-done"
              >
                <span className="nxl-code">
                  {row.code}
                  <b>✓</b>
                </span>
                <div className="nxl-row-info">
                  <b>{row.client}</b>
                  <small>{row.sub}</small>
                </div>
                <span className="nxl-amt">{row.amount}</span>
              </div>
            ))}

            <div className="nxl-ft">
              <span className="nxl-dot" />
              <span ref={footTextRef}>All four settled in full · e-FIRA &amp; Form A2 ready</span>
            </div>
          </div>

          {/* Top-right Docked Transfer Status Card (clear of heading & badge) */}
          <div className="nxl-pc nxl-tl">
            <div className="nxl-lab">TRANSFER STATUS</div>
            {STATUS_LABELS.map((label, k) => (
              <div
                key={label}
                ref={(el) => {
                  stepRefs.current[k] = el;
                }}
                className="nxl-it is-ok"
              >
                <span className="nxl-it-dot" />
                <span>{label}</span>
                <em
                  ref={(el) => {
                    timeRefs.current[k] = el;
                  }}
                >
                  {LUXURY_ROWS[0].times[k]}
                </em>
              </div>
            ))}
          </div>

          {/* Bottom-left Crisp White Settlement Toast (clear of EUR row & footer text) */}
          <div className="nxl-ts">
            <i>N</i>
            <div className="nxl-ts-copy">
              <span className="nxl-t1">
                <span ref={toastTitleRef}>Settlement received</span>
                <span className="nxl-ts-live" />
              </span>
              <span ref={toastSubRef} className="nxl-t2">
                {LUXURY_ROWS[0].toastSub}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
