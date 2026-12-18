import { useEffect, useRef } from 'react';

interface PayrollTeamRow {
  code: string;
  team: string;
  sub: string;
  amount: string;
  toastSub: string;
}

const PAYROLL_TEAMS: PayrollTeamRow[] = [
  {
    code: 'PHP',
    team: 'Manila Support Hub (26)',
    sub: 'InstaPay · under 1 hour',
    amount: 'PHP 1,840,000',
    toastSub: 'PHP 1,840,000 · InstaPay · full net landed',
  },
  {
    code: 'KES',
    team: 'Nairobi Eng Team (14)',
    sub: 'Bank transfer · AED',
    amount: 'KES 4,250,000',
    toastSub: 'AED 1,25,000 · Bank transfer · T+0* cleared',
  },
  {
    code: 'GBP',
    team: 'London Product Desk',
    sub: 'Faster Payments',
    amount: '£8,400.00',
    toastSub: '£8,400.00 · Faster Payments · settled',
  },
  {
    code: 'AED',
    team: 'Dubai Commercial Team (8)',
    sub: 'UAEFTS · same-day',
    amount: 'AED 1,68,000',
    toastSub: 'AED 1,68,000 · UAEFTS · same-day credit',
  },
];

const STATUS_STEPS = [
  { label: 'Batch funded', time: '09:02', doneAt: 0.2 },
  { label: 'Rate locked', time: '09:03', doneAt: 0.9 },
  { label: 'Delivered', time: '09:41', doneAt: 1.6 },
];

const LOOP_SEC = 9.6;

function setText(el: Element | null, value: string) {
  if (el && el.textContent !== value) {
    el.textContent = value;
  }
}

export function PayrollRun3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const toastTitleRef = useRef<HTMLSpanElement | null>(null);
  const toastSubRef = useRef<HTMLSpanElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    let time = 0;
    let lastNow: number | null = null;
    let rafId = 0;

    const render = (t: number) => {
      const delivered = calm || t >= 1.6;
      const activeTeam = delivered ? Math.floor((t - 1.6) / 2.0) % PAYROLL_TEAMS.length : 0;
      rowRefs.current.forEach((el, i) => {
        el?.classList.toggle('is-active', !calm && delivered && i === activeTeam);
      });
      setText(toastTitleRef.current, delivered ? 'Salary received' : 'Disbursing batch…');
      setText(
        toastSubRef.current,
        delivered
          ? PAYROLL_TEAMS[calm ? 1 : activeTeam].toastSub
          : '4 countries · rate locked at 09:03'
      );

      STATUS_STEPS.forEach((st, i) => {
        const el = stepRefs.current[i];
        if (!el) return;
        const done = calm || t >= st.doneAt;
        el.classList.toggle('is-done', done);
      });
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

      const targetY = BASE_Y + (hov ? tx * 10 : Math.sin(now / 3200) * 2.5);
      const targetX = BASE_X + (hov ? -ty * 6 : Math.cos(now / 3800) * 1.4);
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
      className="nxy"
      role="img"
      aria-label="3D monthly global payroll engine showing 84 team members paid across Philippines, Kenya, UK, and UAE in one funded batch"
    >
      <div ref={stageRef} className="nxy-stage" aria-hidden="true">
        <div className="nxy-floor" />
        <div ref={rigRef} className="nxy-rig">
          {/* Centerpiece Payroll Engine Card */}
          <div className="nxy-pc nxy-main">
            <div className="nxy-hd">
              <div className="nxy-hd-top">
                <div className="nxy-lab">GLOBAL PAYROLL ENGINE</div>
                <span className="nxy-bd">
                  <i className="nxy-bd-dot" />
                  84 paid
                </span>
              </div>
              <div className="nxy-h">Monthly Payroll Run</div>
            </div>

            {PAYROLL_TEAMS.map((row, i) => (
              <div
                key={row.code}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className="nxy-row"
              >
                <span className="nxy-code">{row.code}</span>
                <div className="nxy-row-info">
                  <b>{row.team}</b>
                  <small>{row.sub}</small>
                </div>
                <span className="nxy-amt">{row.amount}</span>
              </div>
            ))}

            <div className="nxy-ft">
              <span className="nxy-dot" />
              Funded in one batch · all four countries landed
            </div>
          </div>

          {/* Top-right Floating Status Timeline Card (never covers 84 paid badge) */}
          <div className="nxy-pc nxy-tl">
            <div className="nxy-lab">PAYMENT STATUS</div>
            {STATUS_STEPS.map((st, i) => (
              <div
                key={st.label}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className={`nxy-it${i === 2 ? ' g' : ''}`}
              >
                {st.label}
                <small>{st.time}</small>
              </div>
            ))}
          </div>

          {/* Bottom-left Obsidian Salary Alert Toast (never covers AED row or footer) */}
          <div className="nxy-ts">
            <i>N</i>
            <div className="nxy-ts-copy">
              <span className="nxy-t1">
                <span ref={toastTitleRef}>Salary received</span>
                <span className="nxy-ts-live" />
              </span>
              <span ref={toastSubRef} className="nxy-t2">
                AED 1,25,000 · Bank transfer · T+0* cleared
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
