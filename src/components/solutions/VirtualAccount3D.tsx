import { useEffect, useRef } from 'react';
import { IllustrativeTag } from '../ui/IllustrativeTag';

interface VirtualAccountItem {
  buyer: string;
  ini: string;
  id: string;
  region: string;
  label: string;
  no: string;
  detailKey: string;
  detailVal: string;
  rail: string;
  amt: string;
  accent: string;
}

const ACCOUNTS: VirtualAccountItem[] = [
  {
    buyer: 'Apex Cloud Inc',
    ini: 'AC',
    id: 'MC-USD-01',
    region: 'United States · USD',
    label: 'Settlement currency',
    no: 'Client-named USD',
    detailKey: 'Flow',
    detailVal: 'Collect → INR',
    rail: 'Partner Bank',
    amt: '$94,200.00',
    accent: 'linear-gradient(135deg, #5850fa, #4338ca)',
  },
  {
    buyer: 'Nordic Trade GmbH',
    ini: 'NT',
    id: 'MC-EUR-02',
    region: 'Eurozone · EUR',
    label: 'Settlement currency',
    no: 'Client-named EUR',
    detailKey: 'Flow',
    detailVal: 'Collect → INR',
    rail: 'Bank transfer',
    amt: '€48,600.00',
    accent: 'linear-gradient(135deg, #0b7f89, #09626b)',
  },
  {
    buyer: 'Thames Retail Ltd',
    ini: 'TR',
    id: 'MC-GBP-03',
    region: 'United Kingdom · GBP',
    label: 'Settlement currency',
    no: 'Client-named GBP',
    detailKey: 'Flow',
    detailVal: 'Collect → INR',
    rail: 'Bank transfer',
    amt: '£22,150.00',
    accent: 'linear-gradient(135deg, #6d28d9, #5422ab)',
  },
  {
    buyer: 'Al Noor Logistics',
    ini: 'AN',
    id: 'MC-AED-04',
    region: 'UAE · AED',
    label: 'Settlement currency',
    no: 'Client-named AED',
    detailKey: 'Flow',
    detailVal: 'INR → AED',
    rail: 'Bank transfer',
    amt: 'AED 64,000',
    accent: 'linear-gradient(135deg, #b45309, #8d3f06)',
  },
];

const EACH_SEC = 3.4;
const LOOP_SEC = EACH_SEC * ACCOUNTS.length + 2.2;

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

export function VirtualAccount3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const buyerRef = useRef<HTMLDivElement | null>(null);
  const avRef = useRef<HTMLSpanElement | null>(null);
  const bnRef = useRef<HTMLElement | null>(null);
  const bmRef = useRef<HTMLElement | null>(null);
  const moneyRef = useRef<HTMLDivElement | null>(null);
  const moneyAmtRef = useRef<HTMLElement | null>(null);
  const moneySubRef = useRef<HTMLElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const world = worldRef.current;
    const buyerEl = buyerRef.current;
    const moneyEl = moneyRef.current;

    if (!root || !stage || !world || !buyerEl || !moneyEl) {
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
      const done = t >= EACH_SEC * ACCOUNTS.length;
      const idx = Math.min(ACCOUNTS.length - 1, Math.floor(t / EACH_SEC));
      const u = done ? EACH_SEC : t - idx * EACH_SEC;
      const acct = ACCOUNTS[idx];

      let pos = idx === 0 ? 0 : idx - 1 + cubicEaseInOut(seg(u, 0, 0.7));
      if (t > LOOP_SEC - 0.8) {
        pos = 3 * (1 - cubicEaseInOut(seg(t, LOOP_SEC - 0.8, LOOP_SEC)));
      }

      cardRefs.current.forEach((c, n) => {
        if (!c) return;
        const d = n - pos;
        const m = Math.min(Math.abs(d), 2);
        const clampedD = Math.max(-1, Math.min(1, d));
        c.style.transform = `translate3d(${d * 184}px, 0, ${-175 * m}px) rotateY(${
          -28 * clampedD
        }deg)`;
        c.style.opacity = Math.abs(d) > 1.65 ? '0' : String(1 - 0.36 * Math.min(m, 1));
        c.style.zIndex = String(10 - Math.round(m * 3));
        const isHit = n === idx && u >= 1.7 && u < 3.2 && !done;
        c.classList.toggle('hit', isHit);
        setText(copyRefs.current[n] ?? null, isHit ? '✓ Routed' : 'Copy');
      });

      setText(avRef.current, acct.ini);
      setText(bnRef.current, acct.buyer);
      setText(bmRef.current, `Pays ${acct.amt} via ${acct.rail}`);

      const showBuyer = !done && u >= 0.45;
      buyerEl.style.opacity = showBuyer ? '1' : '0';
      buyerEl.style.transform = `translateY(${showBuyer ? 0 : -8}px)`;

      const down = cubicEaseInOut(seg(u, 1.1, 1.7));
      const file = cubicEaseInOut(seg(u, 2.3, 2.95));
      setText(moneyAmtRef.current, `+${acct.amt}`);
      setText(moneySubRef.current, acct.id);

      const w = moneyEl.offsetWidth || 138;
      const rowY = 392 + 56 + 40 * idx + 20;
      const x = 330 + (454 - 330) * file;
      const y = 66 + (236 - 66) * down + (rowY - 236) * file;
      const tiltZ = -4 * Math.sin(Math.PI * down) + 3 * Math.sin(Math.PI * file);
      const scaleVal = 1 + 0.1 * Math.sin(Math.PI * down) - 0.18 * file;

      moneyEl.style.transform = `translate3d(${x - w / 2}px, ${y - 18}px, 60px) rotateZ(${tiltZ}deg) scale(${scaleVal})`;
      moneyEl.style.opacity = done
        ? '0'
        : String(Math.min(seg(u, 1.0, 1.18), 1 - seg(u, 2.9, 3.05)));

      let count = 0;
      rowRefs.current.forEach((r, k) => {
        if (!r) return;
        const on = t >= k * EACH_SEC + 2.95 && t < LOOP_SEC - 0.5;
        r.classList.toggle('on', on);
        if (on) count++;
      });
      setText(countRef.current, `${count} of 4 reconciled`);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render(EACH_SEC * ACCOUNTS.length + 0.5);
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
      world.style.transform = `rotateY(${cx * 8}deg) rotateX(${-cy * 5}deg)`;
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
      className="nxa"
      role="img"
      aria-label="Illustration: each buyer pays into their own global account number, and every payment is identified in one main business account"
    >
      <div ref={stageRef} className="nxa-stage relative" aria-hidden="true">
        <div className="pointer-events-none absolute top-3 right-3 z-20">
          <IllustrativeTag />
        </div>
        <div ref={worldRef} className="nxa-world">
          {/* Buyer incoming trigger notification */}
          <div ref={buyerRef} className="nxa-buyer">
            <span ref={avRef} className="nxa-av">
              AC
            </span>
            <div className="nxa-buyer-copy">
              <i ref={bnRef} className="nxa-bn">
                Apex Cloud Inc
              </i>
              <small ref={bmRef} className="nxa-bm">
                Pays $94,200.00 · All-in quoted rate
              </small>
            </div>
          </div>

          {/* 3D Carousel of Virtual Account Credential Cards */}
          <div className="nxa-flow">
            {ACCOUNTS.map((acct, i) => (
              <div
                key={acct.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="nxa-card"
              >
                <div className="nxa-top" style={{ background: acct.accent }}>
                  <div>
                    <b>Multi-currency account</b>
                    <small>{acct.region}</small>
                  </div>
                  <span className="nxa-id">{acct.id}</span>
                </div>
                <div className="nxa-body">
                  <div className="nxa-f">
                    <small>Assigned to buyer</small>
                    {acct.buyer}
                  </div>
                  <div className="nxa-main">
                    <div>
                      <small>{acct.label}</small>
                      <b>{acct.no}</b>
                    </div>
                    <span
                      ref={(el) => {
                        copyRefs.current[i] = el;
                      }}
                      className="nxa-copy"
                    >
                      Copy
                    </span>
                  </div>
                  <div className="nxa-two">
                    <div>
                      <small>{acct.detailKey}</small>
                      {acct.detailVal}
                    </div>
                    <div className="nxa-two-right">
                      <small>Local rail</small>
                      {acct.rail}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Settlement Advice Token */}
          <div ref={moneyRef} className="nxa-money">
            <span className="nxa-money-dot" />
            <b ref={moneyAmtRef}>+$94,200.00</b>
            <small ref={moneySubRef}>MC-USD-01</small>
          </div>

          {/* Machined Slate Main Business Account Ledger */}
          <div className="nxa-book">
            <div className="nxa-bh">
              <div>
                Your company settlement account
                <small>Client-named · Banking partner · Illustrative</small>
              </div>
              <span ref={countRef} className="nxa-count">
                0 of 4 reconciled
              </span>
            </div>
            <div className="nxa-rows">
              {ACCOUNTS.map((acct, i) => (
                <div
                  key={acct.id}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  className="nxa-row"
                >
                  <code>
                    <span className="nxa-row-dot" />
                    {acct.id}
                  </code>
                  <i>{acct.buyer}</i>
                  <i className="amt">+{acct.amt}</i>
                  <i className="ok">✓ Matched</i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
