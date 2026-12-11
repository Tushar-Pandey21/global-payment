import { EWalletPocket3D } from './EWalletPocket3D';
import { PayinMachine3D } from './PayinMachine3D';
import { PayoutEnvelope3D } from './PayoutEnvelope3D';
import { VirtualAccount3D } from './VirtualAccount3D';
import { NamedSwiftCard3D } from './NamedSwiftCard3D';

/**
 * Renders the exact interactive 3D hero visual for each solution inside a compact
 * non-interactive preview box for "Works with" cards.
 */
export function SolutionHeroThumb({
  slug,
  surface = 'lavender',
}: {
  slug: string;
  surface?: 'lavender' | 'white';
}) {
  const bgClass =
    surface === 'white'
      ? 'bg-white/90 group-hover:bg-lavender/55'
      : 'bg-lavender/55 group-hover:bg-lavender/75';

  const maxWClass =
    slug === 'payin' || slug === 'virtual-account' ? 'max-w-[192px]' : 'max-w-[214px]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex h-[196px] w-full items-center justify-center overflow-hidden rounded-[18px] px-2 pt-2 transition-colors ${bgClass}`}
    >
      <div className={`w-full ${maxWClass}`}>
        {slug === 'e-wallets' ? (
          <EWalletPocket3D />
        ) : slug === 'payin' ? (
          <PayinMachine3D />
        ) : slug === 'payout' ? (
          <PayoutEnvelope3D />
        ) : slug === 'virtual-account' ? (
          <VirtualAccount3D />
        ) : (
          <NamedSwiftCard3D />
        )}
      </div>
    </div>
  );
}
