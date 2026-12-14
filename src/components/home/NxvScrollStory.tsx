import { useEffect, useRef } from 'react';
import { DOTS, LOGO } from './nxvStoryData';

const VH_PER_SEC = 20;
const END = 46.8;

export function NxvScrollStory() {
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const darkRef = useRef<HTMLDivElement | null>(null);
  const lightRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const rootEl = rootRef.current;
    const stageEl = stageRef.current;
    const worldEl = worldRef.current;
    const darkEl = darkRef.current;
    const lightEl = lightRef.current;
    const barEl = barRef.current;
    const skipEl = skipRef.current;
    if (!rootEl || !stageEl || !worldEl || !darkEl || !lightEl || !barEl || !skipEl) return;

    const root = rootEl;
    const stage = stageEl;
    const world = worldEl;
    const dark = darkEl;
    const light = lightEl;
    const bar = barEl;
    const skip = skipEl;

    dark.innerHTML = '';
    light.innerHTML = '';
    world.innerHTML = '';

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let P = false;
    let W = 848;
    let H = 406;
    let S = 1;

    function cl(v: number) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }
    function sg(t: number, a: number, b: number) {
      return cl((t - a) / (b - a));
    }
    function eo(x: number) {
      return 1 - Math.pow(1 - x, 3);
    }
    function io(x: number) {
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }
    function mix(a: number, b: number, k: number) {
      return a + (b - a) * k;
    }
    function el(cls: string, html?: string, parent?: HTMLElement) {
      const d = document.createElement('div');
      d.className = cls;
      d.innerHTML = html || '';
      (parent || world).appendChild(d);
      return d;
    }
    function put(
      e: HTMLElement | SVGSVGElement,
      x: number,
      y: number,
      o: number,
      s?: number,
      extra?: string,
      blur?: number
    ) {
      e.style.opacity = String(o);
      e.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      if (o <= 0.01) return;
      const w = e instanceof HTMLElement ? e.offsetWidth : e.getBoundingClientRect().width / S || W;
      const h = e instanceof HTMLElement ? e.offsetHeight : e.getBoundingClientRect().height / S || H;
      e.style.transform =
        'translate(' +
        (x - w / 2) +
        'px,' +
        (y - h / 2) +
        'px) scale(' +
        (s === undefined ? 1 : s) +
        ') ' +
        (extra || '');
      e.style.filter = blur && blur > 0.2 ? 'blur(' + blur + 'px)' : 'none';
    }

    /* ---------- backgrounds ---------- */
    function blobs(host: HTMLElement, list: string[]) {
      return list.map((b) => {
        const d = el('blob', '', host);
        d.style.background = 'radial-gradient(closest-side,' + b + ',transparent)';
        return d;
      });
    }
    const db = blobs(dark, ['rgba(135,95,215,.55)', 'rgba(20,150,160,.45)', 'rgba(35,75,170,.5)']);
    const DP = [
      [22, 45],
      [80, 55],
      [50, 108],
    ];
    const lb = blobs(light, [
      'rgba(232,170,245,.6)',
      'rgba(120,215,215,.6)',
      'rgba(232,135,248,.65)',
      'rgba(130,185,250,.65)',
    ]);
    const LK: [number, number[], number[], number[], number[]][] = [
      [17, [0, 0, 0.6], [28, 25, 0.9], [72, 66, 0.9], [48, 82, 0.8]],
      [19, [0, 0, 0], [8, 15, 0.5], [75, 75, 0.2], [70, 85, 1]],
      [24, [8, 5, 0.8], [40, 40, 0], [38, 40, 1], [60, 75, 0.8]],
      [29, [10, 5, 0.7], [20, 40, 0], [75, 75, 0.9], [25, 30, 1]],
      [38.6, [5, 0, 0.8], [40, 55, 0.9], [66, 60, 1], [52, 92, 1]],
      [42.8, [5, 0, 0], [40, 55, 0], [66, 60, 0], [52, 92, 0]],
    ];
    function backgrounds(t: number) {
      db.forEach((b, i) => {
        b.style.left = DP[i][0] + Math.sin(t * 0.4 + i * 2) * 5 + '%';
        b.style.top = DP[i][1] + Math.cos(t * 0.35 + i) * 5 + '%';
      });
      let i = 0;
      while (i < LK.length - 1 && t >= LK[i + 1][0] - 0.4) i++;
      const a = LK[Math.max(0, i - 1)];
      const b = LK[i];
      const k = i ? io(sg(t, b[0] - 0.4, b[0] + 0.6)) : 1;
      lb.forEach((d, j) => {
        const u = a[j + 1] as number[];
        const v = b[j + 1] as number[];
        d.style.left = mix(u[0], v[0], k) + Math.sin(t * 0.7 + j * 1.7) * 3 + '%';
        d.style.top = mix(u[1], v[1], k) + Math.cos(t * 0.6 + j) * 3 + '%';
        d.style.opacity = String(mix(u[2], v[2], k));
      });
      let clip = 'none';
      let op = 0;
      if (t >= 16.65 && t < 33.6) {
        op = 1;
        const r = io(sg(t, 16.65, 17.35));
        if (r < 1) clip = 'circle(' + r * 75 + '% at 50% 52%)';
      } else if (t >= 33.6 && t < 34.1) {
        op = 1 - sg(t, 33.6, 34.1);
      } else if (t >= 38.25) {
        op = 1;
        const q = io(sg(t, 38.25, 38.95));
        if (q < 1) clip = 'circle(' + q * 75 + '% at 50% 55%)';
      }
      light.style.opacity = String(op);
      light.style.clipPath = clip;
      light.style.background =
        'rgb(' +
        [247, 247, 247]
          .map((v) => Math.round(mix(v, 254, sg(t, 42.4, 43.2))))
          .join(',') +
        ')';
    }

    /* ---------- titles ---------- */
    const TITLES = (
      [
        [0.3, 4.35, 'People and businesses now work across borders.', 0],
        [4.4, 7.85, 'But moving money across them<br>is still complicated.', 0],
        [8.05, 10.1, 'Different banks', 0],
        [10.2, 12.1, 'Different currencies', 0],
        [12.2, 14.55, 'Different payment rails', 0],
        [14.65, 16.7, 'NixaFin brings them together.', 0],
        [18.95, 23.75, 'Cross-border services for businesses.', 1],
        [23.8, 28.9, 'P2P remittances for families.', 1],
        [28.95, 33.45, 'Cross-border investment.', 1],
        [33.8, 38.3, 'One route, from sender to receiver.', 0],
        [38.8, 42.45, 'So you can', 1],
      ] as [number, number, string, number][]
    ).map((a) => ({ a: a[0], b: a[1], e: el('el title' + (a[3] ? ' ink' : ''), a[2]) }));

    function titles(t: number) {
      TITLES.forEach((o) => {
        const i = eo(sg(t, o.a, o.a + 0.35));
        const x = sg(t, o.b - 0.3, o.b);
        o.e.style.width = (P ? 384 : 800) + 'px';
        o.e.style.fontSize = (P ? 24 : 26) + 'px';
        put(o.e, W / 2, (P ? 80 : 42) - (1 - i) * 8, i * (1 - x), 1, '', (1 - i) * 7 + x * 7);
      });
    }

    /* ---------- 1. globe ---------- */
    const globe = document.createElement('canvas');
    globe.className = 'el';
    world.appendChild(globe);
    const gx = globe.getContext('2d');
    const GS = 520;
    const rad = Math.PI / 180;
    const ENDS = [
      [-92, -105, 1],
      [-89, -99, 1.2],
      [108, -66, 2],
      [101, -2, 2.1],
      [-144, -3, 2.4],
      [-51, -22, 1.8],
      [-71, -21, 2.2],
      [68, 40, 2.6],
      [-97, 38, 2.8],
      [122, 89, 3],
    ];
    function drawGlobe(t: number) {
      const o = 1 - sg(t, 7.75, 8.25);
      const R = mix(117, 151, eo(sg(t, 0, 1.6)));
      const res = Math.min(4, Math.max(2, S * (window.devicePixelRatio || 1)));
      const px = Math.round(GS * res);
      if (o > 0.01 && gx) {
        if (globe.width !== px) {
          globe.width = globe.height = px;
          globe.style.width = globe.style.height = GS + 'px';
        }
        gx.setTransform(res, 0, 0, res, 0, 0);
        gx.clearRect(0, 0, GS, GS);
        const c = GS / 2;
        const lon0 = mix(48, 82, eo(sg(t, 0, 2.4))) + sg(t, 2.4, 8) * 8;
        const lat0 = 17 * rad;
        const sp = 1 - sg(t, 0.2, 1.3);
        if (sp > 0) {
          gx.lineWidth = 1.2;
          for (let i = 0; i < 56; i++) {
            const a = (i / 56) * 6.283;
            const r0 = R + 28 + ((i * 37) % 41) + sg(t, 0, 1.3) * 60;
            const len = 14 + ((i * 53) % 30);
            gx.strokeStyle = 'rgba(190,210,255,' + sp * 0.4 + ')';
            gx.beginPath();
            gx.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0);
            gx.lineTo(c + Math.cos(a) * (r0 + len), c + Math.sin(a) * (r0 + len));
            gx.stroke();
          }
        }
        const g = gx.createRadialGradient(c, c, R * 0.2, c, c, R);
        g.addColorStop(0, '#060a14');
        g.addColorStop(1, '#0d1626');
        gx.fillStyle = g;
        gx.beginPath();
        gx.arc(c, c, R, 0, 7);
        gx.fill();
        gx.strokeStyle = 'rgba(120,160,230,.35)';
        gx.lineWidth = 1.2;
        gx.stroke();
        const s0 = Math.sin(lat0);
        const c0 = Math.cos(lat0);
        function proj(lat: number, lon: number): [number, number, number] {
          const f = lat * rad;
          const l = (lon - lon0) * rad;
          const cf = Math.cos(f);
          const sf = Math.sin(f);
          return [c + R * cf * Math.sin(l), c - R * (c0 * sf - s0 * cf * Math.cos(l)), s0 * sf + c0 * cf * Math.cos(l)];
        }
        for (let j = 0; j < DOTS.length; j += 2) {
          const q = proj(DOTS[j] / 10, DOTS[j + 1] / 10);
          if (q[2] < 0.02) continue;
          gx.fillStyle = 'rgba(150,205,225,' + (0.15 + q[2] * 0.7) + ')';
          gx.fillRect(q[0] - 0.8, q[1] - 0.8, 1.7, 1.7);
        }
        const h = proj(21, 78);
        const k = R / 151;
        ENDS.forEach((e, n) => {
          const u = eo(sg(t, e[2], e[2] + 0.9));
          if (!u) return;
          const ex = c + e[0] * k;
          const ey = c + e[1] * k;
          const mx = (h[0] + ex) / 2;
          const my = (h[1] + ey) / 2 - 14;
          gx.beginPath();
          let pt: [number, number] = [h[0], h[1]];
          for (let i = 0; i <= 30; i++) {
            const v = (i / 30) * u;
            const w = 1 - v;
            pt = [w * w * h[0] + 2 * w * v * mx + v * v * ex, w * w * h[1] + 2 * w * v * my + v * v * ey];
            if (i) gx.lineTo(pt[0], pt[1]);
            else gx.moveTo(pt[0], pt[1]);
          }
          gx.strokeStyle = n % 2 ? 'rgba(140,150,255,.75)' : 'rgba(185,130,250,.75)';
          gx.lineWidth = 1.2;
          gx.stroke();
          const m = ((t * 0.55 + n * 0.13) % 1) * u;
          const w = 1 - m;
          gx.fillStyle = '#cfd8ff';
          gx.beginPath();
          gx.arc(w * w * h[0] + 2 * w * m * mx + m * m * ex, w * w * h[1] + 2 * w * m * my + m * m * ey, 1.6, 0, 7);
          gx.fill();
          if (u > 0.97) {
            gx.fillStyle = '#fff';
            gx.beginPath();
            gx.arc(ex, ey, 2.4, 0, 7);
            gx.fill();
            gx.strokeStyle = 'rgba(255,255,255,.4)';
            gx.beginPath();
            gx.arc(ex, ey, 5, 0, 7);
            gx.stroke();
          }
        });
        if (t > 1.3) {
          gx.shadowColor = '#4db8ff';
          gx.shadowBlur = 14 * res;
          gx.fillStyle = '#7fd0ff';
          gx.beginPath();
          gx.arc(h[0], h[1], 3.8, 0, 7);
          gx.fill();
          gx.shadowBlur = 0;
        }
      }
      put(globe, W / 2, P ? 370 : 246, o, 1);
    }

    /* ---------- error chips ---------- */
    const ERR = (
      [
        ['Payment pending', 'Waiting on the other bank', '#e58cf0', 4.8, [115, 204], [100, 190]],
        ['Bank not supported', 'Try another route', '#5cc8ff', 5.0, [696, 184], [290, 190]],
        ['More documents needed', 'Sent back to the sender', '#8f7bff', 5.4, [125, 311], [118, 552]],
        ['Rate changed', 'Quote expired', '#d98cf5', 5.85, [698, 290], [312, 552]],
        ['Where is the money?', '', '#6fb6ff', 6.35, [640, 386], [200, 628]],
      ] as [string, string, string, number, [number, number], [number, number]][]
    ).map((a) => {
      const e = el('el err', a[0] + (a[1] ? '<small>' + a[1] + '</small>' : ''));
      e.style.setProperty('--c', a[2]);
      return { e, t: a[3], l: a[4], p: a[5] };
    });
    function errors(t: number) {
      ERR.forEach((o, i) => {
        const k = eo(sg(t, o.t, o.t + 0.45));
        const x = sg(t, 7.65, 8.05);
        const p = P ? o.p : o.l;
        put(o.e, p[0], p[1] + (1 - k) * 18 + Math.sin(t * 1.8 + i) * 2, k * (1 - x), 0.9 + 0.1 * k, '', x * 6);
      });
    }

    /* ---------- 2-5. banks, currencies, rails ---------- */
    const panels = ['BANKS', 'CURRENCIES', 'PAYMENT RAILS'].map((n) =>
      el('el panel', '<span class="label">' + n + '</span>')
    );
    const banks = [
      ['India', '#e28cf2'],
      ['UAE', '#3d7bff'],
      ['United Kingdom', '#1fb8c0'],
      ['Singapore', '#9a72f5'],
    ].map((b, i) => {
      const e = el('bank', '<i></i>Bank account<small>' + b[0] + '</small>', panels[0]);
      e.style.setProperty('--c', b[1]);
      e.style.left = 41 + i * 39.5 + 'px';
      e.style.top = 40 + i * 46 + 'px';
      return e;
    });
    const curs = ['₹', '$', '€', '£', '¥', 'د.إ'].map((s, i) => {
      const e = el('cur', s, panels[1]);
      e.style.setProperty(
        '--c',
        [
          'rgba(80,130,255,.55)',
          'rgba(30,170,170,.55)',
          'rgba(150,100,230,.55)',
          'rgba(180,110,220,.55)',
          'rgba(70,140,230,.55)',
          'rgba(60,150,160,.5)',
        ][i]
      );
      e.style.left = 69 + (i % 3) * 98 + 'px';
      e.style.top = 62 + Math.floor(i / 3) * 99 + 'px';
      return e;
    });
    const rails = [
      ['UPI', '#16c2b5'],
      ['SWIFT', '#5cc8ff'],
      ['Bank transfer', '#9a7bff'],
      ['Cards', '#e58cf0'],
      ['Wallets', '#8fd0ff'],
      ['Local rails', '#2f7dff'],
    ].map((r, i) => {
      const e = el('pill', r[0], panels[2]);
      e.style.setProperty('--c', r[1]);
      e.style.left = 24 + (i % 2) * 184 + 'px';
      e.style.top = 56 + Math.floor(i / 2) * 60 + 'px';
      return e;
    });
    function pop(e: HTMLElement, t: number, a: number, dx: number, dy: number) {
      const k = eo(sg(t, a, a + 0.45));
      e.style.opacity = String(k);
      e.style.transform = 'translate(' + (1 - k) * dx + 'px,' + (1 - k) * dy + 'px) scale(' + (0.85 + 0.15 * k) + ')';
    }
    function carousel(t: number) {
      const idx = io(sg(t, 9.8, 10.45)) + io(sg(t, 11.85, 12.5));
      const tog = io(sg(t, 14.4, 15.1));
      const out = io(sg(t, 16.3, 16.95));
      const o = sg(t, 7.8, 8.35) * (1 - sg(t, 16.55, 16.95));
      panels.forEach((p, i) => {
        const d = i - idx;
        const ad = Math.min(1, Math.abs(d));
        const cx = W / 2;
        const cy = P ? 370 : 231;
        const x1 = cx + d * (P ? 430 : 550);
        const s1 = (P ? 0.94 : 1) * (1 - 0.1 * ad);
        const x2 = P ? cx : 152 + i * 272;
        const y2 = P ? 220 + i * 172 : 231;
        const s2 = P ? 0.6 : 0.567;
        let x = mix(x1, x2, tog);
        let y = mix(cy, y2, tog);
        let s = mix(s1, s2, tog);
        x = mix(x, cx + (x - cx) * 0.45, out);
        y = mix(y, cy + (y - cy) * 0.45, out);
        s *= 1 - 0.45 * out;
        put(
          p,
          x,
          y,
          o * mix(1 - 0.55 * ad, 1, tog),
          s,
          'perspective(900px) rotateY(' + mix(-d * 9 + Math.sin(t * 1.3) * 1.5, 0, tog) + 'deg)',
          ad * 5 * (1 - tog) + out * 4
        );
      });
      banks.forEach((e, i) => pop(e, t, 8.2 + i * 0.33, -20, -14));
      curs.forEach((e, i) => pop(e, t, 10.3 + i * 0.14, 0, 18));
      rails.forEach((e, i) => pop(e, t, 12.3 + i * 0.15, i % 2 ? 24 : -24, 0));
    }

    /* ---------- logo ---------- */
    const logo = document.createElement('img');
    logo.className = 'el';
    logo.alt = '';
    logo.src = LOGO;
    world.appendChild(logo);
    let last = -1;
    logo.onload = () => {
      last = -1;
    };
    const url = el('el ink', 'nixafin.com');
    url.style.cssText = 'font-weight:700;font-size:18px';
    const ring = el('el', '');
    ring.style.cssText = 'width:200px;height:200px;border-radius:50%;border:1px solid rgba(80,90,210,.45)';
    function brand(t: number) {
      const first = t < 30;
      const a = first ? 16.75 : 42.55;
      const b = first ? 18.95 : 99;
      const k = eo(sg(t, a, a + 0.55));
      const x = sg(t, b - 0.35, b);
      const s = (P ? 0.85 : 1) * (0.88 + 0.12 * k + sg(t, a, a + 3) * 0.03);
      put(logo, W / 2, P ? 340 : 207, k * (1 - x), s, '', (1 - k) * 8 + x * 6);
      const r = sg(t, 16.8, 17.9);
      put(ring, W / 2, P ? 340 : 207, first && r > 0 ? 1 - r : 0, 0.6 + r * 3);
      const u = eo(sg(t, 43.8, 44.4));
      put(url, W / 2, (P ? 440 : 310) + (1 - u) * 10, u);
    }

    /* ---------- 6. business ---------- */
    function card(w: number, h: number, html: string, glows: [number, number, number, string][]) {
      const e = el(
        'el card',
        glows
          .map(
            (g) =>
              '<div class="glow" style="left:' +
              g[0] +
              'px;top:' +
              g[1] +
              'px;width:' +
              g[2] +
              'px;height:' +
              g[2] +
              'px;background:radial-gradient(closest-side,' +
              g[3] +
              ',transparent)"></div>'
          )
          .join('') + html
      );
      e.style.width = w + 'px';
      e.style.height = h + 'px';
      return e;
    }
    const biz = card(
      534,
      312,
      '<h4 style="left:30px;top:21px">Incoming payments</h4><span class="badge" style="right:24px;top:18px">Business account</span>' +
        [
          ['€', 'Client payment', 'Europe', '#ded9fb'],
          ['$', 'Export invoice', 'United States', '#c4ecec'],
          ['£', 'Supplier refund', 'United Kingdom', '#f2d5f6'],
          ['د.إ', 'Marketplace payout', 'UAE', '#cfe0fd'],
        ]
          .map(
            (r, i) =>
              '<div class="row" style="top:' + (64 + i * 57) + 'px;--c:' + r[3] + '"><i>' + r[0] + '</i>' + r[1] + '<small>' + r[2] + '</small><b>✓ Received</b></div>'
          )
          .join(''),
      [
        [240, 90, 380, 'rgba(140,200,250,.65)'],
        [20, 150, 320, 'rgba(150,190,250,.4)'],
        [80, 20, 260, 'rgba(150,225,225,.4)'],
      ]
    );
    const rows = Array.from(biz.querySelectorAll<HTMLElement>('.row'));
    function cardPose(e: HTMLElement, t: number, a: number, b: number, lx: number, ly: number, ps: number) {
      const k = eo(sg(t, a, a + 0.7));
      const x = sg(t, b - 0.35, b);
      put(
        e,
        P ? W / 2 : lx,
        (P ? 370 : ly) + (1 - k) * 80,
        k * (1 - x),
        (P ? ps : 1) * (1 - x * 0.05),
        'perspective(1100px) rotateX(' + (1 - k) * 22 + 'deg) rotateY(' + mix(-9, 5, sg(t, a, b)) + 'deg)',
        x * 5
      );
    }
    function business(t: number) {
      cardPose(biz, t, 18.9, 23.8, 430, 242, 0.72);
      rows.forEach((r, i) => {
        pop(r, t, 19.85 + i * 0.45, -16, 0);
        const b = r.querySelector('b') as HTMLElement;
        const k = eo(sg(t, 20.35 + i * 0.45, 20.65 + i * 0.45));
        b.style.opacity = String(k);
        b.style.transform = 'scale(' + (0.7 + 0.3 * k) + ')';
      });
    }

    /* ---------- 7. family ---------- */
    const person =
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="3.8"/><path d="M4.5 21c0-4.5 3.2-7 7.5-7s7.5 2.5 7.5 7"/></svg>';
    const fam = card(
      566,
      306,
      '<h4 style="left:28px;top:27px">Send money home</h4><span class="del" style="right:20px;top:20px;background:#fff;border-radius:9px;padding:6px 9px;color:#0f8f93;font-weight:700;font-size:12.5px;box-shadow:0 6px 14px rgba(80,90,140,.15)">Delivered</span>' +
        '<svg class="lines" width="566" height="306"><path class="arc" d="M159 150 C 240 72, 353 72, 434 150" style="stroke:#9a6cf0;stroke-width:1.8"/></svg>' +
        '<div class="av" style="left:60px;top:108px;--c:#dcc8fb">' +
        person +
        '</div><div class="av fa" style="left:432px;top:108px;--c:#bfe6ee">' +
        person +
        '</div>' +
        '<div class="name" style="left:57px;top:215px">Sender</div><div class="name" style="left:429px;top:208px">Family</div>' +
        '<div class="coin mv" style="left:0;top:0;--c:#e3d2fb">د.إ</div>' +
        '<div class="ok" style="left:495px;top:100px;width:32px;height:32px;border-radius:50%;background:#fff;border:2px solid #0f8f93;color:#0f8f93;display:grid;place-items:center;font-weight:800">✓</div>',
      [
        [40, -20, 360, 'rgba(238,165,244,.7)'],
        [200, 60, 330, 'rgba(180,140,250,.7)'],
        [180, 170, 300, 'rgba(140,190,250,.55)'],
      ]
    );
    const arc = fam.querySelector('.arc') as SVGPathElement;
    const mv = fam.querySelector('.mv') as HTMLElement;
    const ok = fam.querySelector('.ok') as HTMLElement;
    const del = fam.querySelector('.del') as HTMLElement;
    const fa = fam.querySelector('.fa') as HTMLElement;
    const avs = Array.from(fam.querySelectorAll<HTMLElement>('.av'));
    const arcLen = arc.getTotalLength();
    function family(t: number) {
      cardPose(fam, t, 23.75, 28.95, 405, 242, 0.68);
      avs.forEach((a, i) => {
        const k = eo(sg(t, 24 + i * 0.15, 24.5 + i * 0.15));
        a.style.opacity = String(k);
        a.style.transform = 'scale(' + (0.6 + 0.4 * k) + ')';
      });
      const u = io(sg(t, 25.5, 27.2));
      arc.style.strokeDasharray = String(arcLen);
      arc.style.strokeDashoffset = String(arcLen * (1 - u));
      arc.style.opacity = String(u > 0 ? 1 : 0);
      const pt = arc.getPointAtLength(arcLen * u);
      const turn = sg(t, 26.1, 26.7);
      mv.textContent = turn < 0.5 ? 'د.إ' : '₹';
      mv.style.opacity = String(sg(t, 24.7, 25) * (1 - sg(t, 27.2, 27.5)));
      mv.style.transform =
        'translate(' +
        (pt.x - 22) +
        'px,' +
        (pt.y - 22 - (1 - u) * 8) +
        'px) rotateY(' +
        (turn < 0.5 ? turn * 180 : (turn - 1) * 180) +
        'deg)';
      const k = eo(sg(t, 27.2, 27.6));
      ok.style.opacity = String(k);
      ok.style.transform = 'scale(' + (0.3 + 0.7 * k) + ')';
      del.style.opacity = String(k);
      fa.style.boxShadow = '0 0 0 ' + k * 7 + 'px rgba(110,180,205,.35),0 12px 24px rgba(90,70,150,.2)';
    }

    /* ---------- 8. invest ---------- */
    const inv = card(
      560,
      300,
      '<h4 style="left:28px;top:25px">Invest across borders</h4>' +
        '<svg class="lines" width="560" height="300"><path d="M110 89 C 230 89, 230 160, 353 160" style="stroke:#3d86e8;stroke-width:1.8"/><path d="M110 160 L 353 160" style="stroke:#9a6cf0;stroke-width:1.8"/><path d="M110 231 C 230 231, 230 160, 353 160" style="stroke:#22aab8;stroke-width:1.8"/></svg>' +
        '<div class="coin" style="left:66px;top:67px;--c:#a9d3fb">$</div><div class="coin" style="left:66px;top:138px;--c:#dccbfb">€</div><div class="coin" style="left:66px;top:209px;--c:#b5e8e8">£</div>' +
        '<div class="pf" style="left:353px;top:96px;width:164px;height:132px;border-radius:14px;border:1px solid #fff;background:linear-gradient(150deg,#fbf9ff,#c3b4fa);box-shadow:0 16px 30px rgba(90,80,170,.25);padding:19px 18px;font-size:13px;font-weight:500;line-height:23px"><b style="font-size:15.5px;display:block;margin-bottom:4px">Your portfolio</b><div>US market</div><div>Europe market</div><div>UK market</div></div>',
      [
        [-90, -60, 360, 'rgba(130,200,252,.75)'],
        [260, 60, 360, 'rgba(175,135,250,.65)'],
        [100, 160, 300, 'rgba(130,185,250,.5)'],
      ]
    );
    const coins = Array.from(inv.querySelectorAll<HTMLElement>('.coin'));
    const paths = Array.from(inv.querySelectorAll<SVGPathElement>('path'));
    const pf = inv.querySelector('.pf') as HTMLElement;
    const mk = Array.from(pf.querySelectorAll<HTMLElement>('div'));
    const lens = paths.map((p) => p.getTotalLength());
    function invest(t: number) {
      cardPose(inv, t, 28.9, 33.5, 429, 242, 0.68);
      coins.forEach((c, i) => {
        const k = eo(sg(t, 29.4 + i * 0.25, 29.8 + i * 0.25));
        c.style.opacity = String(k);
        c.style.transform = 'scale(' + (0.5 + 0.5 * k) + ')';
      });
      paths.forEach((p, i) => {
        const u = io(sg(t, 30.35 + i * 0.2, 31.15 + i * 0.2));
        p.style.strokeDasharray = String(lens[i]);
        p.style.strokeDashoffset = String(lens[i] * (1 - u));
        p.style.opacity = String(u > 0 ? 1 : 0);
      });
      pop(pf, t, 30.85, 24, 0);
      mk.forEach((m, i) => {
        m.style.opacity = String(sg(t, 31.4 + i * 0.3, 31.7 + i * 0.3));
      });
    }

    /* ---------- 9. one route ---------- */
    const route = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    route.setAttribute('class', 'el lines');
    world.appendChild(route);
    route.innerHTML =
      '<defs><linearGradient id="nxg" gradientUnits="userSpaceOnUse"><stop stop-color="#a98cf5"/><stop offset=".5" stop-color="#6aa8f5"/><stop offset="1" stop-color="#2fc0c8"/></linearGradient></defs><path style="stroke:rgba(255,255,255,.17);stroke-width:2"/><path style="stroke:url(#nxg);stroke-width:2.4"/><circle r="12" style="stroke:none;fill:rgba(190,200,255,.35)"/><circle r="5" style="stroke:none;fill:#fff"/>';
    const rBase = route.children[1] as SVGPathElement;
    const rLive = route.children[2] as SVGPathElement;
    const halo = route.children[3] as SVGCircleElement;
    const dot = route.children[4] as SVGCircleElement;
    const grad = route.querySelector('linearGradient') as SVGLinearGradientElement;
    const STOPS = (
      [
        ['Send', 66, 37, 'rgba(150,110,230,.38)'],
        ['Collect', 80, 37],
        ['Convert', 86, 37],
        ['Pay out', 82, 37],
        ['Receive', 96, 40, 'rgba(35,160,165,.4)'],
      ] as [string, number, number, string?][]
    ).map((s) => {
      const e = el('el rp', s[0]);
      e.style.width = s[1] + 'px';
      e.style.height = s[2] + 'px';
      return { e, bg: s[3], x: 0, y: 0 };
    });
    let rLen = 0;
    let at: number[] = [];
    function routeLayout() {
      let d: string;
      let pos: [number, number][];
      if (P) {
        d =
          'M100 170 C 100 225, 300 225, 300 280 C 300 335, 100 335, 100 390 C 100 445, 300 445, 300 500 C 300 555, 100 555, 100 610';
        pos = [
          [100, 170],
          [300, 280],
          [100, 390],
          [300, 500],
          [100, 610],
        ];
        at = [0, 0.25, 0.5, 0.75, 1];
      } else {
        d =
          'M170 241 C 215 218, 235 188, 282 188 C 345 188, 365 285, 424 285 C 485 285, 505 188, 568 188 C 615 188, 640 232, 678 244';
        pos = [
          [145, 245],
          [282, 145],
          [424, 243],
          [566, 145],
          [704, 245],
        ];
        at = [0, 0.22, 0.5, 0.78, 1];
      }
      route.setAttribute('width', String(W));
      route.setAttribute('height', String(H));
      rBase.setAttribute('d', d);
      rLive.setAttribute('d', d);
      grad.setAttribute('x1', String(P ? 0 : 170));
      grad.setAttribute('x2', String(P ? 0 : 680));
      grad.setAttribute('y1', String(P ? 170 : 0));
      grad.setAttribute('y2', String(P ? 610 : 0));
      rLen = rBase.getTotalLength();
      STOPS.forEach((s, i) => {
        s.x = pos[i][0];
        s.y = pos[i][1];
      });
    }
    const TS = [0, 12, 25, 40, 55];
    const TX = ['Sender starts', 'Funds collected', 'Rate locked, converted', 'Sent on local rail', 'Money arrives'];
    const tLabs = TS.map((s, i) => el('el tlab', '<b>0:' + (s < 10 ? '0' : '') + s + '</b><span>' + TX[i] + '</span>'));
    function timeline(t: number, o: number, u: number) {
      const k = eo(sg(t, 34.5, 35.1)) * o;
      tLabs.forEach((l, j) => {
        const lit = u >= at[j] - 0.02 && u > 0;
        put(l, STOPS[j].x, P ? STOPS[j].y + 34 : 348, k * (lit ? 1 : 0.5));
      });
    }
    function oneRoute(t: number) {
      const o = eo(sg(t, 33.7, 34.2)) * (1 - sg(t, 38.2, 38.55));
      const u = sg(t, 35, 36.9);
      put(route, W / 2, H / 2, o);
      rLive.style.strokeDasharray = String(rLen);
      rLive.style.strokeDashoffset = String(rLen * (1 - u));
      rLive.style.opacity = String(u > 0 ? 1 : 0);
      const pt = rBase.getPointAtLength(rLen * u);
      [halo, dot].forEach((c) => {
        c.setAttribute('cx', String(pt.x));
        c.setAttribute('cy', String(pt.y));
        c.style.opacity = String(sg(t, 34.5, 34.8) * (1 - sg(t, 36.9, 37.1)));
      });
      STOPS.forEach((s, i) => {
        const k = eo(sg(t, 33.8 + i * 0.13, 34.25 + i * 0.13));
        const lit = i > 0 && i < 4 && u >= at[i] - 0.04;
        s.e.style.background = lit ? '#fff' : s.bg || 'rgba(255,255,255,.09)';
        s.e.style.color = lit ? '#0a0a0f' : '#fff';
        s.e.style.boxShadow = lit ? '0 0 22px rgba(190,200,255,.6)' : 'none';
        put(s.e, s.x, s.y + (1 - k) * 14, o * k, i === 4 ? 1 + 0.08 * Math.sin(sg(t, 36.9, 37.4) * Math.PI) : 1);
      });
      timeline(t, o, u);
    }

    /* ---------- 10. so you can ---------- */
    const tiles = [
      ['Send', '#cfeaec', '#98ccf8', '<path d="M21 3 3 10.5l8 2.5 2.5 8L21 3ZM11 13 21 3"/>'],
      ['Spend', '#ecdff7', '#cba8fb', '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h5"/>'],
      [
        'Anywhere',
        '#f3cdf2',
        '#b9d3e8',
        '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>',
      ],
    ].map((a) => {
      const e = el('el tile', '<svg viewBox="0 0 24 24">' + a[3] + '</svg><span>' + a[0] + '</span>');
      e.style.setProperty('--m', a[1]);
      e.style.setProperty('--e', a[2]);
      return e;
    });
    function youCan(t: number) {
      const out = io(sg(t, 42.2, 42.75));
      tiles.forEach((e, i) => {
        const a = 38.85 + i * 0.7;
        const k = eo(sg(t, a, a + 0.65));
        let x = P ? W / 2 : 207 + i * 217.5;
        let y = P ? 220 + i * 180 : 224;
        x = mix(x, W / 2 + (x - W / 2) * 0.4, out);
        y = mix(y, (P ? 370 : 224) + (y - (P ? 370 : 224)) * 0.4, out);
        put(
          e,
          x,
          y + (1 - k) * 70,
          k * (1 - out),
          (P ? 0.86 : 1) * (1 - out * 0.5),
          'perspective(800px) rotateY(' + ((1 - k) * 55 + Math.sin(t * 1.4 + i) * 3) + 'deg) rotateX(' + (1 - k) * 20 + 'deg)',
          out * 5
        );
      });
    }

    /* ---------- timeline ---------- */
    const SCENES = [titles, drawGlobe, errors, carousel, brand, business, family, invest, oneRoute, youCan];
    function render(t: number) {
      backgrounds(t);
      skip.style.color = parseFloat(light.style.opacity || '0') > 0.5 ? '#1a1a22' : '#fff';
      SCENES.forEach((f) => f(t));
      bar.style.transform = 'scaleX(' + t / END + ')';
    }

    const KEYS = [3.9, 7.4, 9.6, 11.5, 14, 15.8, 18, 22.8, 28.4, 32.8, 37.5, 41.5, 46];
    let target = 0;
    let cur = 0;
    let rafId = 0;
    let disposed = false;

    function size() {
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      P = vw / vh < 0.95;
      W = P ? 400 : 848;
      H = P ? 720 : 406;
      S = Math.min(vw / W, vh / H);
      world.style.width = W + 'px';
      world.style.height = H + 'px';
      world.style.zoom = String(S);
      world.style.transform = 'translate(-50%,-50%)';
      root.style.height = (reduce ? KEYS.length * 45 : END * VH_PER_SEC) + 100 + 'vh';
      routeLayout();
      last = -1;
      read();
    }
    function read() {
      const r = root.getBoundingClientRect();
      const total = r.height - stage.clientHeight;
      const p = total > 0 ? cl(-r.top / total) : 0;
      target = reduce ? KEYS[Math.min(KEYS.length - 1, Math.floor(p * KEYS.length))] : p * END;
    }
    function frame() {
      if (disposed) return;
      cur += (target - cur) * (reduce ? 1 : 0.14);
      if (Math.abs(target - cur) < 0.004) cur = target;
      const r = root.getBoundingClientRect();
      if (cur !== last && r.bottom > 0 && r.top < window.innerHeight) {
        last = cur;
        render(cur);
      }
      rafId = window.requestAnimationFrame(frame);
    }
    function onSkip() {
      window.scrollTo({
        top: root.getBoundingClientRect().bottom + window.scrollY,
        behavior: reduce ? 'auto' : 'smooth',
      });
    }

    skip.addEventListener('click', onSkip);
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', size);
    size();
    cur = target;
    render(cur);
    frame();

    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!disposed) last = -1;
      });
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      skip.removeEventListener('click', onSkip);
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', size);
      dark.innerHTML = '';
      light.innerHTML = '';
      world.innerHTML = '';
    };
  }, []);

  return (
    <section ref={rootRef} className="nxv" id="nxv" aria-label="How NixaFin moves money across borders">
      <div className="sr">
        People and businesses now work across borders. But moving money across them is still complicated: different
        banks, different currencies, different payment rails. NixaFin brings them together. Cross-border services
        for businesses. P2P remittances for families. Cross-border investment. One route, from sender to receiver. So
        you can send, spend, anywhere. nixafin.com
      </div>
      <div ref={stageRef} className="stage">
        <div ref={darkRef} className="full dark" aria-hidden="true" />
        <div ref={lightRef} className="full light" aria-hidden="true" />
        <div ref={worldRef} className="world" aria-hidden="true" />
        <button ref={skipRef} className="skip" type="button">
          Skip ↓
        </button>
        <div ref={barRef} className="bar" />
      </div>
    </section>
  );
}
