import { useEffect, useRef, type CSSProperties } from 'react';

interface BatchRow {
  recipient: string;
  rail: string;
  amount: string;
}

interface CorridorBin {
  code: string;
  rail: string;
  amt: string;
  accent: string;
  dark: string;
  top: number;
  centerY: number;
}

const BATCH_ROWS: BatchRow[] = [
  { recipient: 'Kite Commerce Pvt Ltd', rail: 'UPI', amount: '₹4,80,000' },
  { recipient: 'Al Noor Logistics LLC', rail: 'Bank transfer', amount: 'AED 21,666' },
  { recipient: 'Harbor Systems Pte', rail: 'FAST', amount: 'SGD 14,500' },
  { recipient: 'Apex Cloud Inc', rail: 'SWIFT', amount: '$18,400' },
  { recipient: 'Harbor Systems Pte', rail: 'Bank transfer', amount: 'SGD 145,000' },
  { recipient: 'Rhein Precision KG', rail: 'Bank transfer', amount: '€9,340' },
  { recipient: 'Thames Retail Ltd', rail: 'FPS', amount: '£6,900' },
  { recipient: 'Nordic Trade GmbH', rail: 'Bank transfer', amount: '€11,250' },
  { recipient: 'Gulf Supply Co', rail: 'Bank transfer', amount: 'AED 8,200' },
];

const CORRIDOR_BINS: CorridorBin[] = [
  { code: 'IN', rail: 'UPI & RTGS', amt: '₹3,92,00,000', accent: '#5850fa', dark: '#3830c9', top: 64, centerY: 110 },
  { code: 'AED', rail: 'Bank transfer', amt: 'AED 4,18,000', accent: '#0b8894', dark: '#075c65', top: 176, centerY: 222 },
  { code: 'SGD', rail: 'FAST', amt: 'SGD 4,80,000', accent: '#7c3aed', dark: '#5222a8', top: 288, centerY: 334 },
  { code: 'USD', rail: 'SWIFT', amt: '$5,10,000', accent: '#d4880c', dark: '#8e5806', top: 400, centerY: 446 },
];

const LOOP_SEC = 10.4;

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

export function PspBatchScanner3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const capRef = useRef<HTMLDivElement | null>(null);
  const capTextRef = useRef<HTMLSpanElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const countRef = useRef<HTMLElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);

  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const binRefs = useRef<(HTMLDivElement | null)[]>([]);
  const binAmtRefs = useRef<(HTMLElement | null)[]>([]);
  const binStateRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const routeRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const world = worldRef.current;
    const capEl = capRef.current;
    const beam = beamRef.current;
    const countEl = countRef.current;
    const badgeEl = badgeRef.current;

    if (!root || !stage || !world || !capEl || !beam || !countEl || !badgeEl) {
      return;
    }

    const fit = () => {
      if (root.clientWidth > 0) {
        stage.style.transform = `scale(${root.clientWidth / 660})`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    window.addEventListener('resize', fit);

    const SCAN_TOP = 54;
    const ROW_H = 35;

    const render = (t: number) => {
      const out = seg(t, 9.6, LOOP_SEC);
      world.style.opacity = String(Math.min(seg(t, 0, 0.4), 1 - out));

      const sc = seg(t, 1.0, 4.0);
      beam.style.top = `${SCAN_TOP + sc * ROW_H * BATCH_ROWS.length - 44}px`;
      beam.style.opacity = sc > 0 && sc < 1 ? '1' : '0';

      rowRefs.current.forEach((r, i) => {
        r?.classList.toggle('on', t >= 1 + ((i + 0.5) / BATCH_ROWS.length) * 3 && out < 0.3);
      });

      setText(countEl, Math.round(1420 * sc).toLocaleString('en-US'));
      const accepted = t >= 4.2 && out < 0.3;
      setText(badgeEl, accepted ? '202 Accepted' : 'Processing');
      badgeEl.className = `nxb-bdg${accepted ? ' ok' : ''}`;

      let activeCount = 0;
      CORRIDOR_BINS.forEach((b, i) => {
        const s = 4.6 + i * 0.42;
        const e = cubicEaseInOut(seg(t, s, s + 0.95));
        const done = t >= s + 0.95 && out < 0.3;
        const flying = e > 0 && e < 1;

        const chipEl = chipRefs.current[i];
        if (chipEl) {
          chipEl.style.opacity = flying ? '1' : '0';
          const px = 382 + (462 - 382) * e;
          const py = 278 + (b.centerY - 278 - 16) * e;
          const pz = 34 + 86 * Math.sin(Math.PI * e);
          chipEl.style.transform = `translate3d(${px}px, ${py}px, ${pz}px)`;
        }

        const routeEl = routeRefs.current[i];
        if (routeEl) {
          routeEl.classList.toggle('on', flying || done);
        }

        const binEl = binRefs.current[i];
        if (binEl) {
          binEl.classList.toggle('on', done);
          binEl.style.transform = `translateZ(${done ? 20 : 0}px)`;
        }
        setText(binAmtRefs.current[i] ?? null, done ? b.amt : '—');
        setText(binStateRefs.current[i] ?? null, done ? '✓ Settled' : flying ? 'Routing…' : 'Queued');

        if (done) activeCount++;
      });

      capEl.classList.toggle('ok', activeCount === 4);
      setText(
        capTextRef.current,
        activeCount === 4
          ? '1,420 lines · 4 corridors · one batch'
          : t < 4.2
            ? 'Validating batch…'
            : 'Routing to corridors…'
      );
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render(7.4);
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
      world.style.transform = `rotateX(${10 - cy * 5}deg) rotateY(${-11 + cx * 10}deg)`;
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
      className="nxb"
      role="img"
      aria-label="Illustration: a 1,420-line payout batch file is validated and automatically settled across India, UAE, Singapore, and US corridors"
    >
      <div ref={stageRef} className="nxb-stage" aria-hidden="true">
        <div ref={capRef} className="nxb-cap">
          <span className="nxb-cap-pill">
            <i className="nxb-cap-dot" />
            <span ref={capTextRef}>Validating batch…</span>
          </span>
        </div>

        <div ref={worldRef} className="nxb-w">
          <svg className="nxb-routes" viewBox="0 0 660 560">
            {CORRIDOR_BINS.map((b, i) => (
              <path
                key={b.code}
                ref={(el) => {
                  routeRefs.current[i] = el;
                }}
                d={`M388 278 C422 278 422 ${b.centerY} 456 ${b.centerY}`}
              />
            ))}
          </svg>

          {/* Left Batch Document Sheet */}
          <div className="nxb-sheet">
            <div className="nxb-sh-head">
              <b>payout_batch.csv</b>
              <span className="nxb-sh-ep">POST /v1/batches</span>
            </div>

            <div className="nxb-sh-rows">
              {BATCH_ROWS.map((row, i) => (
                <div
                  key={row.recipient}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  className="nxb-rw"
                >
                  <i className="nxb-chk">✓</i>
                  <div className="nxb-rec">{row.recipient}</div>
                  <em>{row.rail}</em>
                  <span>{row.amount}</span>
                </div>
              ))}
            </div>

            <div ref={beamRef} className="nxb-beam" />

            <div className="nxb-sh-foot">
              <div>
                <b ref={countRef} className="nxb-cnt">
                  0
                </b>{' '}
                <small>lines validated</small>
              </div>
              <span ref={badgeRef} className="nxb-bdg">
                Processing
              </span>
            </div>
          </div>

          {/* Right 4 Architectural Corridor Modules */}
          {CORRIDOR_BINS.map((b, i) => (
            <div
              key={b.code}
              ref={(el) => {
                binRefs.current[i] = el;
              }}
              className="nxb-bin"
              style={
                {
                  top: `${b.top}px`,
                  '--nxb-c': b.accent,
                  '--nxb-d': b.dark,
                } as CSSProperties
              }
            >
              <div className="nxb-bin-top">
                <small>
                  {b.code} · {b.rail}
                </small>
                <span
                  ref={(el) => {
                    binStateRefs.current[i] = el;
                  }}
                  className="nxb-bin-state"
                >
                  Queued
                </span>
              </div>
              <b
                ref={(el) => {
                  binAmtRefs.current[i] = el;
                }}
                className="nxb-bin-amt"
              >
                —
              </b>
            </div>
          ))}

          {/* Flying Settlement Tokens */}
          {CORRIDOR_BINS.map((b, i) => (
            <div
              key={`tok-${b.code}`}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              className="nxb-tok"
            >
              <i className="nxb-tok-dot" style={{ background: b.accent }} />
              <span>{b.amt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
