import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Check, Copy } from 'lucide-react';

interface TabPayload {
  id: string;
  num: string;
  label: string;
  headline: string;
  method: string;
  endpoint: string;
  requestCode: string;
  responseCode: string;
  status: string;
}

const SHOWCASE_TABS: TabPayload[] = [
  {
    id: 'batch',
    num: '01',
    label: 'Bulk & API Payouts',
    headline: 'Hundreds of payouts, one API call',
    method: 'POST',
    endpoint: '/v1/payouts/batch (API access on request)',
    status: 'API access on request',
    requestCode: `// API access on request — contact sales@nixafin.ai
curl --request POST \\
  --url https://api.nixafin.com/v1/payouts/batch \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --header 'Content-Type: application/json' \\
  --data '{
    "corridor": "IN_AE",
    "source_currency": "INR",
    "quote_id": "qt_98a42f",
    "payouts": [
      { "recipient": "Al Noor Trading", "rail": "BANK_TRANSFER", "amount_aed": 439800.00 }
    ]
  }'`,
    responseCode: `{
  "batch_id": "2026-11-14",
  "status": "quoted_and_queued",
  "corridor": "INR -> AED",
  "quoted_rate": 0.04398,
  "fee_inr": 2000.00,
  "rail": "BANK_TRANSFER",
  "settlement": "T+0* on cleared funds",
  "compliance": ["FORM_A2", "SANCTIONS_CLEAR"]
}`,
  },
  {
    id: 'quotes',
    num: '02',
    label: 'All-in Quotes',
    headline: 'Review fee, rate, and landing amount upfront',
    method: 'POST',
    endpoint: '/v1/quotes/lock (API access on request)',
    status: 'API access on request',
    requestCode: `// API access on request — contact sales@nixafin.ai
curl --request POST \\
  --url https://api.nixafin.com/v1/quotes/lock \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --header 'Content-Type: application/json' \\
  --data '{
    "from": "INR",
    "to": "AED",
    "amount": 10000000,
    "purpose_code": "S0802"
  }'`,
    responseCode: `{
  "quote_id": "qt_in_ae_4821",
  "send_amount": "INR 1,00,00,000.00",
  "transfer_fee": "Quoted upfront",
  "quoted_rate": 0.04398,
  "recipient_receives": "AED 4,39,800.00",
  "note": "Illustrative quote example only"
}`,
  },
  {
    id: 'tracker',
    num: '03',
    label: 'Live Tracker #4821',
    headline: 'Know where your money is at every step',
    method: 'GET',
    endpoint: '/v1/transfers/4821 (API access on request)',
    status: 'API access on request',
    requestCode: `curl --request GET \\
  --url https://api.nixafin.com/v1/transfers/4821 \\
  --header 'Authorization: Bearer $NIXAFIN_KEY'`,
    responseCode: `{
  "transfer": "#4821",
  "corridor": "India -> UAE",
  "state": "recipient_credited",
  "timeline": [
    { "step": "Quote locked", "detail": "1 INR = 0.04398 AED" },
    { "step": "Funds received", "detail": "INR 1,00,000" },
    { "step": "Converted", "detail": "AED 4,332.42" },
    { "step": "Paid by bank transfer", "detail": "Recipient credited" }
  ]
}`,
  },
  {
    id: 'efira',
    num: '04',
    label: 'e-FIRA & Webhooks',
    headline: 'e-FIRA, e-VRC & invoice matching support',
    method: 'EVENT',
    endpoint: 'webhook: collection.settled',
    status: 'Verified',
    requestCode: `// Signed webhook delivered to your treasury endpoint
X-NixaFin-Event: collection.settled
X-NixaFin-Signature: t=1764501200,v1=8c4f...a91e`,
    responseCode: `{
  "event": "collection.settled",
  "invoice_id": "INV-1042",
  "sender": "Globex Inc (USD)",
  "gross_received": "$12,500.00",
  "inr_credited": "INR 10,48,250.00",
  "efira_certificate": "https://docs.nixafin.com/efira/1042.pdf",
  "partner_bank": "Aster Bank · GIFT City IFSC"
}`,
  },
];

export function CodeShowcaseSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [copied, setCopied] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center 52%'],
  });

  // Fin.com signature rotated dual cards straightening on scroll
  const leftRotate = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [-10, 0]);
  const leftY = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const rightY = useTransform(scrollYProgress, [0, 1], [20, 0]);

  const active = SHOWCASE_TABS[activeIdx];

  const handleSelect = (nextIdx: number) => {
    setDir(nextIdx >= activeIdx ? 1 : -1);
    setActiveIdx(nextIdx);
  };

  const copySnippet = () => {
    navigator.clipboard?.writeText(active.requestCode).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section
      id="showcase"
      className="relative overflow-hidden border-t border-line bg-lavender py-14 text-ink sm:py-20"
    >
      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col gap-12 px-4 sm:px-6 lg:px-10">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-[clamp(32px,4.2vw,54px)] leading-[1.03] font-semibold tracking-[-0.04em] text-ink">
            {active.headline}
          </h2>
          <p className="mt-3 text-[16px] text-muted-ink">
            Quote it, lock the rate, send via local rails or REST API, and track settlement in real
            time.
          </p>
        </div>

        {/* Dual Code Cards */}
        <div ref={stageRef} className="relative w-full">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: dir * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -dir * 36 }}
              transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] }}
              className="grid grid-cols-1 gap-5 lg:grid-cols-2"
            >
              {/* Left Card: Request / Trigger */}
              <motion.div
                style={{ rotate: leftRotate, y: leftY }}
                className="rounded-[24px] border border-field bg-white p-6 shadow-[0_24px_60px_-34px_rgba(21,20,43,0.16)]"
              >
                <div className="relative z-10 mb-4 flex items-center justify-between border-b border-line pb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-indigo-tint px-2 py-0.5 font-mono text-[11px] font-bold text-indigo-dark">
                      {active.method}
                    </span>
                    <span className="font-mono text-[12px] font-medium text-ink-soft">
                      {active.endpoint}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={copySnippet}
                    className="inline-flex items-center gap-1 rounded-lg border border-field bg-lavender/60 px-2.5 py-1 text-[11.5px] font-medium text-ink-soft transition-colors hover:border-indigo/40 hover:text-indigo-dark"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3 text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="relative z-10 overflow-x-auto whitespace-pre-wrap break-words [overflow-wrap:anywhere] font-mono text-[12px] leading-[1.7] text-ink-soft sm:text-[12.5px]">
                  <code>{active.requestCode}</code>
                </pre>
              </motion.div>

              {/* Right Card: Response / Live Trace */}
              <motion.div
                style={{ rotate: rightRotate, y: rightY }}
                className="rounded-[24px] border border-field bg-white p-6 shadow-[0_24px_60px_-34px_rgba(21,20,43,0.16)] lg:mt-8"
              >
                <div className="relative z-10 mb-4 flex items-center justify-between border-b border-line pb-3">
                  <span className="font-mono text-[12px] font-medium text-muted-ink">
                    Response payload
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    {active.status}
                  </span>
                </div>
                <pre className="relative z-10 overflow-x-auto whitespace-pre-wrap break-words [overflow-wrap:anywhere] font-mono text-[12px] leading-[1.7] text-ink sm:text-[12.5px]">
                  <code>{active.responseCode}</code>
                </pre>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Fin.com 4-Tab Bar with Top Active Hairline Indicator */}
        <div className="grid w-full grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
          {SHOWCASE_TABS.map((tab, i) => {
            const isActive = i === activeIdx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelect(i)}
                className={`relative flex items-center gap-2.5 border-t-2 pt-4 text-left transition-all ${
                  isActive
                    ? 'border-indigo text-ink'
                    : 'border-field/80 text-muted-ink hover:border-indigo/40 hover:text-ink'
                }`}
              >
                <small
                  className={`font-mono text-[11px] font-bold ${
                    isActive ? 'text-indigo' : 'text-indigo/55'
                  }`}
                >
                  {tab.num}
                </small>
                <span className="font-heading text-[16px] font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
