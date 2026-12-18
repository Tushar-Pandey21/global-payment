import { useEffect, useRef } from 'react';

interface PayinEvent {
  rail: string;
  country: string;
  amt: string;
  name: string;
  inv: string;
  inr: number;
  color: string;
  x: number;
  railLeft: number;
}

const PAYIN_EVENTS: PayinEvent[] = [
  {
    rail: 'Bank transfer',
    country: 'India',
    amt: '₹85,00,000',
    name: 'Kite Commerce Pvt Ltd',
    inv: 'INV-1041',
    inr: 8500000,
    color: '#5850fa',
    x: 132,
    railLeft: 73,
  },
  {
    rail: 'SWIFT',
    country: 'United States',
    amt: '$1,10,000',
    name: 'Apex Cloud Inc',
    inv: 'INV-1042',
    inr: 1656000,
    color: '#0b7f89',
    x: 264,
    railLeft: 205,
  },
  {
    rail: 'Bank transfer',
    country: 'Europe',
    amt: '€11,250',
    name: 'Nordic Trade GmbH',
    inv: 'INV-1043',
    inr: 1181250,
    color: '#7c3aed',
    x: 396,
    railLeft: 337,
  },
  {
    rail: 'Bank transfer',
    country: 'United Kingdom',
    amt: '£82,000',
    name: 'Thames Retail Ltd',
    inv: 'INV-1044',
    inr: 814200,
    color: '#d98c14',
    x: 528,
    railLeft: 469,
  },
];

const BASE_LEDGER_INR = 487450;
const STEP_SEC = 2.5;
const LOOP_SEC = STEP_SEC * PAYIN_EVENTS.length + 3;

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

export function PayinMachine3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const railRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ticketRef = useRef<HTMLDivElement | null>(null);
  const ticketRailRef = useRef<HTMLElement | null>(null);
  const ticketInvRef = useRef<HTMLElement | null>(null);
  const ticketAmtRef = useRef<HTMLElement | null>(null);
  const ticketNameRef = useRef<HTMLElement | null>(null);
  const ledRef = useRef<HTMLSpanElement | null>(null);
  const msgRef = useRef<HTMLSpanElement | null>(null);
  const refLabelRef = useRef<HTMLElement | null>(null);
  const totalRef = useRef<HTMLSpanElement | null>(null);
  const paperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const world = worldRef.current;
    const ticket = ticketRef.current;
    const ticketRail = ticketRailRef.current;
    const ticketInv = ticketInvRef.current;
    const ticketAmt = ticketAmtRef.current;
    const ticketName = ticketNameRef.current;
    const led = ledRef.current;
    const msg = msgRef.current;
    const refLabel = refLabelRef.current;
    const totalEl = totalRef.current;
    const paper = paperRef.current;

    if (
      !root ||
      !stage ||
      !world ||
      !ticket ||
      !ticketRail ||
      !ticketInv ||
      !ticketAmt ||
      !ticketName ||
      !led ||
      !msg ||
      !refLabel ||
      !totalEl ||
      !paper
    ) {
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

    const render = (t: number) => {
      const idx = Math.min(PAYIN_EVENTS.length - 1, Math.floor(t / STEP_SEC));
      const u = t - idx * STEP_SEC;
      const ev = PAYIN_EVENTS[idx];
      const done = t >= STEP_SEC * PAYIN_EVENTS.length;

      railRefs.current.forEach((railEl, n) => {
        railEl?.classList.toggle('on', !done && n === idx && u < 0.7);
      });

      setText(ticketRail, ev.rail);
      setText(ticketInv, ev.inv);
      setText(ticketAmt, `+${ev.amt}`);
      setText(ticketName, ev.name);
      ticket.style.setProperty('--nxp-c', ev.color);

      const fly = cubicEaseInOut(seg(u, 0.1, 1));
      const sink = cubicEaseInOut(seg(u, 1, 1.55));
      const cx = ev.x + (330 - ev.x) * fly;
      const top = 56 + (137 - 56) * fly + 110 * sink;

      ticket.style.opacity = done || u > 1.6 ? '0' : String(seg(u, 0.1, 0.3));
      ticket.style.transform = `translate(${cx - 112}px,${top}px) rotateX(${
        38 * Math.sin(Math.PI * fly)
      }deg) rotateZ(${((ev.x - 330) / 18) * (1 - fly)}deg) scale(${0.55 + 0.45 * fly})`;

      const matched = u >= 2 || done;
      const busy = u >= 1.4 && !matched;
      led.className = `nxp-led${busy ? ' busy' : matched ? ' ok' : ''}`;
      setText(msg, done ? 'All matched' : busy ? 'Matching…' : matched ? 'Matched' : 'Receiving');
      setText(refLabel, done ? '4 of 4 invoices' : `${ev.inv} · ${ev.rail}`);

      let total = BASE_LEDGER_INR;
      let printed = 0;
      PAYIN_EVENTS.forEach((p, n) => {
        const s = n * STEP_SEC;
        total += p.inr * cubicEaseInOut(seg(t, s + 2, s + 2.4));
        printed += cubicEaseInOut(seg(t, s + 1.9, s + 2.45));
      });
      setText(totalEl, `₹${Math.round(total).toLocaleString('en-IN')}`);

      const h = paper.offsetHeight || 248;
      const shown = 52 + 49 * printed;
      const drop = cubicEaseInOut(seg(t, LOOP_SEC - 0.6, LOOP_SEC));
      paper.style.transform = `translateY(${shown - h + drop * 270}px)`;
      paper.style.opacity = String(1 - drop);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render(STEP_SEC * PAYIN_EVENTS.length + 0.5);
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
      world.style.transform = `rotateY(${cx * 12}deg) rotateX(${-cy * 7}deg)`;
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
      className="nxp"
      role="img"
      aria-label="Illustration: SWIFT and bank transfer payments are collected, matched to invoices and written to a payin ledger"
    >
      <div ref={stageRef} className="nxp-stage" aria-hidden="true">
        <div ref={worldRef} className="nxp-world">
          {PAYIN_EVENTS.map((ev, i) => (
            <div
              key={ev.rail}
              ref={(el) => {
                railRefs.current[i] = el;
              }}
              className="nxp-rail"
              style={{ left: `${ev.railLeft}px` }}
            >
              {ev.rail}
              <small>{ev.country}</small>
            </div>
          ))}

          <div className="nxp-floor" />
          <div className="nxp-lid" />
          <div className="nxp-slot" />
          <div className="nxp-front">
            <div className="nxp-lcd">
              <div>
                <small>PAYIN LEDGER TOTAL</small>
                <span ref={totalRef} className="nxp-total">
                  ₹4,87,450
                </span>
              </div>
              <div className="nxp-state">
                <span ref={ledRef} className="nxp-led" />
                <span ref={msgRef} className="nxp-msg">
                  Ready
                </span>
                <small ref={refLabelRef} className="nxp-ref">
                  One API
                </small>
              </div>
            </div>
            <div className="nxp-brand">NIXAFIN PAYIN</div>
          </div>

          <div className="nxp-feed">
            <div ref={ticketRef} className="nxp-ticket">
              <span>
                <i ref={ticketRailRef} className="nxp-tr" />
                <i ref={ticketInvRef} className="nxp-ti" />
              </span>
              <b ref={ticketAmtRef} className="nxp-ta" />
              <span ref={ticketNameRef} className="nxp-tn" />
            </div>
          </div>

          <div className="nxp-mouth" />

          <div className="nxp-print">
            <div ref={paperRef} className="nxp-paper">
              <div className="nxp-line">
                <div>
                  Thames Retail Ltd<small>Bank transfer</small>
                </div>
                <em>
                  +£6,900<small>✓ Matched · e-FIRA</small>
                </em>
              </div>
              <div className="nxp-line">
                <div>
                  Nordic Trade GmbH<small>Bank transfer</small>
                </div>
                <em>
                  +€11,250<small>✓ Matched · e-FIRA</small>
                </em>
              </div>
              <div className="nxp-line">
                <div>
                  Apex Cloud Inc<small>SWIFT</small>
                </div>
                <em>
                  +$18,400<small>✓ Matched · e-FIRA</small>
                </em>
              </div>
              <div className="nxp-line">
                <div>
                  Kite Commerce Pvt Ltd<small>Bank transfer</small>
                </div>
                <em>
                  +₹4,80,000<small>✓ UTR matched</small>
                </em>
              </div>
              <div className="nxp-cap">
                <span>PAYIN RECEIPT</span>
                <span>AUTO-MATCHED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
