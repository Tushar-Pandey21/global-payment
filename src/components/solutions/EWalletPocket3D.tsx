import { CSSProperties, useEffect, useRef, useState } from 'react';

interface WalletCard {
  name: string;
  amount: string;
  meta: string;
  gradient: string;
  z: string;
  up: string;
  delay: string;
}

const WALLET_CARDS: WalletCard[] = [
  {
    name: 'AED Gulf Wallet',
    amount: 'AED 9,400',
    meta: 'UAEFTS ready · Rate locked',
    gradient: 'linear-gradient(135deg, #d99320, #a96a08)',
    z: '8px',
    up: '-206px',
    delay: '0.45s',
  },
  {
    name: 'GBP Collections Wallet',
    amount: '£6,120.00',
    meta: 'Faster Payments · Active',
    gradient: 'linear-gradient(135deg, #8b5cf6, #5b2fc4)',
    z: '12px',
    up: '-154px',
    delay: '0.55s',
  },
  {
    name: 'EUR Trade Wallet',
    amount: '€12,840.00',
    meta: 'Funded via SEPA Instant',
    gradient: 'linear-gradient(135deg, #0f9fab, #086872)',
    z: '16px',
    up: '-102px',
    delay: '0.65s',
  },
  {
    name: 'USD Operating Wallet',
    amount: '$48,250.00',
    meta: 'Funded via ACH & SWIFT · Active',
    gradient: 'linear-gradient(135deg, #6259ff, #3b32c9)',
    z: '20px',
    up: '-50px',
    delay: '0.75s',
  },
];

export function EWalletPocket3D() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState<boolean>(true);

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
    if (calm) {
      setOpen(true);
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', fit);
      };
    }

    // Smooth continuous open / close loop while visible in viewport
    let visible = true;
    let phaseTimer: number | undefined;
    let currentOpen = false;
    setOpen(false);

    const scheduleNext = (delayMs: number, nextState: boolean) => {
      if (phaseTimer) window.clearTimeout(phaseTimer);
      phaseTimer = window.setTimeout(() => {
        if (!visible) return;
        currentOpen = nextState;
        setOpen(nextState);
        scheduleNext(nextState ? 4200 : 2100, !nextState);
      }, delayMs);
    };

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) {
            scheduleNext(currentOpen ? 3600 : 450, !currentOpen);
          } else if (phaseTimer) {
            window.clearTimeout(phaseTimer);
          }
        },
        { threshold: 0.25 }
      );
      io.observe(root);
    } else {
      scheduleNext(450, true);
    }

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const ry = -9 + ((e.clientX - r.left) / r.width - 0.5) * 16;
      const rx = 7 - ((e.clientY - r.top) / r.height - 0.5) * 8;
      rig.style.setProperty('--ry', `${ry}deg`);
      rig.style.setProperty('--rx', `${rx}deg`);
    };
    const onLeave = () => {
      rig.style.removeProperty('--rx');
      rig.style.removeProperty('--ry');
    };

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);

    return () => {
      if (phaseTimer) window.clearTimeout(phaseTimer);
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
      className={`nxw${open ? ' open' : ''}`}
      role="img"
      aria-label="3D NixaFin multi-currency stitched leather E-Wallet automatically opening and closing to display AED, GBP, EUR, and USD balances"
    >
      <div ref={stageRef} className="nxw-stage" aria-hidden="true">
        <div className="nxw-floor" />
        <div ref={rigRef} className="nxw-rig">
          <div className="nxw-back nxw-leather nxw-stitch" />

          {WALLET_CARDS.map((card) => (
            <div
              key={card.name}
              className="nxw-card"
              style={
                {
                  '--c': card.gradient,
                  '--z': card.z,
                  '--up': card.up,
                  '--delay': card.delay,
                } as CSSProperties
              }
            >
              <span className="nxw-line">
                <span className="nxw-name">{card.name}</span>
                <span className="nxw-amt">{card.amount}</span>
              </span>
              <span className="nxw-meta">{card.meta}</span>
            </div>
          ))}

          <div className="nxw-pocket">
            <div className="nxw-leather nxw-stitch" />
            <p className="nxw-logo">
              NixaFin<small>E-WALLET</small>
            </p>
          </div>

          <div className="nxw-flap">
            <div className="nxw-face nxw-leather nxw-stitch">
              <span className="nxw-snap" />
            </div>
            <div className="nxw-face nxw-inner nxw-leather nxw-stitch" />
          </div>
        </div>
      </div>
    </div>
  );
}
