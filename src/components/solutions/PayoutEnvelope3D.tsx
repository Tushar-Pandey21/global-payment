import { useEffect, useRef } from 'react';

interface PayoutEvent {
  rail: string;
  amt: string;
  name: string;
  type: string;
  acct: string;
  place: string;
  kind: 'bank' | 'wallet';
  left: number;
}

const PAYOUT_EVENTS: PayoutEvent[] = [
  {
    rail: 'Bank transfer',
    amt: 'AED 21,666.66',
    name: 'Al Noor Logistics LLC',
    type: 'Bank account',
    acct: '•••• 4821',
    place: 'UAE bank',
    kind: 'bank',
    left: 14,
  },
  {
    rail: 'Bank transfer',
    amt: 'SGD 14,500.00',
    name: 'Harbor Systems Pte',
    type: 'Bank account',
    acct: '•••• 7305',
    place: 'Singapore bank',
    kind: 'bank',
    left: 176,
  },
  {
    rail: 'Bank transfer',
    amt: 'KES 410,000',
    name: 'Savanna Freight Ltd',
    type: 'Mobile wallet',
    acct: '•••• 1964',
    place: 'Kenya wallet',
    kind: 'wallet',
    left: 338,
  },
  {
    rail: 'Bank transfer',
    amt: '€9,340.00',
    name: 'Rhein Precision KG',
    type: 'Bank account',
    acct: '•••• 5528',
    place: 'Germany bank',
    kind: 'bank',
    left: 500,
  },
];

const EACH_SEC = 4.4;
const LOOP_SEC = EACH_SEC * PAYOUT_EVENTS.length + 2;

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

export function PayoutEnvelope3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const envRef = useRef<HTMLDivElement | null>(null);
  const slipRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const lowRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const urlRef = useRef<HTMLDivElement | null>(null);
  const lockRef = useRef<HTMLDivElement | null>(null);

  const railRef = useRef<HTMLSpanElement | null>(null);
  const amtRef = useRef<HTMLElement | null>(null);
  const nameRef = useRef<HTMLElement | null>(null);
  const typeRef = useRef<HTMLSpanElement | null>(null);
  const acctRef = useRef<HTMLElement | null>(null);

  const titleRef = useRef<HTMLElement | null>(null);
  const noteRef = useRef<HTMLElement | null>(null);
  const btnRef = useRef<HTMLSpanElement | null>(null);
  const progRef = useRef<HTMLElement | null>(null);

  const destCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const destLabelRefs = useRef<(HTMLElement | null)[]>([]);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const env = envRef.current;
    const slip = slipRef.current;
    const leftEl = leftRef.current;
    const lowEl = lowRef.current;
    const flap = flapRef.current;
    const url = urlRef.current;
    const lock = lockRef.current;
    const btn = btnRef.current;
    const prog = progRef.current;

    if (
      !root ||
      !stage ||
      !env ||
      !slip ||
      !leftEl ||
      !lowEl ||
      !flap ||
      !url ||
      !lock ||
      !btn ||
      !prog
    ) {
      return;
    }

    const pathLens = pathRefs.current.map((p) => (p ? p.getTotalLength() : 320));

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
      const done = t >= EACH_SEC * PAYOUT_EVENTS.length;
      const idx = Math.min(PAYOUT_EVENTS.length - 1, Math.floor(t / EACH_SEC));
      const u = done ? EACH_SEC : t - idx * EACH_SEC;
      const ev = PAYOUT_EVENTS[idx];
      const activePath = pathRefs.current[idx];
      const activeLen = pathLens[idx] ?? 320;

      setText(railRef.current, ev.rail);
      setText(amtRef.current, ev.amt);
      setText(nameRef.current, ev.name);
      setText(typeRef.current, ev.type);
      setText(acctRef.current, ev.acct);

      const enter = cubicEaseInOut(seg(u, 0, 0.5));
      const inn = cubicEaseInOut(seg(u, 1.4, 2));
      const shut = cubicEaseInOut(seg(u, 2, 2.5));
      const seal = seg(u, 2.5, 2.75);
      const fly = cubicEaseInOut(seg(u, 2.95, 3.85));

      slip.style.transform = `translate3d(0,${-138 * (1 - inn)}px,1px)`;
      leftEl.style.transform = 'translateZ(3px)';
      lowEl.style.transform = 'translateZ(4px)';
      flap.style.transform = `translateZ(${shut > 0.5 ? 6 : 0}px) rotateX(${180 * (1 - shut)}deg)`;
      flap.style.filter = `brightness(${shut > 0.5 ? 1 : 0.78})`;
      url.style.transform = 'translateZ(7px)';
      lock.style.opacity = u < 2.5 ? '0' : '1';
      lock.style.transform = `translateZ(${9 + 190 * (1 - seal * seal)}px)`;

      const pt = activePath
        ? activePath.getPointAtLength(activeLen * fly)
        : { x: 330, y: 346 };
      env.style.transform = `translate3d(${pt.x - 330}px,${
        pt.y - 346 + 36 * (1 - enter)
      }px,0) rotateX(${7 * (1 - fly)}deg) rotateY(${
        -11 * (1 - fly) + 360 * fly
      }deg) scale(${1 - 0.84 * fly})`;
      env.style.opacity = done ? '0' : String(Math.min(enter, 1 - seg(u, 3.7, 3.9)));

      let paidCount = 0;
      PAYOUT_EVENTS.forEach((item, k) => {
        const paid = t >= k * EACH_SEC + 3.85;
        const now = !paid && k === idx && u >= 1.1;
        if (paid) paidCount++;

        const cardEl = destCardRefs.current[k];
        if (cardEl) {
          cardEl.className = `nxe-dest${paid ? ' done' : now ? ' now' : ''}`;
        }
        const pathEl = pathRefs.current[k];
        if (pathEl) {
          pathEl.setAttribute('class', now ? 'now' : '');
        }
        setText(destLabelRefs.current[k], paid ? '✓ Credited' : now ? 'Sending…' : item.place);
      });

      const click = u >= 1.1 && u < 1.35;
      const sending = u >= 1.35 && u < 3.85;
      const paid = u >= 3.85;

      btn.className = `nxe-btn${click ? ' down' : sending ? ' busy' : paid ? ' ok' : ''}`;
      setText(
        btn,
        done ? '✓ All sent' : paid ? '✓ Credited' : sending ? 'Sending…' : 'Approve payout'
      );
      setText(
        titleRef.current,
        done
          ? '4 payouts credited'
          : paid
            ? `Paid to ${ev.name}`
            : sending
              ? u < 2.75
                ? 'Securing payment…'
                : `Sending via ${ev.rail}`
              : `Payout ${idx + 1} of 4 ready`
      );
      setText(
        noteRef.current,
        done
          ? 'Sent over local rails'
          : paid
            ? `${ev.type} ${ev.acct}`
            : `Online transfer · ${ev.type}`
      );
      prog.style.width = `${
        done ? 100 : 25 * paidCount + 25 * seg(u, 1.35, 3.85) * (paid ? 0 : 1)
      }%`;
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render(0.8);
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', fit);
      };
    }

    let time = 0;
    let last: number | null = null;
    let visible = true;
    let rafId = 0;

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
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="nxe"
      role="img"
      aria-label="Illustration: online payouts are approved, secured and credited to bank accounts and a mobile wallet over local rails"
    >
      <div ref={stageRef} className="nxe-stage" aria-hidden="true">
        <svg className="nxe-paths" viewBox="0 0 660 552">
          {PAYOUT_EVENTS.map((ev, i) => {
            const cx = ev.left + 73;
            return (
              <path
                key={ev.rail}
                ref={(el) => {
                  pathRefs.current[i] = el;
                }}
                d={`M330 346C330 212 ${cx} 230 ${cx} 102`}
              />
            );
          })}
        </svg>

        <div className="nxe-dests">
          {PAYOUT_EVENTS.map((ev, i) => (
            <div
              key={ev.rail}
              ref={(el) => {
                destCardRefs.current[i] = el;
              }}
              className="nxe-dest"
              style={{ left: `${ev.left}px` }}
            >
              {ev.kind === 'bank' ? (
                <svg viewBox="0 0 24 24">
                  <path d="M3 9l9-5 9 5M5 10v7M10 10v7M14 10v7M19 10v7M3 20h18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24">
                  <rect x="7" y="3" width="10" height="18" rx="2" />
                  <path d="M11 18h2" />
                </svg>
              )}
              {ev.rail}
              <small
                ref={(el) => {
                  destLabelRefs.current[i] = el;
                }}
              >
                {ev.place}
              </small>
            </div>
          ))}
        </div>

        <div ref={envRef} className="nxe-env">
          <div className="nxe-eback" />
          <div ref={slipRef} className="nxe-slip">
            <div className="nxe-sh">
              <span>Online payout</span>
              <span ref={railRef} />
            </div>
            <div className="nxe-sb">
              <small>Amount</small>
              <b ref={amtRef} className="nxe-amt" />
              <div className="nxe-kv">
                <span>To</span>
                <i ref={nameRef} />
              </div>
              <div className="nxe-kv">
                <span ref={typeRef} />
                <i ref={acctRef} />
              </div>
            </div>
          </div>
          <div ref={leftRef} className="nxe-left" />
          <div ref={lowRef} className="nxe-low" />
          <div ref={flapRef} className="nxe-flap" />
          <div ref={urlRef} className="nxe-url">
            NIXAFIN PAYOUT
          </div>
          <div ref={lockRef} className="nxe-lock">
            <svg viewBox="0 0 24 24">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 018 0v3" />
            </svg>
          </div>
        </div>

        <div className="nxe-bar">
          <div>
            <b ref={titleRef} className="nxe-title" />
            <small ref={noteRef} className="nxe-note" />
          </div>
          <span ref={btnRef} className="nxe-btn" />
          <div className="nxe-prog">
            <i ref={progRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
