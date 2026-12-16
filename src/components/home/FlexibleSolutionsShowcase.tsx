import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../../data/content';

const MODAL_INFO: Record<string, [string, string, string[]]> = {
  a: [
    'Collect and pay out across borders',
    'Take payments and send payouts on the rail that suits each customer, with the fee shown before they pay.',
    ['UPI, bank transfer, cards and wallets', 'Fee and rate on the quote', 'One checkout for every country'],
  ],
  b: [
    'Lock the rate and know what lands',
    'See the rate, the fee and the exact amount the receiver gets before you confirm.',
    ['Rate locked for the quote window', 'Mid-market rate history', 'No surprises after you confirm'],
  ],
  c: [
    'Catch transfer issues before money moves',
    'Check account details, names and limits up front, so payments do not bounce or sit pending.',
    ['Account name matching', 'Sanctions screening', 'Limit checks before you send'],
  ],
  d: [
    'Send money home to family',
    'Send money to family in a few taps. They get the amount shown on your quote, and you see when it lands.',
    ['Rate and fee shown before you confirm', 'Delivered confirmation for you', 'Bank transfer or UPI for the receiver'],
  ],
  e: [
    'Reach banks and wallets around the world',
    'Connect to many banks, currencies and payment rails through a single integration.',
    ['UPI, SWIFT and local rails', 'Cards and wallets', 'Major world currencies'],
  ],
  f: [
    'Embed cross-border payments in your platform',
    'Let your sellers, creators or partners get paid in their own currency, from inside your product.',
    ['Connected accounts for every payee', 'Payouts in local currency', 'Reporting in one dashboard'],
  ],
};

const METHODS: [string, string, string, string][] = [
  ['UPI', 'Pay from any UPI app', '$6.00', '$1,206.00'],
  ['Bank transfer', 'Account details shown on the next step', '$9.60', '$1,209.60'],
  ['Card', 'Visa, Mastercard and RuPay', '$24.00', '$1,224.00'],
  ['Wallets', 'Pay from your wallet balance', '$12.00', '$1,212.00'],
];

const BAR_HEIGHTS = [
  48, 50, 46, 52, 55, 51, 47, 44, 49, 53, 57, 54, 50, 48, 52, 58, 62, 59, 55, 51, 53, 60, 66, 100,
  70, 63, 58, 61, 64, 67,
];

const REMIT_RECIPIENTS: [string, string, string, string, string][] = [
  ['Papa', 'HDFC Bank ····2231', 'Bank', '#5b4bf5', 'Papa'],
  ['Didi', 'didi@oksbi', 'UPI', '#19a7b8', 'Didi'],
  ['Amma', 'SBI ····8890', 'Bank', '#a56bf5', 'Amma'],
];

const CURRENCY_RATES: Record<string, [string, number]> = {
  EUR: ['€', 97.8],
  USD: ['$', 83.5],
  AED: ['AED ', 22.7],
  GBP: ['£', 105.6],
  SGD: ['S$', 62.4],
  AUD: ['A$', 54.5],
  INR: ['₹', 1],
};

const ACCOUNTS: [string, string, string, number, number, number, string, string][] = [
  ['Kiran Textiles', 'India', 'INR', 793060, 6798483.1, 240000, 'UPI', '#f97316'],
  ['Berlin Bikes', 'Germany', 'EUR', 142690, 750865.26, 181500, 'SWIFT', '#5b8def'],
  ['Dubai Dates Co.', 'UAE', 'AED', 118465, 2334063.55, 92000, 'SWIFT', '#e0a100'],
  ['Thames Tea Traders', 'United Kingdom', 'GBP', 347700, 1201113.5, 210000, 'SWIFT', '#19a7b8'],
  ['Lion City Labs', 'Singapore', 'SGD', 2938350, 27993616.75, 125000, 'SWIFT', '#a56bf5'],
  ['Brooklyn Beans', 'United States', 'USD', 31825, 346784.2, 100500, 'SWIFT', '#ef5da8'],
  ['Outback Outfitters', 'Australia', 'AUD', 213275, 817760, 88000, 'SWIFT', '#4cb782'],
];

const LAND_BASE64 =
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/5///gAAAAAAAAAAAAAAAAEz/P//8ABwAAAADAAAAAAAABKZAP//8AAAAA4AH4AAAAAAADwDQAP/8AAAAGAH/4AIAAgEAAfG/gH/4AAAAGHf//9/gAB///1Ds4H/gAAf4F6///////8/////w+H8BAB/0/////////AP////UcHwCAD3/////////+A////8BgDgAAPn////////74AeB//+B+AAAAPn///////4CAAIAf//h+AAACFP///////gOAAAAP//7/gAANH////////wMAAAAH////wAAD/////////wAAAAAD///04AAD/////////wAAAAAD///8AAAB//X3/////gAAAAAD///wAAAB6+Dv/////EAAAAAD///gAAAPhvbz////8IAAAAAB///AAAAPAp/z///+IIAAAAAB///AAAAA8Af/////EwAAAAAAf/+AAAAH8AP/////BAAAAAAAX/4AAAAP/uv/////gAAAAAAAP8EAAAAP///v////gAAAAAAAD4EAAAA///3z////AAAAAAAAB4AAAAA///3+H//+gAAAAAAAA4gAAAB///7/D+fgAAAAAAAAA9gYAAA///7+B8PQAAAAAAAAAHgAAAB///94B4HggAAAAAAAAA4AAAB////gAwHwwAAAAAAAAAAoAAA///+QAwFgAAAAAAAAAAF/AAAf///wAAEAIAAAAAAAAAB/gAAPv//wAICAAAAAAAAAAAB/8AAAD//gAAGGAAAAAAAAAAD/8AAAD//AAADOAAAAAAAAAAD//AAAD/+AAADOjAAAAAAAAAD//4AAD/8AAABAg8AAAAAAAAD//8AAB/8AAAAgAeAAAAAAAAD//8AAB/8AAAABoIAAAAAAAAB//4AAB/8AAAAAAAAAAAAAAAB//wAAB/8QAAAADAAAAAAAAAAf/wAAB/8wAAAAfkAAAAAAAAAP/wAAB/wwAAAAf+AAAAAAAAAP/wAAB/xgAAAD//AAAAAAAAAP/AAAA/xgAAAH//AAAAAAAAAP+AAAA/gAAAAH//gAAAAAAAAf8AAAAfgAAAAD//gAAAAAAAAf8AAAAfAAAAAD//gAAAAAAAAf4AAAAcAAAAADw/gAAAAAAAAfgAAAAAAAAAAAAPAAAAAAAAAfAAAAAAAAAAAAACACAAAAAAA8AAAAAAAAAAAAACAEAAAAAAAcAAAAAAAAAAAAAAAIAAAAAAA4AAAAAAAAAAAAAAAQAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAwgAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAACAAAAAAAGAABEAAAAAAAAAAAEAAAAAAR/8f////gAAAAAAAA+AAAF////5//////wAAABAf+/AAB////////////gAAP////wAAP///////////+AAT////+ADj/////////////gAD/////4AH////////////8AAB/////////////////////w////////////////////////////////////////////////';

const fmt2 = (n: number, locale = 'en-US') =>
  n.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function FlexibleSolutionsShowcase() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;
    const root = rootEl;

    const $ = <T extends Element>(sel: string) => root.querySelector<T>(sel);
    const $$ = <T extends Element>(sel: string) => Array.from(root.querySelectorAll<T>(sel));

    let disposed = false;

    /* modal */
    const dlg = $<HTMLDialogElement>('#nx-dlg');
    const dt = $<HTMLElement>('#nx-dt');
    const dp = $<HTMLElement>('#nx-dp');
    const dl = $<HTMLElement>('#nx-dl');
    const closeBtn = dlg?.querySelector<HTMLButtonElement>('.close');

    const cardCleanups: (() => void)[] = [];
    $$<HTMLElement>('.card').forEach((c) => {
      const btn = c.querySelector<HTMLButtonElement>('.xp');
      if (!btn || !dlg || !dt || !dp || !dl) return;
      const onClick = () => {
        const key = c.dataset.k || 'a';
        const entry = MODAL_INFO[key];
        if (!entry) return;
        const [t, p, l] = entry;
        dt.textContent = t;
        dp.textContent = p;
        dl.innerHTML = l.map((x) => `<li>${x}</li>`).join('');
        dlg.showModal();
      };
      btn.addEventListener('click', onClick);
      cardCleanups.push(() => btn.removeEventListener('click', onClick));
    });

    const onClose = () => dlg?.close();
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === dlg) dlg?.close();
    };
    closeBtn?.addEventListener('click', onClose);
    dlg?.addEventListener('click', onBackdrop);

    /* A: methods */
    const ml = $<HTMLElement>('#nx-ml');
    const sf = $<HTMLElement>('#nx-sf');
    const st = $<HTMLElement>('#nx-st');
    let mi = 0;
    let mt = 0;
    const mb = ml ? Array.from(ml.querySelectorAll<HTMLButtonElement>('.mt')) : [];
    function pick(i: number) {
      mi = i;
      mb.forEach((b, j) => b.classList.toggle('on', j === i));
      if (sf) sf.textContent = METHODS[i][2];
      if (st) st.textContent = METHODS[i][3];
    }
    const mbCleanups: (() => void)[] = [];
    mb.forEach((b, i) => {
      const onPick = () => {
        pick(i);
        window.clearInterval(mt);
        mt = window.setInterval(() => pick((mi + 1) % 4), 3200);
      };
      b.addEventListener('click', onPick);
      mbCleanups.push(() => b.removeEventListener('click', onPick));
    });
    pick(0);

    /* B: countdown */
    const qt = $<HTMLElement>('#nx-qt');
    let qs = 30;
    const qtTimer = window.setInterval(() => {
      qs = qs <= 1 ? 30 : qs - 1;
      if (qt) qt.textContent = '0:' + String(qs).padStart(2, '0');
    }, 1000);

    /* D: remit */
    const rl = $<HTMLElement>('#nx-rl');
    const rmEl = $<HTMLElement>('#nx-remBox');
    const rn2 = $<SVGTextElement>('#nx-rn2');
    const rcs = rl ? Array.from(rl.querySelectorAll<HTMLButtonElement>('.rc2')) : [];
    let ri2 = 0;
    let rt2 = 0;
    function remit(i: number) {
      ri2 = i;
      rcs.forEach((b, j) => b.classList.toggle('on', j === i));
      if (rn2) rn2.textContent = REMIT_RECIPIENTS[i][4] + ', India';
      if (rmEl) {
        rmEl.classList.remove('go');
        void rmEl.offsetWidth;
        rmEl.classList.add('go');
      }
    }
    function loopR() {
      const dCard = root.querySelector('.D');
      if (dCard?.classList.contains('in')) remit((ri2 + 1) % 3);
    }
    const rcsCleanups: (() => void)[] = [];
    rcs.forEach((b, i) => {
      const onRemit = () => {
        remit(i);
        window.clearInterval(rt2);
        rt2 = window.setInterval(loopR, 6500);
      };
      b.addEventListener('click', onRemit);
      rcsCleanups.push(() => b.removeEventListener('click', onRemit));
    });
    remit(0);
    rt2 = window.setInterval(loopR, 6500);

    /* F: accounts */
    const rows = $$<HTMLTableRowElement>('#nx-tb tr');
    const rc = $<HTMLElement>('#nx-rc');
    const riEl = $<HTMLElement>('#nx-ri');
    const rnEl = $<HTMLElement>('#nx-rn');
    const rmTextEl = $<HTMLElement>('#nx-rm');
    const r1El = $<HTMLElement>('#nx-r1');
    const r2El = $<HTMLElement>('#nx-r2');
    const r3El = $<HTMLElement>('#nx-r3');
    const r4El = $<HTMLElement>('#nx-r4');
    let ai = -1;
    let at = 0;
    let showTimeout = 0;
    function show(i: number) {
      ai = i;
      rows.forEach((r, j) => r.classList.toggle('on', j === i));
      const a = ACCOUNTS[i];
      const [sy, rt] = CURRENCY_RATES[a[2]];
      const fee = Math.round(a[5] * 0.006);
      const lands = (a[5] - fee) / rt;
      if (rc) rc.style.opacity = '0.2';
      window.clearTimeout(showTimeout);
      showTimeout = window.setTimeout(() => {
        if (disposed) return;
        if (riEl) {
          riEl.textContent = a[0][0];
          riEl.style.background = a[7];
        }
        if (rnEl) rnEl.textContent = a[0];
        if (rmTextEl) rmTextEl.textContent = `Your payout is on its way to ${a[1]}.`;
        if (r1El) r1El.textContent = '#NX-' + (204510 + i * 37);
        if (r2El) r2El.textContent = a[6];
        if (r3El) r3El.textContent = '₹' + fmt2(a[5], 'en-IN');
        if (r4El) r4El.textContent = sy + fmt2(lands, a[2] === 'INR' ? 'en-IN' : 'en-US');
        if (rc) rc.style.opacity = '1';
      }, 220);
    }
    if (rc) rc.style.transition = 'opacity .25s';
    const rowCleanups: (() => void)[] = [];
    rows.forEach((r, i) => {
      const go = () => {
        show(i);
        window.clearInterval(at);
        at = window.setInterval(() => show((ai + 1) % ACCOUNTS.length), 3400);
      };
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Enter') go();
      };
      r.addEventListener('click', go);
      r.addEventListener('keydown', onKeyDown);
      rowCleanups.push(() => {
        r.removeEventListener('click', go);
        r.removeEventListener('keydown', onKeyDown);
      });
    });
    show(1);

    /* globe */
    const LAND = Uint8Array.from(atob(LAND_BASE64), (c) => c.charCodeAt(0));
    const LW = 144;
    const LH = 72;
    const isLand = (lat: number, lon: number) => {
      const x = Math.min(LW - 1, Math.floor(((lon + 180) / 360) * LW));
      const y = Math.min(LH - 1, Math.floor(((90 - lat) / 180) * LH));
      const k = y * LW + x;
      return (LAND[k >> 3] >> (7 - (k & 7))) & 1;
    };
    const cv = $<HTMLCanvasElement>('#nx-gl');
    const cx = cv?.getContext('2d') ?? null;
    const rad = (d: number) => (d * Math.PI) / 180;
    const PTS: [number, number][] = [];
    const N = 15000;
    for (let i = 0; i < N; i++) {
      const lat = (Math.asin(1 - (2 * (i + 0.5)) / N) * 180) / Math.PI;
      const lon = ((i * 137.508) % 360) - 180;
      if (isLand(lat, lon)) PTS.push([rad(lat), rad(lon)]);
    }
    const xyz = (la: number, lo: number): [number, number, number] => [
      Math.cos(la) * Math.sin(lo),
      Math.sin(la),
      Math.cos(la) * Math.cos(lo),
    ];
    const CITY: Record<string, [number, number]> = {
      IN: [19, 73],
      US: [40, -74],
      GB: [51.5, -0.1],
      AE: [25, 55],
      SG: [1.3, 103.8],
      DE: [52.5, 13.4],
      AU: [-33.9, 151.2],
      JP: [35.7, 139.7],
      BR: [-23.5, -46.6],
      ZA: [-26, 28],
    };
    const ARC = ['US', 'GB', 'AE', 'SG', 'DE', 'AU', 'JP', 'BR', 'ZA'].map((k, i) => ({
      a: xyz(rad(CITY.IN[0]), rad(CITY.IN[1])),
      b: xyz(rad(CITY[k][0]), rad(CITY[k][1])),
      o: i * 0.55,
    }));
    let W = 0;
    let H = 0;
    let R = 0;
    let ox = 0;
    let oy = 0;
    let dpr = 1;
    let ry = -rad(CITY.IN[1]) + 0.25;
    let gin = false;
    let rafId = 0;
    const TILT = 0.42;
    const ct = Math.cos(TILT);
    const stT = Math.sin(TILT);
    function size() {
      if (!cv) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = cv.getBoundingClientRect();
      W = r.width;
      H = r.height;
      cv.width = W * dpr;
      cv.height = H * dpr;
      R = Math.min(W * 0.4, H * 0.27);
      ox = W * 0.5;
      oy = H * 0.5;
    }
    function proj(p: [number, number, number]): [number, number, number] {
      const c = Math.cos(ry);
      const s = Math.sin(ry);
      const x = p[0] * c + p[2] * s;
      const z = -p[0] * s + p[2] * c;
      const y2 = p[1] * ct - z * stT;
      const z2 = p[1] * stT + z * ct;
      return [ox + R * x, oy - R * y2, z2];
    }
    function frame(t: number) {
      if (!gin || disposed || !cx) return;
      rafId = window.requestAnimationFrame(frame);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, W, H);
      ry += 0.0016;
      const g = cx.createRadialGradient(ox - R * 0.3, oy - R * 0.4, R * 0.1, ox, oy, R);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(120,110,255,.1)');
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(ox, oy, R, 0, 7);
      cx.fill();
      cx.strokeStyle = 'rgba(91,75,245,.18)';
      cx.lineWidth = 1;
      cx.stroke();
      for (const [la, lo] of PTS) {
        const [x, y, z] = proj(xyz(la, lo));
        if (z <= 0) continue;
        cx.fillStyle = `rgba(86,82,200,${0.2 + z * 0.65})`;
        cx.fillRect(x - 0.85, y - 0.85, 1.7, 1.7);
      }
      const T = t / 1000;
      for (const a of ARC) {
        const prog = ((T * 0.28 + a.o) % 2.2) / 1.2;
        const hd = Math.min(prog, 1);
        const tl = Math.max(0, prog - 0.55);
        const fade = prog > 1 ? Math.max(0, 1 - (prog - 1) * 2.2) : 1;
        if (fade <= 0 || hd <= tl) continue;
        cx.lineWidth = 2;
        let last: [number, number, number] | null = null;
        for (let k = 0; k <= 36; k++) {
          const u = tl + ((hd - tl) * k) / 36;
          const om = Math.acos(Math.min(1, a.a[0] * a.b[0] + a.a[1] * a.b[1] + a.a[2] * a.b[2]));
          const sa = Math.sin(om);
          const w1 = Math.sin((1 - u) * om) / sa;
          const w2 = Math.sin(u * om) / sa;
          let v: [number, number, number] = [
            w1 * a.a[0] + w2 * a.b[0],
            w1 * a.a[1] + w2 * a.b[1],
            w1 * a.a[2] + w2 * a.b[2],
          ];
          const l = 1 + 0.28 * Math.sin(Math.PI * u);
          v = [v[0] * l, v[1] * l, v[2] * l];
          const p = proj(v);
          if (last && p[2] > -0.05 && last[2] > -0.05) {
            cx.strokeStyle = `rgba(${25 + Math.round(u * 66)},${195 - Math.round(u * 120)},${209 + Math.round(u * 36)},${(k / 36) * fade})`;
            cx.beginPath();
            cx.moveTo(last[0], last[1]);
            cx.lineTo(p[0], p[1]);
            cx.stroke();
          }
          last = p;
        }
        if (last && last[2] > 0) {
          cx.fillStyle = `rgba(255,255,255,${fade})`;
          cx.strokeStyle = `rgba(91,75,245,${fade})`;
          cx.lineWidth = 2;
          cx.beginPath();
          cx.arc(last[0], last[1], 3.2, 0, 7);
          cx.fill();
          cx.stroke();
        }
      }
      for (const a of ARC) {
        const q = proj(a.b);
        if (q[2] > 0.05) {
          cx.fillStyle = '#fff';
          cx.strokeStyle = 'rgba(91,75,245,.85)';
          cx.lineWidth = 1.6;
          cx.beginPath();
          cx.arc(q[0], q[1], 3, 0, 7);
          cx.fill();
          cx.stroke();
        }
      }
      const hp = proj(ARC[0].a);
      if (hp[2] > 0) {
        const pl = (T * 1.2) % 1;
        cx.strokeStyle = `rgba(91,75,245,${0.6 * (1 - pl)})`;
        cx.lineWidth = 1.5;
        cx.beginPath();
        cx.arc(hp[0], hp[1], 4 + pl * 16, 0, 7);
        cx.stroke();
        cx.fillStyle = '#5b4bf5';
        cx.beginPath();
        cx.arc(hp[0], hp[1], 4, 0, 7);
        cx.fill();
      }
    }
    size();
    window.addEventListener('resize', size);

    /* reveal + in-view */
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const t = e.target as HTMLElement;
          t.classList.toggle('in', e.isIntersecting);
          if (e.isIntersecting) {
            t.classList.add('show');
            if (t.dataset.k === 'e' && !gin) {
              gin = true;
              size();
              rafId = window.requestAnimationFrame(frame);
            }
          } else if (t.dataset.k === 'e') {
            gin = false;
            window.cancelAnimationFrame(rafId);
          }
        }),
      { threshold: 0.2 }
    );
    $$<HTMLElement>('.rv').forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
      io.observe(el);
    });

    return () => {
      disposed = true;
      gin = false;
      window.cancelAnimationFrame(rafId);
      window.clearInterval(mt);
      window.clearInterval(qtTimer);
      window.clearInterval(rt2);
      window.clearInterval(at);
      window.clearTimeout(showTimeout);
      window.removeEventListener('resize', size);
      io.disconnect();
      closeBtn?.removeEventListener('click', onClose);
      dlg?.removeEventListener('click', onBackdrop);
      cardCleanups.forEach((fn) => fn());
      mbCleanups.forEach((fn) => fn());
      rcsCleanups.forEach((fn) => fn());
      rowCleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={rootRef} className="nx-flex">
      <section className="sec" aria-labelledby="nx-flex-title">
        <div className="head rv">
          <h2 id="nx-flex-title">Flexible solutions for every way money moves</h2>
          <p>
            Send, collect and pay out across borders with a set of payment tools – designed to work
            individually or together.
          </p>
        </div>

        <div className="grid">
          <article className="card A w2 rv" data-k="a">
            <h3>
              <span className="ey">COLLECT</span>Collect and pay out across borders – by bank, UPI,
              card or wallet
            </h3>
            <button className="xp" type="button" aria-label="Open: Collect and pay out across borders">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 2h5v5M7 14H2V9" />
              </svg>
            </button>
            <div className="wedge grain" />
            <div className="phone">
              <div className="scr ui">
                <svg className="nfc" viewBox="0 0 34 34">
                  <circle cx="17" cy="17" r="3" />
                  <path d="M22 12a7 7 0 010 10" />
                  <path d="M26 8a13 13 0 010 18" />
                </svg>
                <small>Pay Acme Imports</small>
                <div className="amt">$1,200.00</div>
                <small>
                  Tap, insert or scan
                  <br />
                  to pay
                </small>
                <div className="ln">
                  <span>Invoice #4021</span>
                  <span>$1,200.00</span>
                </div>
                <div className="ln">
                  <span>Total</span>
                  <span>$1,200.00</span>
                </div>
                <div className="go">Continue</div>
              </div>
            </div>
            <div className="brw ui">
              <div className="bar">
                <i />
                <i />
                <i />
                <div className="url">🔒 pay.nixafin.com/checkout</div>
              </div>
              <div className="bd2">
                <div className="fm">
                  <div className="brand">
                    <b />
                    Acme Imports
                  </div>
                  <span className="fl">Email</span>
                  <div className="fi">meera@acmeimports.com</div>
                  <div className="bt">
                    <span style={{ background: '#5b4bf5' }}>Pay with UPI</span>
                    <span style={{ background: '#000' }}>Card</span>
                  </div>
                  <div className="or">or choose a method</div>
                  <div className="ml" id="nx-ml">
                    {METHODS.map((m, i) => (
                      <button key={m[0]} type="button" className="mt" data-i={i}>
                        {m[0]}
                        <em>{m[2]} fee</em>
                        <small>{m[1]}</small>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="sm">
                  <h5>Order summary</h5>
                  <div className="it">
                    <i />
                    <div>
                      <b>Invoice #4021</b>
                      <span className="m">Acme Imports</span>
                    </div>
                  </div>
                  <div className="sr">
                    <span>Subtotal</span>
                    <b>$1,200.00</b>
                  </div>
                  <div className="sr">
                    <span>Fee</span>
                    <b id="nx-sf" />
                  </div>
                  <div className="sr">
                    <span>Rate</span>
                    <b>1 USD = ₹83.50</b>
                  </div>
                  <div className="sr t">
                    <span>Total</span>
                    <b id="nx-st" />
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="card B rv" data-k="b">
            <h3>
              <span className="ey">SEND</span>Lock the rate and know what lands
            </h3>
            <button className="xp" type="button" aria-label="Open: Lock the rate and know what lands">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 2h5v5M7 14H2V9" />
              </svg>
            </button>
            <div className="wash grain" />
            <div className="q pnl ui">
              <div className="qh">
                <i>$</i>
                <div>
                  <b>USD to INR quote</b>
                  <span className="m">Rate locked</span>
                </div>
              </div>
              <div className="qb">Amount that lands</div>
              <div className="qv">₹1,00,200</div>
              <div className="meter">
                <i />
              </div>
              <div className="m" style={{ marginTop: 8, fontSize: 12 }}>
                Quote valid for <span id="nx-qt">0:30</span>
              </div>
            </div>
            <div className="r pnl ui">
              <div className="m">Mid-market rate, last 30 days</div>
              <div className="big">₹83.52</div>
              <div className="ch" id="nx-ch">
                {BAR_HEIGHTS.map((h, i) => (
                  <i key={i} style={{ '--i': i, height: `${h}%` } as React.CSSProperties} />
                ))}
              </div>
            </div>
          </article>

          <article className="card C rv" data-k="c">
            <h3>
              <span className="ey">PAY OUT</span>Catch transfer issues before money moves
            </h3>
            <button
              className="xp"
              type="button"
              aria-label="Open: Catch transfer issues before money moves"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 2h5v5M7 14H2V9" />
              </svg>
            </button>
            <div className="wash grain" />
            <div className="fm2 pnl ui">
              <span className="fl">Account holder</span>
              <div className="fi">Hanna Weber</div>
              <span className="fl">IBAN</span>
              <div className="fi">DE89 3704 0044 0532 0130 00</div>
              <div className="two">
                <div>
                  <span className="fl">SWIFT / BIC</span>
                  <div className="fi">COBADEFF</div>
                </div>
                <div>
                  <span className="fl">Country</span>
                  <div className="fi">Germany</div>
                </div>
              </div>
            </div>
            <div className="an pnl ui">
              <h6>Transfer check</h6>
              <div className="stt">
                <span>CHECKS COMPLETE</span>
                <span className="pc" />
              </div>
              <div className="pb">
                <i />
              </div>
              <div className="ar">
                <span>Account name match</span>
                <span className="tag">Matched</span>
              </div>
              <div className="ar">
                <span>Sanctions screening</span>
                <span className="tag">Clear</span>
              </div>
              <div className="ar">
                <span>Amount limit</span>
                <span className="tag y">Within limit</span>
              </div>
            </div>
          </article>

          <article className="card D rv" data-k="d">
            <h3>
              <span className="ey">REMIT</span>Send money home to family
            </h3>
            <button className="xp" type="button" aria-label="Open: Send money home to family">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 2h5v5M7 14H2V9" />
              </svg>
            </button>
            <div className="wash" />
            <div className="rem ui" id="nx-remBox">
              <div className="pnl rp1">
                <div className="rh">
                  <b>Send money home</b>
                  <span className="dvp" id="nx-dvp">
                    Delivered in 41s
                  </span>
                </div>
                <svg viewBox="0 0 330 126" aria-hidden="true">
                  <defs>
                    <linearGradient id="nx-gr" x1="0" x2="1">
                      <stop offset="0" stopColor="#19c3d1" />
                      <stop offset="1" stopColor="#5b4bf5" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M74 70 C 120 4, 210 4, 256 70"
                    fill="none"
                    stroke="#d9d6f3"
                    strokeWidth="2"
                    strokeDasharray="2 7"
                    strokeLinecap="round"
                  />
                  <path
                    className="tr"
                    pathLength={1}
                    d="M74 70 C 120 4, 210 4, 256 70"
                    fill="none"
                    stroke="url(#nx-gr)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <g id="nx-pn">
                    <circle cx="50" cy="76" r="26" fill="#fff" stroke="#e4e1f6" />
                    <circle cx="50" cy="69" r="7" fill="none" stroke="#14112e" strokeWidth="2" />
                    <path
                      d="M36 91c2-9 8-12 14-12s12 3 14 12"
                      fill="none"
                      stroke="#14112e"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>
                  <circle cx="280" cy="76" r="26" fill="#fff" stroke="#e4e1f6" />
                  <circle cx="280" cy="69" r="7" fill="none" stroke="#14112e" strokeWidth="2" />
                  <path
                    d="M266 91c2-9 8-12 14-12s12 3 14 12"
                    fill="none"
                    stroke="#14112e"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <text
                    x="50"
                    y="122"
                    fontSize="12"
                    fontWeight="600"
                    textAnchor="middle"
                    fill="#14112e"
                  >
                    You, UAE
                  </text>
                  <text
                    id="nx-rn2"
                    x="280"
                    y="122"
                    fontSize="12"
                    fontWeight="600"
                    textAnchor="middle"
                    fill="#14112e"
                  >
                    Papa, India
                  </text>
                  <g className="tick2">
                    <circle cx="300" cy="52" r="10" fill="#19c3d1" stroke="#fff" strokeWidth="2" />
                    <path
                      d="M295.5 52l3.2 3.2 5.2-6.4"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <g
                    className="coin2"
                    style={{ offsetPath: "path('M74 70 C 120 4, 210 4, 256 70')" }}
                  >
                    <circle r="13" fill="#fff" stroke="#c9c3fa" />
                    <text
                      y="4.5"
                      fontSize="12"
                      fontWeight="700"
                      textAnchor="middle"
                      fill="#5b4bf5"
                    >
                      ₹
                    </text>
                  </g>
                </svg>
              </div>
              <div className="pnl rp2">
                <div className="two2">
                  <div>
                    <span className="m">You send</span>
                    <b>AED 2,000.00</b>
                  </div>
                  <div>
                    <span className="m">They get</span>
                    <b>₹45,128</b>
                  </div>
                </div>
                <div className="m" style={{ fontSize: 11.5, margin: '10px 0 8px' }}>
                  Rate locked: 1 AED = ₹22.70 · Fee AED 12.00
                </div>
                <div id="nx-rl">
                  {REMIT_RECIPIENTS.map((r, i) => (
                    <button key={r[0]} type="button" className="rc2" data-i={i}>
                      <i style={{ background: r[3] }}>{r[0][0]}</i>
                      <div>
                        {r[0]}
                        <span>{r[1]}</span>
                      </div>
                      <em>{r[2]}</em>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <article className="card E rv" data-k="e">
            <h3>
              <span className="ey">REACH</span>Reach banks and wallets around the world
            </h3>
            <button
              className="xp"
              type="button"
              aria-label="Open: Reach banks and wallets around the world"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 2h5v5M7 14H2V9" />
              </svg>
            </button>
            <canvas id="nx-gl" aria-hidden="true" />
            <div className="lg">
              <span>UPI</span>
              <span>SWIFT</span>
              <span>Bank transfer</span>
              <span>Cards</span>
              <span>Wallets</span>
              <span>Local rails</span>
            </div>
          </article>

          <article className="card F w3 rv" data-k="f">
            <h3>
              <span className="ey">PLATFORMS</span>Embed cross-border payments in your platform
            </h3>
            <button
              className="xp"
              type="button"
              aria-label="Open: Embed cross-border payments in your platform"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 2h5v5M7 14H2V9" />
              </svg>
            </button>
            <div className="hr" />
            <div className="hl" />
            <div className="rc pnl ui" id="nx-rc">
              <div className="hd">
                <i id="nx-ri" />
                <span id="nx-rn" />
              </div>
              <p className="sw2">
                <b>Thank you!</b>
                <span id="nx-rm" />
              </p>
              <div className="rr">
                <span>Payout number</span>
                <span id="nx-r1" />
              </div>
              <div className="rr">
                <span>Date</span>
                <span>16 Dec</span>
              </div>
              <div className="rr">
                <span>Method</span>
                <span className="sw" id="nx-r2" />
              </div>
              <div className="rr">
                <span>You paid</span>
                <span id="nx-r3" />
              </div>
              <div className="rr t">
                <span>Lands</span>
                <span id="nx-r4" />
              </div>
            </div>
            <div className="brw ui">
              <div className="bar">
                <i />
                <i />
                <i />
                <div className="url">🔒 dashboard.marketco.com</div>
              </div>
              <div className="dsh">
                <div className="sb">
                  <div className="brand">
                    <b style={{ background: 'linear-gradient(135deg,#ff7ad9,#7d8bff)' }} />
                    Marketco
                  </div>
                </div>
                <div className="mn">
                  <h4>Connected accounts</h4>
                  <table>
                    <thead>
                      <tr>
                        <th>Accounts</th>
                        <th>Account country</th>
                        <th>Payment balance (INR)</th>
                        <th>Volume (INR)</th>
                      </tr>
                    </thead>
                    <tbody id="nx-tb">
                      {ACCOUNTS.map((a, i) => (
                        <tr key={a[0]} data-i={i} tabIndex={0}>
                          <td>
                            <span className="av" style={{ background: a[7] }}>
                              {a[0][0]}
                            </span>
                            {a[0]}
                          </td>
                          <td>{a[1]}</td>
                          <td>₹{fmt2(a[3], 'en-IN')}</td>
                          <td>₹{fmt2(a[4], 'en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="cta">
          <Link className="b1" to="/contact">
            Get a quote{' '}
            <svg viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a
            className="b2"
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" style={{ stroke: '#5b4bf5' }}>
              <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />
            </svg>
            Talk to our FX desk
          </a>
        </div>
      </section>

      <dialog id="nx-dlg" aria-labelledby="nx-dt">
        <div className="db">
          <button className="close" type="button" aria-label="Close">
            ×
          </button>
          <h3 id="nx-dt" />
          <p id="nx-dp" />
          <ul id="nx-dl" />
        </div>
      </dialog>
    </div>
  );
}
