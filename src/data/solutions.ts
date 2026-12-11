export interface SolutionPreviewRow {
  tag: string;
  label: string;
  sub: string;
  value: string;
}

export interface Solution {
  slug: string;
  name: string;
  tone: {
    tile: string;
    icon: string;
  };
  summary: string;
  headline: string;
  intro: string;
  proofLine: string;
  preview: {
    title: string;
    badge: string;
    total: string;
    rows: SolutionPreviewRow[];
  };
  story: {
    title: string;
    lead: string;
    pillars?: { num: string; title: string; text: string }[];
  };
  capabilities: { num: string; title: string; text: string }[];
  useCases: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  apiSnippet: {
    method: string;
    endpoint: string;
    code: string;
  };
  compliancePoints: string[];
  quote: {
    text: string;
    name: string;
    role: string;
  };
  price: string;
  priceNote: string;
}

export const SOLUTIONS: Solution[] = [
  {
    slug: 'e-wallets',
    name: 'E-Wallets',
    tone: { tile: 'bg-sky-50', icon: 'text-sky-700' },
    summary:
      'Hold, manage, and transfer multi-currency funds inside programmable business e-wallets with real-time ledger controls.',
    headline: 'Programmable business E-Wallets for global trade',
    intro:
      'Issue multi-currency e-wallets to hold, convert, and send funds across 30+ countries with built-in controls.',
    proofLine: 'Instant wallet transfers · Zero monthly fee · API & Treasury UI',
    preview: {
      title: 'E-Wallet ledger',
      badge: '4 active currencies',
      total: '$ 74,315.20',
      rows: [
        { tag: 'USD', label: 'USD Operating Wallet', sub: 'Funded via ACH & SWIFT · Active', value: '$48,250.00' },
        { tag: 'EUR', label: 'EUR Trade Wallet', sub: 'Funded via SEPA Instant', value: '€12,840.00' },
        { tag: 'GBP', label: 'GBP Collections Wallet', sub: 'Faster Payments · Active', value: '£6,120.00' },
        { tag: 'AED', label: 'AED Gulf Wallet', sub: 'UAEFTS ready · Rate locked', value: 'AED 9,400' },
      ],
    },
    story: {
      title: 'The programmable account layer between Payin and Payout rails',
      lead: 'NixaFin E-Wallets sit cleanly between incoming buyer collections and global disbursements. Hold funds in multiple currencies without forced conversion, track every balance event via real-time ledger APIs, and enforce custom approval controls across entities.',
      pillars: [
        {
          num: '01',
          title: 'Zero double conversion',
          text: 'Collect in USD or EUR into your wallet and settle foreign bills in the same currency without touching INR.',
        },
        {
          num: '02',
          title: 'Instant internal transfers',
          text: 'Move balances instantaneously across internal business units, treasury pools, or sub-wallets at zero cost.',
        },
        {
          num: '03',
          title: 'Transaction & spend controls',
          text: 'Configure transfer limits, maker-checker approvals, and automated conversion triggers per e-wallet.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Multi-currency wallet balances',
        text: 'Hold USD, EUR, GBP, AED, SGD, and INR cleanly inside isolated business or end-user e-wallets.',
      },
      {
        num: '02',
        title: 'Instant wallet-to-wallet settlement',
        text: 'Transfer funds instantaneously between treasury sub-wallets with zero fee and real-time ledger updates.',
      },
      {
        num: '03',
        title: 'Fund straight from Payin & Virtual Accounts',
        text: 'Every local bank transfer, UPI, SEPA, ACH, or SWIFT collection settles directly into your designated e-wallet.',
      },
      {
        num: '04',
        title: 'Disburse over 30+ Payout rails',
        text: 'Push funds from any e-wallet directly to supplier bank accounts and mobile wallets worldwide.',
      },
      {
        num: '05',
        title: 'Programmable limits & approvals',
        text: 'Set velocity caps, team permissions, and multi-signatory rules via REST API or dashboard.',
      },
      {
        num: '06',
        title: 'Audit-ready real-time ledger',
        text: 'Query full double-entry wallet history, locked FX conversions, and CA-ready monthly PDFs anytime.',
      },
    ],
    useCases: [
      {
        title: 'Marketplaces & buyer/seller escrow flows',
        text: 'Hold buyer funds cleanly inside segregated seller e-wallets and trigger payouts upon shipment delivery.',
      },
      {
        title: 'SaaS & global IT agencies',
        text: 'Collect US and EU client retainers in USD/EUR e-wallets and pay cloud or vendor bills directly.',
      },
      {
        title: 'Payroll & contractor staging',
        text: 'Stage employer multi-currency prefunding before dispatching monthly salaries across 30+ countries.',
      },
      {
        title: 'Neobanks & fintech platforms',
        text: 'Embed regulated multi-currency wallet infrastructure into your own app through clean APIs.',
      },
    ],
    steps: [
      {
        title: 'Provision your E-Wallet',
        text: 'Complete KYB once and spin up single or multi-currency e-wallets via UI or API.',
      },
      {
        title: 'Fund via local Payin rails',
        text: 'Receive incoming buyer receipts or virtual account sweeps directly into wallet balances.',
      },
      {
        title: 'Apply controls & lock FX',
        text: 'Transfer internally at zero cost or lock wholesale rates for cross-currency conversions.',
      },
      {
        title: 'Pay out or sweep to INR',
        text: 'Disburse over local payout rails in 30+ countries or sweep INR with automated e-FIRA.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/ewallets',
      code: `curl --request POST \\
  --url https://api.nixafin.com/v1/ewallets \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "entity": "Nixasoft Tech Pvt Ltd",
    "currencies": ["USD", "EUR", "AED"],
    "approval_policy": "dual_signoff"
  }'

// Response: 201 Created -> wal_94a10f (ACTIVE)`,
    },
    compliancePoints: [
      'Segregated client ledgering',
      'Sanctions & KYB screening built in',
      'Automated e-FIRA & Form A2 packs',
    ],
    quote: {
      text: 'Keeping USD and EUR inside NixaFin E-Wallets saved us thousands in pointless double conversions while giving finance live control.',
      name: 'Sameer Mehta',
      role: 'CFO, SaaS company, Bengaluru',
    },
    price: 'No monthly fee',
    priceNote: 'Open and hold e-wallet balances free; pay only on FX conversion or external payout.',
  },
  {
    slug: 'payin',
    name: 'Payin',
    tone: { tile: 'bg-indigo-tint', icon: 'text-indigo-dark' },
    summary:
      'Accept domestic and cross-border pay-ins via UPI, bank transfer, local rails, and wires with instant matching.',
    headline: 'Collect globally. One API. Minutes, not days.',
    intro:
      'Collect via UPI, ACH, SEPA Instant, Faster Payments & SWIFT — auto-matched and settled without mystery holds.',
    proofLine: '30+ countries · Auto-matched invoices · Automated e-FIRA',
    preview: {
      title: 'Payin ledger',
      badge: 'Live stream',
      total: '₹ 46,18,900',
      rows: [
        { tag: 'UPI', label: 'Kite Commerce Pvt Ltd', sub: 'Settled · UTR matched', value: '+₹ 4,80,000' },
        { tag: 'ACH', label: 'Apex Cloud Inc', sub: 'USD local pull · Cleared', value: '+$18,400' },
        { tag: 'SEPA', label: 'Nordic Trade GmbH', sub: 'SEPA Instant · e-FIRA', value: '+€11,250' },
        { tag: 'FPS', label: 'Thames Retail Ltd', sub: 'Faster Payments · Matched', value: '+£6,900' },
      ],
    },
    story: {
      title: 'Payin: collect through local rails, not slow SWIFT chains',
      lead: 'When overseas customers have to send an international wire, invoices get short-paid by intermediary banks and stuck in reconciliation queues. NixaFin lets buyers pay locally in their own currency while your finance team sees live webhook status and automatic invoice matching.',
      pillars: [
        {
          num: '01',
          title: 'Zero buyer wire friction',
          text: 'Offer familiar ACH, SEPA, FPS, UAEFTS, or UPI instructions instead of costly international wires.',
        },
        {
          num: '02',
          title: 'Automatic matching',
          text: 'Every inbound payment maps deterministically to the right customer, invoice, or virtual reference.',
        },
        {
          num: '03',
          title: 'Instant webhook alerts',
          text: 'Receive signed webhooks and WhatsApp alerts the second funds clear into your collection ledger.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Multi-currency pay-in acceptance',
        text: 'Collect from overseas buyers across USD, EUR, GBP, AED, SGD, and domestic INR seamlessly.',
      },
      {
        num: '02',
        title: 'Local clearing methods built in',
        text: 'Supports UPI, NEFT/RTGS, ACH, Fedwire, SEPA Instant, Faster Payments, FAST, and UAEFTS.',
      },
      {
        num: '03',
        title: 'Real-time payment webhooks',
        text: 'Signed event notifications trigger invoice closure and shipment release automatically.',
      },
      {
        num: '04',
        title: 'Invoice & UTR auto-matching',
        text: 'Eliminate manual bank-statement hunting even on multi-invoice batch settlements.',
      },
      {
        num: '05',
        title: 'Automated e-FIRA per receipt',
        text: 'Compliant digital export certificates issued automatically for AD bank & CA records.',
      },
      {
        num: '06',
        title: 'Transparent published pricing',
        text: 'Guaranteed rate and fee visibility with zero silent deductions from landing amounts.',
      },
    ],
    useCases: [
      {
        title: 'Exporters & manufacturers',
        text: 'Stop losing $30–$45 per overseas invoice to intermediary bank wire cuts.',
      },
      {
        title: 'SaaS & IT exporters',
        text: 'Collect monthly US, UK, and EU client retainers cleanly with instant e-FIRA.',
      },
      {
        title: 'B2B platforms & marketplaces',
        text: 'Collect buyer deposits into escrow-like virtual ledgers before triggering supplier disbursements.',
      },
      {
        title: 'D2C & education merchants',
        text: 'Accept domestic UPI and international bank pay-ins on one unified treasury workflow.',
      },
    ],
    steps: [
      {
        title: 'Issue collection intent or link',
        text: 'Generate local payment instructions, virtual IBAN details, or API pay-in intents.',
      },
      {
        title: 'Buyer pays locally',
        text: 'Your customer transfers via local clearing rail with zero international wire friction.',
      },
      {
        title: 'Matched & verified instantly',
        text: 'Sanctions screening runs automatically and signed webhooks confirm credit.',
      },
      {
        title: 'Hold FX or settle INR',
        text: 'Keep balances in foreign currency or sweep to INR at a locked rate with e-FIRA.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/payins/intents',
      code: `curl --request POST \\
  --url https://api.nixafin.com/v1/payins/intents \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "invoice_id": "INV-1042",
    "currency": "EUR",
    "amount": 11250.00,
    "rail": "SEPA_INSTANT"
  }'`,
    },
    compliancePoints: [
      'RBI & GIFT City IFSC aligned',
      'Instant automated e-FIRA PDF',
      'Sanctions & sender KYB verified',
    ],
    quote: {
      text: 'Switching our overseas invoice links to NixaFin Payin cut settlement reconciliation time from three days to under ten minutes.',
      name: 'Siddharth Rao',
      role: 'VP Finance, cloud software, Bengaluru',
    },
    price: 'From 0.25%',
    priceNote: 'Per settled collection plus published FX margin. Zero setup or monthly minimum.',
  },
  {
    slug: 'payout',
    name: 'Payout',
    tone: { tile: 'bg-purple-tint', icon: 'text-purple-deep' },
    summary:
      'Send single or automated payouts to bank accounts and mobile wallets across 30+ countries at locked FX rates.',
    headline: 'Global payouts on local rails in under 2 hours',
    intro:
      'Send vendor, salary, and marketplace payouts to bank accounts across 30+ countries with locked FX upfront.',
    proofLine: '30+ countries · Guaranteed net landing · Form A2 handled',
    preview: {
      title: 'Payout queue',
      badge: '98.9% local rail',
      total: 'AED 84,250.00',
      rows: [
        { tag: 'AED', label: 'Al Noor Logistics LLC', sub: 'UAEFTS · Paid in 42 min', value: 'AED 21,666.66' },
        { tag: 'SGD', label: 'Harbor Systems Pte', sub: 'FAST · Settled', value: 'SGD 14,500' },
        { tag: 'KES', label: 'Savanna Freight Ltd', sub: 'M-Pesa · Instant', value: 'KES 410,000' },
        { tag: 'EUR', label: 'Rhein Precision KG', sub: 'SEPA Instant · Locked', value: '€9,340.00' },
      ],
    },
    story: {
      title: 'Payout: smart local routing instead of correspondent hops',
      lead: 'Traditional cross-border payouts bounce through three or four intermediary banks, taking days and arriving short. NixaFin routes disbursements straight through local clearing rails in the destination country — optimizing for settlement speed, full delivery, and compliance clarity.',
      pillars: [
        {
          num: '01',
          title: 'Direct local clearing',
          text: 'Deliver into recipient bank accounts or M-Pesa/mobile wallets over UAEFTS, FAST, SEPA, FPS, and PIX.',
        },
        {
          num: '02',
          title: 'Pre-payout validation',
          text: 'Account formats, IBANs, and beneficiary names are validated before money moves.',
        },
        {
          num: '03',
          title: 'Automated Form A2',
          text: 'RBI purpose codes and remittance declarations are prepared from the supporting invoice.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Direct-to-bank payouts in 30+ markets',
        text: 'Reach suppliers, freelancers, and offices across Asia, Middle East, Africa, Europe, and the Americas.',
      },
      {
        num: '02',
        title: 'Wallet & mobile money support',
        text: 'Instant disbursements to M-Pesa, PesaLink, GCash, and mobile wallets where local commerce runs.',
      },
      {
        num: '03',
        title: 'Single UI or 1,000-line batch API',
        text: 'Pay one invoice via dashboard/WhatsApp desk or settle thousands via CSV / REST batch calls.',
      },
      {
        num: '04',
        title: '30-minute guaranteed FX locks',
        text: 'Your quoted rate holds steady while your transfer settles so supplier totals never slip.',
      },
      {
        num: '05',
        title: 'Live recipient tracking links',
        text: 'Share step-by-step confirmation links so vendors see when funds clear.',
      },
      {
        num: '06',
        title: 'Scheduled & approval controls',
        text: 'Configure maker-checker treasury reviews and recurring pay cycles cleanly.',
      },
    ],
    useCases: [
      {
        title: 'Importers paying Gulf & Asian suppliers',
        text: 'Clear AED, SGD, and EUR factory invoices the same day without correspondent deductions.',
      },
      {
        title: 'Global contractor & payroll teams',
        text: 'Run Friday or monthly contractor batches across Africa, Southeast Asia, and Europe in one click.',
      },
      {
        title: 'Marketplaces & creator platforms',
        text: 'Automate high-volume seller payouts programmatically via batch API and webhooks.',
      },
      {
        title: 'Travel, education & media buyers',
        text: 'Pay international universities, hotels, and ad partners with verified Form A2 compliance.',
      },
    ],
    steps: [
      {
        title: 'Select corridor & lock quote',
        text: 'Pick destination currency and amount — fee and 30-min FX rate display upfront.',
      },
      {
        title: 'Validate beneficiary & invoice',
        text: 'We verify IBAN/routing details and generate purpose-code compliance automatically.',
      },
      {
        title: 'Fund once in INR or balance',
        text: 'Pay a single domestic transfer or debit your multi-currency balance.',
      },
      {
        title: 'Track local delivery',
        text: 'Funds land via local clearing rail with instant receipt and tracking advice.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/payouts/batch',
      code: `curl --request POST \\
  --url https://api.nixafin.com/v1/payouts/batch \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "corridor": "IN_AE",
    "rate_lock_id": "rl_98a42f",
    "payouts": [
      { "recipient": "Al Noor Logistics", "rail": "UAEFTS", "amount_aed": 21666.66 }
    ]
  }'`,
    },
    compliancePoints: [
      'Automated RBI Form A2 generation',
      'Pre-payout IBAN & name check',
      'Full UTR & remittance advice PDF',
    ],
    quote: {
      text: 'Our Dubai and Singapore vendors receive exact invoice totals within two hours—zero follow-ups asking where the missing $35 went.',
      name: 'Manish Agarwal',
      role: 'Procurement Director, electronics trade, Mumbai',
    },
    price: 'From 0.40%',
    priceNote: 'Transparent corridor fee plus published FX spread. Volume pricing available.',
  },
  {
    slug: 'virtual-account',
    name: 'Virtual Account',
    tone: { tile: 'bg-sky-50', icon: 'text-sky-700' },
    summary:
      'Issue dedicated virtual bank accounts in USD, EUR, GBP, AED, and SGD with local clearing numbers for effortless reconciliation.',
    headline: 'Dedicated local accounts for every global buyer.',
    intro:
      'Issue unique IBANs and local accounts in USD, EUR, GBP, AED & SGD with instant buyer invoice reconciliation.',
    proofLine: '5+ major currencies · 100% auto-reconciled · API provisioned',
    preview: {
      title: 'Virtual IBANs & local accounts',
      badge: '5 active regions',
      total: '$ 1,92,400.00',
      rows: [
        { tag: 'USD', label: 'VA-US-019 · North America', sub: 'ACH & Fedwire · Auto-matched', value: '$94,200.00' },
        { tag: 'EUR', label: 'VA-DE-882 · DACH Buyers', sub: 'DE89 IBAN · SEPA Instant', value: '€48,600.00' },
        { tag: 'GBP', label: 'VA-UK-410 · UK Retail', sub: 'Sort 04-00-75 · FPS active', value: '£22,150.00' },
        { tag: 'AED', label: 'VA-AE-305 · GCC Trade', sub: 'AE07 IBAN · UAEFTS local', value: 'AED 64,000' },
      ],
    },
    story: {
      title: 'Flexible virtual account structures without banking licences',
      lead: 'Virtual accounts are unique local bank identifiers that route straight into segregated settlement accounts. Even if a buyer omits an invoice number from the wire memo, the dedicated IBAN or routing number tells NixaFin — and your ERP — exactly who paid and why.',
      pillars: [
        {
          num: '01',
          title: 'Zero unallocated deposits',
          text: 'Map a unique IBAN or routing number per buyer, store, or region for deterministic AR closure.',
        },
        {
          num: '02',
          title: 'Segregated client structure',
          text: 'End-user and entity inflows remain cleanly separated and auditable for compliance.',
        },
        {
          num: '03',
          title: 'Direct rail connectivity',
          text: 'Balances credited into virtual accounts can be converted or routed globally through NixaFin Payouts.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Multi-currency local identifiers',
        text: 'Issue USD routing numbers, EUR DE IBANs, UK sort codes, AED IBANs, and SGD FAST accounts.',
      },
      {
        num: '02',
        title: 'Flexible sub-account hierarchy',
        text: 'Create virtual accounts per customer, per marketplace seller, per subsidiary, or per contract.',
      },
      {
        num: '03',
        title: 'Instant inbound ledger matching',
        text: 'Payments auto-reconcile in real time and emit structured webhook payloads to your backend.',
      },
      {
        num: '04',
        title: 'Real-time balance visibility',
        text: 'Query per-virtual-account balances, pending credits, and statements via REST API at any time.',
      },
      {
        num: '05',
        title: 'Connected straight to FX & Payouts',
        text: 'Sweep funds directly into INR at locked rates or pay global suppliers without leaving the ledger.',
      },
      {
        num: '06',
        title: 'Provisioned in seconds',
        text: 'Request virtual accounts programmatically with instant activation after entity KYB approval.',
      },
    ],
    useCases: [
      {
        title: 'B2B marketplaces',
        text: 'Hold buyer receivables per store or vendor cleanly before releasing scheduled seller payouts.',
      },
      {
        title: 'Export houses with repeat distributors',
        text: 'Give every European or US distributor their own local IBAN/ACH number for frictionless payments.',
      },
      {
        title: 'Payroll & SaaS billing platforms',
        text: 'Collect employer deposits and annual enterprise contracts into dedicated virtual accounts.',
      },
      {
        title: 'Treasury & multi-entity finance',
        text: 'Isolate collections across regional business units with unified audit-ready sub-ledgers.',
      },
    ],
    steps: [
      {
        title: 'Request virtual account',
        text: 'Specify currency (USD, EUR, GBP, AED, SGD) and counterparty structure via UI or API.',
      },
      {
        title: 'Unique IDs generated in seconds',
        text: 'Receive ready-to-share local IBAN, sort code, or ACH/Fedwire routing details.',
      },
      {
        title: 'Buyer pays via local rails',
        text: 'Funds enter cleanly via domestic clearing rails or SWIFT without pooled confusion.',
      },
      {
        title: 'Auto-match, convert, or disburse',
        text: 'Webhook confirms credit immediately; hold, convert to INR, or trigger vendor payouts.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/virtual-accounts',
      code: `curl --request POST \\
  --url https://api.nixafin.com/v1/virtual-accounts \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "currency": "EUR",
    "customer_id": "cust_dach_882",
    "label": "DACH Distributors"
  }'`,
    },
    compliancePoints: [
      'Segregated auditable accounting',
      'Automated e-FIRA per settled receipt',
      'Instant ERP / webhook reconciliation',
    ],
    quote: {
      text: 'Giving every European distributor their own DE IBAN ended 100% of our unallocated cash backlog at month-end.',
      name: 'Priya Nair',
      role: 'Head of Treasury, industrial exports, Pune',
    },
    price: 'No monthly fee',
    priceNote: 'Virtual account issuance included with active NixaFin collection corridors.',
  },
  {
    slug: 'named-usd-swift',
    name: 'Named USD SWIFT',
    tone: { tile: 'bg-emerald-50', icon: 'text-emerald-700' },
    summary:
      'Receive global USD wires in your exact legal business name with a dedicated SWIFT BIC, Fedwire routing, and full compliance trail.',
    headline: 'Named USD accounts with full SWIFT access.',
    intro:
      'Dedicated USD accounts in your exact legal entity name — SWIFT, Fedwire & ACH reachable with zero pooled accounts.',
    proofLine: 'Legal entity title · SWIFT + Fedwire/ACH · Bank letter ready',
    preview: {
      title: 'Named USD SWIFT · Treasury',
      badge: 'Verified Entity',
      total: '$ 3,45,000.00',
      rows: [
        { tag: 'NAME', label: 'Nixasoft Exports Pvt Ltd', sub: 'Legal beneficiary match: 100%', value: 'Verified' },
        { tag: 'BIC', label: 'SWIFT / BIC · Fedwire', sub: 'Routing 026073150 · US Tier-1', value: 'Active' },
        { tag: 'WIRE', label: 'Meridian Oilfield Corp', sub: 'MT103 settled · Same day', value: '+$1,45,000' },
        { tag: 'DOC', label: 'Automated e-FIRA', sub: 'Purpose P0102 attached', value: 'Issued' },
      ],
    },
    story: {
      title: 'Why named accounts matter',
      lead: 'A named USD SWIFT account is titled directly in your company’s exact legal name — not pooled, not shared, and not hidden behind third-party memo codes. For Fortune 500 procurement portals, global regulators, and commodity buyers, that difference closes vendor onboarding in hours instead of weeks.',
      pillars: [
        {
          num: '01',
          title: 'Compliance',
          text: 'Regulators, AD banks, and auditors trace wire provenance directly to your named legal entity.',
        },
        {
          num: '02',
          title: 'Trust',
          text: 'When overseas buyers see your exact legal company name on the receiving wire instructions, they pay with confidence.',
        },
        {
          num: '03',
          title: 'Clarity',
          text: 'Every inbound SWIFT MT103 or Fedwire receipt maps automatically to your account with zero reference-code guesswork.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Receive global SWIFT & US Fedwire/ACH',
        text: 'One named USD account accepts international SWIFT wires from 180+ sending countries plus cheap US local transfers.',
      },
      {
        num: '02',
        title: 'Hold USD balances with full visibility',
        text: 'Monitor inbound MT103 UETR tracking and settled balances in real time via dashboard or API.',
      },
      {
        num: '03',
        title: 'Official bank verification letters',
        text: 'Download signed account ownership letters matching your Certificate of Incorporation & GST for buyer portals.',
      },
      {
        num: '04',
        title: 'Disburse straight across 30+ countries',
        text: 'Route received USD directly to overseas suppliers or convert to INR at institutional wholesale spreads.',
      },
      {
        num: '05',
        title: 'Multi-signatory treasury governance',
        text: 'Enforce role permissions and approval sign-offs before large wire disbursements execute.',
      },
      {
        num: '06',
        title: 'Instant MT103 & e-FIRA export trail',
        text: 'Automatically receive wire copies and digital export certificates required by Indian AD banks.',
      },
    ],
    useCases: [
      {
        title: 'Fintechs & global platforms',
        text: 'Offer named USD receiving capabilities to treasury clients cleanly without building US banking rails.',
      },
      {
        title: 'Exporters & commodity traders',
        text: 'Pass strict US, Middle East, and European buyer AP vendor checks with exact legal beneficiary matching.',
      },
      {
        title: 'Enterprise IT & consulting contracts',
        text: 'Eliminate pooled-account rejections from Fortune 500 procurement departments.',
      },
      {
        title: 'Companies needing ring-fenced funds',
        text: 'Keep institutional receivables separated, auditable, and backed by full sanctions & KYB controls.',
      },
    ],
    steps: [
      {
        title: 'Complete fast entity KYB',
        text: 'Verify incorporation, directors, and export nature once through NixaFin.',
      },
      {
        title: 'Receive named USD details',
        text: 'Get your dedicated USD account number, SWIFT BIC, Fedwire routing, and official bank confirmation letter.',
      },
      {
        title: 'Collect USD wires globally',
        text: 'Global customers wire in USD via SWIFT or domestic ACH directly to your company name.',
      },
      {
        title: 'Hold or convert with e-FIRA',
        text: 'Keep USD for global vendor bills or sweep to INR at a locked rate with automated MT103 & e-FIRA.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/accounts/named-usd',
      code: `curl --request POST \\
  --url https://api.nixafin.com/v1/accounts/named-usd \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "legal_entity_name": "Nixasoft Exports Pvt Ltd",
    "rails": ["SWIFT", "FEDWIRE", "ACH"]
  }'`,
    },
    compliancePoints: [
      'Exact legal entity title verified',
      'Full sanctions & AML wire screening',
      'Instant MT103 UETR & e-FIRA audit trail',
    ],
    quote: {
      text: 'Our Fortune 500 US clients refused pooled payment accounts—our named USD SWIFT details cleared their vendor compliance desk in 48 hours.',
      name: 'Vikram Deshmukh',
      role: 'Founder, enterprise IT services, Hyderabad',
    },
    price: 'From 0.25%',
    priceNote: 'Wholesale USD FX conversion with zero minimum balance or monthly maintenance fee.',
  },
];

export function getSolutionBySlug(slug?: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
