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
  quote?: {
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
      'Hold, manage, and transfer multi-currency business balances inside programmable e-wallets with ledger controls.',
    headline: 'Programmable business E-Wallets for global trade',
    intro:
      'Manage multi-currency business e-wallets across 10+ live currencies with structured treasury controls.',
    proofLine: 'Multi-currency balances · Maker-checker controls · API access on request',
    preview: {
      title: 'E-Wallet ledger',
      badge: '4 active currencies',
      total: '$ 74,315.20',
      rows: [
        { tag: 'USD', label: 'USD Operating Wallet', sub: 'Funded via banking partner · Active', value: '$48,250.00' },
        { tag: 'EUR', label: 'EUR Trade Wallet', sub: 'Funded via SEPA', value: '€12,840.00' },
        { tag: 'GBP', label: 'GBP Collections Wallet', sub: 'Faster Payments · Active', value: '£6,120.00' },
        { tag: 'AED', label: 'AED Gulf Wallet', sub: 'UAEFTS ready · Quoted rate', value: 'AED 9,400' },
      ],
    },
    story: {
      title: 'The programmable account layer between Payin and Payout rails',
      lead: 'NixaFin E-Wallets sit cleanly between incoming buyer collections and global disbursements. Hold funds in supported currencies, track every balance event via ledger controls, and enforce custom approval rules across entities.',
      pillars: [
        {
          num: '01',
          title: 'Reduce unnecessary conversion',
          text: 'Collect in USD or EUR into your wallet and settle foreign bills in the same currency where supported.',
        },
        {
          num: '02',
          title: 'Controlled internal transfers',
          text: 'Move balances across internal business units, treasury pools, or sub-wallets with full audit trails.',
        },
        {
          num: '03',
          title: 'Transaction & spend controls',
          text: 'Configure transfer limits, maker-checker approvals, and conversion workflows per e-wallet.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Multi-currency wallet balances',
        text: 'Hold USD, EUR, GBP, AED, SGD, and other live currencies cleanly inside isolated business e-wallets.',
      },
      {
        num: '02',
        title: 'Ledger-tracked wallet settlement',
        text: 'Transfer funds between treasury sub-wallets with clear settlement records and double-entry history.',
      },
      {
        num: '03',
        title: 'Fund straight from Payin & Global Accounts',
        text: 'Every supported collection settles into your designated e-wallet once funds clear and documents match.',
      },
      {
        num: '04',
        title: 'Disburse over live Payout rails',
        text: 'Push funds from any e-wallet to supplier bank accounts across live corridors and on-request markets.',
      },
      {
        num: '05',
        title: 'Programmable limits & approvals',
        text: 'Set velocity caps, team permissions, and multi-signatory rules via dashboard or API (on request).',
      },
      {
        num: '06',
        title: 'Audit-ready transaction ledger',
        text: 'Query full double-entry wallet history, FX conversions, and monthly statements anytime.',
      },
    ],
    useCases: [
      {
        title: 'Marketplaces & buyer/seller flows',
        text: 'Track buyer funds cleanly inside segregated seller e-wallets and release payouts upon shipment milestones.',
      },
      {
        title: 'SaaS & global IT agencies',
        text: 'Collect US and EU client retainers in USD/EUR e-wallets and pay overseas vendor bills directly.',
      },
      {
        title: 'Payroll & contractor staging',
        text: 'Stage employer multi-currency prefunding before dispatching monthly B2B or team disbursements.',
      },
      {
        title: 'Neobanks & fintech platforms',
        text: 'Embed regulated multi-currency wallet infrastructure through licensed partner rails (API access on request).',
      },
    ],
    steps: [
      {
        title: 'Complete KYB & request E-Wallet',
        text: 'Complete business KYB once and set up single or multi-currency e-wallets.',
      },
      {
        title: 'Fund via Payin rails',
        text: 'Receive incoming buyer receipts or settlement sweeps directly into wallet balances.',
      },
      {
        title: 'Apply controls & confirm FX quote',
        text: 'Review your all-in quoted rate and fee before confirming cross-currency conversions.',
      },
      {
        title: 'Pay out or sweep to INR',
        text: 'Disburse to supplier accounts or sweep INR with supporting e-FIRA / e-BRC / e-VRC documentation.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/ewallets (API access on request)',
      code: `// API access on request — contact sales@nixafin.ai for sandbox credentials
curl --request POST \\
  --url https://api.nixafin.com/v1/ewallets \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "entity": "Acme Exports Pvt Ltd",
    "currencies": ["USD", "EUR", "AED"],
    "approval_policy": "dual_signoff"
  }'`,
    },
    compliancePoints: [
      'Segregated client ledgering',
      'Sanctions & KYB screening built in',
      'Supporting e-FIRA & e-VRC documentation',
    ],
    price: 'Corridor & volume based',
    priceNote: 'Pricing depends on corridor and volume. Fee and quoted rate are shown before every conversion or payout.',
  },
  {
    slug: 'payin',
    name: 'Payin',
    tone: { tile: 'bg-indigo-tint', icon: 'text-indigo-dark' },
    summary:
      'Collect cross-border B2B payments across 10+ live currencies with clear transaction visibility and supporting trade documents.',
    headline: 'Collect globally. Clear tracking. T+0* on cleared funds.',
    intro:
      'Collect across USD, EUR, GBP, AED, SGD, and INR — matched against invoices with transparent status and document workflows.',
    proofLine: '10+ live currencies · Invoice matched · e-FIRA & e-VRC support',
    preview: {
      title: 'Payin ledger (illustrative)',
      badge: 'Cleared stream',
      total: '₹ 46,18,900',
      rows: [
        { tag: 'UPI', label: 'Kite Commerce Pvt Ltd', sub: 'Settled · UTR matched', value: '+₹ 4,80,000' },
        { tag: 'ACH', label: 'Apex Cloud Inc', sub: 'USD collection · Cleared', value: '+$18,400' },
        { tag: 'SEPA', label: 'Nordic Trade GmbH', sub: 'SEPA · e-FIRA ready', value: '+€11,250' },
        { tag: 'FPS', label: 'Thames Retail Ltd', sub: 'Faster Payments · Matched', value: '+£6,900' },
      ],
    },
    story: {
      title: 'Payin: collect through licensed partner rails with full visibility',
      lead: 'When overseas customers send cross-border payments, invoices can get delayed in reconciliation queues without clear tracking. NixaFin gives B2B teams structured collection instructions, transaction visibility from initiation to credit, and document-backed settlement.',
      pillars: [
        {
          num: '01',
          title: 'Supported partner rails',
          text: 'Collect in USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF, AED, BTN, and INR through licensed banking partners.',
        },
        {
          num: '02',
          title: 'Structured matching',
          text: 'Inbound payments map cleanly to the supporting invoice, purpose code, and entity record.',
        },
        {
          num: '03',
          title: 'Transaction visibility',
          text: 'Track every stage — cleared funds, document check, conversion cut-off, and INR credit — in one place.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Multi-currency pay-in acceptance',
        text: 'Collect from overseas buyers across 10+ live currencies and domestic INR via banking partners.',
      },
      {
        num: '02',
        title: 'Local & SWIFT clearing methods',
        text: 'Supports SWIFT and regional clearing rails including ACH, Fedwire, SEPA, Faster Payments, FAST, and UAEFTS.',
      },
      {
        num: '03',
        title: 'Status alerts & webhook updates',
        text: 'Receive status notifications as funds clear, convert, and settle (API access on request).',
      },
      {
        num: '04',
        title: 'Invoice & UTR matching',
        text: 'Eliminate manual bank-statement hunting with reference-linked settlement records.',
      },
      {
        num: '05',
        title: 'e-FIRA & e-VRC documentation',
        text: 'Digital export and remittance advice documentation prepared against verified supporting trade documents.',
      },
      {
        num: '06',
        title: 'All-in quoted pricing',
        text: 'Fee, exchange rate, and amount that lands are shown clearly on your quote before confirmation.',
      },
    ],
    useCases: [
      {
        title: 'Exporters & manufacturers',
        text: 'Collect overseas buyer invoices with clear remittance tracking and compliance documentation.',
      },
      {
        title: 'SaaS & IT exporters',
        text: 'Collect recurring US, UK, and EU client retainers cleanly with invoice-backed e-FIRA / e-BRC.',
      },
      {
        title: 'B2B platforms & marketplaces',
        text: 'Collect buyer deposits into structured ledgers before triggering supplier disbursements.',
      },
      {
        title: 'Enterprise & trade merchants',
        text: 'Unify domestic INR and international collections under one compliance-reviewed workflow.',
      },
    ],
    steps: [
      {
        title: 'Confirm collection details & quote',
        text: 'Review the corridor, supporting document requirements, and all-in quoted rate.',
      },
      {
        title: 'Buyer remits funds',
        text: 'Your overseas customer transfers via partner bank or local clearing rail with invoice reference.',
      },
      {
        title: 'Document & compliance check',
        text: 'Supporting trade documents are verified against cleared funds prior to conversion cut-off.',
      },
      {
        title: 'Convert & credit INR',
        text: 'Funds convert at the quoted rate with T+0* settlement on cleared funds and complete documents.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/payins/intents (API access on request)',
      code: `// API access on request — contact sales@nixafin.ai for sandbox credentials
curl --request POST \\
  --url https://api.nixafin.com/v1/payins/intents \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "invoice_id": "INV-1042",
    "currency": "EUR",
    "amount": 11250.00,
    "rail": "SEPA"
  }'`,
    },
    compliancePoints: [
      'IFSCA-authorised provider & banking partners',
      'Document-backed e-FIRA & e-VRC support',
      'Sanctions & sender KYB verified',
    ],
    price: 'Corridor & volume based',
    priceNote: 'Pricing depends on corridor and volume. Your quote shows the fee, rate, and amount that lands upfront.',
  },
  {
    slug: 'payout',
    name: 'Payout',
    tone: { tile: 'bg-purple-tint', icon: 'text-purple-deep' },
    summary:
      'Send single or batch B2B payouts to supplier bank accounts across live currencies at one all-in quoted FX rate.',
    headline: 'Global B2B payouts on partner rails with clear settlement',
    intro:
      'Collect INR and pay out abroad to suppliers and partners across live currencies with upfront quoted rates.',
    proofLine: '10+ live currencies · T+0* on cleared funds · Document-backed',
    preview: {
      title: 'Payout queue (illustrative)',
      badge: 'Partner rails',
      total: 'AED 84,250.00',
      rows: [
        { tag: 'AED', label: 'Al Noor Logistics LLC', sub: 'UAEFTS · T+0* cleared', value: 'AED 21,666.66' },
        { tag: 'SGD', label: 'Harbor Systems Pte', sub: 'FAST · Settled', value: 'SGD 14,500' },
        { tag: 'GBP', label: 'Thames Industrial Ltd', sub: 'Faster Payments · Settled', value: '£9,200.00' },
        { tag: 'EUR', label: 'Rhein Precision KG', sub: 'SEPA · Rate quoted', value: '€9,340.00' },
      ],
    },
    story: {
      title: 'Payout: smart routing with upfront FX quotes',
      lead: 'Cross-border supplier payouts often suffer from opaque correspondent deductions and uncertain delivery timelines. NixaFin routes disbursements through licensed banking partners — giving your finance team one all-in quoted rate, clear cut-offs, and full payment visibility.',
      pillars: [
        {
          num: '01',
          title: 'Direct partner clearing',
          text: 'Deliver into recipient bank accounts across live currencies (USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF, AED, BTN).',
        },
        {
          num: '02',
          title: 'Pre-payout validation',
          text: 'Account formats, IBANs, and supporting trade documents are validated before money moves.',
        },
        {
          num: '03',
          title: 'Compliance & Form A2 support',
          text: 'Purpose codes and remittance declarations are prepared from the supporting invoice.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Direct-to-bank payouts in live markets',
        text: 'Pay overseas suppliers, vendors, and offices across 10+ live currencies (additional corridors on request).',
      },
      {
        num: '02',
        title: 'Partner rail connectivity',
        text: 'Disbursements route via SWIFT and regional clearing rails supported by our banking partners.',
      },
      {
        num: '03',
        title: 'Desk-assisted or API workflows',
        text: 'Submit payouts via our FX desk / WhatsApp or integrate via REST API (API access on request).',
      },
      {
        num: '04',
        title: 'All-in quoted FX rate',
        text: 'Your quoted rate, fee, and landing amount are shown upfront before you confirm.',
      },
      {
        num: '05',
        title: 'Transaction visibility & UTRs',
        text: 'Share clear payment confirmation and bank reference details so vendors know when funds move.',
      },
      {
        num: '06',
        title: 'Scheduled & approval controls',
        text: 'Configure maker-checker treasury reviews and structured approval cycles cleanly.',
      },
    ],
    useCases: [
      {
        title: 'Importers paying Gulf & Asian suppliers',
        text: 'Clear AED, SGD, and EUR factory invoices cleanly with transparent all-in FX quotes.',
      },
      {
        title: 'Global contractor & vendor teams',
        text: 'Run scheduled B2B vendor and agency payouts across live corridors from one workflow.',
      },
      {
        title: 'Marketplaces & trade platforms',
        text: 'Manage high-volume seller payouts with structured KYB and batch support (API on request).',
      },
      {
        title: 'Enterprise & SaaS procurement',
        text: 'Pay international software, cloud, and media vendors with verified compliance documentation.',
      },
    ],
    steps: [
      {
        title: 'Select corridor & review quote',
        text: 'Pick destination currency and amount — fee, all-in rate, and landing amount display upfront.',
      },
      {
        title: 'Submit beneficiary & documents',
        text: 'We verify IBAN/routing details and supporting invoices prior to the conversion cut-off.',
      },
      {
        title: 'Fund in INR or settlement balance',
        text: 'Fund via banking partner collection before 1:30 PM IST for same-day conversion.',
      },
      {
        title: 'Track delivery & advice',
        text: 'Funds settle T+0* on cleared funds with complete documents, with full remittance advice.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/payouts/batch (API access on request)',
      code: `// API access on request — contact sales@nixafin.ai for sandbox credentials
curl --request POST \\
  --url https://api.nixafin.com/v1/payouts/batch \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "corridor": "IN_AE",
    "quote_id": "qt_98a42f",
    "payouts": [
      { "recipient": "Al Noor Logistics", "rail": "UAEFTS", "amount_aed": 21666.66 }
    ]
  }'`,
    },
    compliancePoints: [
      'Purpose code & Form A2 support',
      'Pre-payout IBAN & document check',
      'Full UTR & remittance advice PDF',
    ],
    price: 'Corridor & volume based',
    priceNote: 'Pricing depends on corridor and volume. Your quote shows the fee, rate, and landing amount upfront.',
  },
  {
    slug: 'virtual-account',
    name: 'Multi-Currency Account',
    tone: { tile: 'bg-sky-50', icon: 'text-sky-700' },
    summary:
      'One settlement account in your own company name through an IFSCA-authorised provider and its banking partners — across 10+ currencies and INR.',
    headline: 'One multi-currency settlement account in your company name.',
    intro:
      'Collect abroad and pay out in INR, or collect INR and pay out abroad — at one all-in quoted rate through an IFSCA-authorised provider and its banking partners.',
    proofLine: 'USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF, AED · T+0* on cleared funds',
    preview: {
      title: 'Multi-Currency Settlement Account',
      badge: '10 currencies + INR',
      total: '$ 1,92,400.00',
      rows: [
        { tag: 'USD', label: 'US Dollar Settlement', sub: 'Collect abroad · Pay out INR', value: '$94,200.00' },
        { tag: 'EUR', label: 'Euro Settlement', sub: 'All-in quoted rate · Cut-off 1:30 PM IST', value: '€48,600.00' },
        { tag: 'GBP', label: 'British Pound Settlement', sub: 'Client-named account · T+0* cleared', value: '£22,150.00' },
        { tag: 'AED', label: 'UAE Dirham Settlement', sub: 'Banking partner INR collection & payout', value: 'AED 64,000' },
      ],
    },
    story: {
      title: 'Why businesses use a single client-named settlement account',
      lead: 'Problem statement: Cross-border B2B teams often juggle fragmented banking relationships, opaque FX markups, delayed INR credits, and manual document follow-ups. NixaFin provides one settlement account in your own company name through an IFSCA-authorised provider and its banking partners — supporting USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF and AED, alongside INR collection and payout.',
      pillars: [
        {
          num: '01',
          title: 'Collect abroad, pay out in INR',
          text: 'Receive export or service proceeds in 10+ foreign currencies and convert at one all-in quoted rate for INR credit.',
        },
        {
          num: '02',
          title: 'Collect INR, pay out abroad',
          text: 'Fund INR via the banking partner and settle overseas supplier or partner invoices in supported currencies.',
        },
        {
          num: '03',
          title: 'Transaction visibility & cut-offs',
          text: 'Clear indicative terms: USD 100,000 minimum per conversion, 1:30 PM IST conversion cut-off, 3:30 PM IST INR credit, T+0* on cleared funds with complete documents.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: '10 major currencies + INR',
        text: 'Operate across USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF and AED, with INR collection and payout via the banking partner.',
      },
      {
        num: '02',
        title: 'Account in your company name',
        text: 'One dedicated settlement account opened in your legal entity name after KYB review — not a pooled consumer wallet.',
      },
      {
        num: '03',
        title: 'Transaction visibility end to end',
        text: 'Track cleared funds, document verification status, conversion cut-offs, and INR credit timing clearly.',
      },
      {
        num: '04',
        title: 'Indicative settlement & cut-off times',
        text: 'USD 100,000 minimum per conversion (indicative). 1:30 PM IST conversion cut-off, 3:30 PM IST INR credit, T+0* on cleared funds with complete documents.',
      },
      {
        num: '05',
        title: 'e-FIRA & e-VRC / e-BRC support',
        text: 'Structured remittance advice and supporting compliance documentation (e-FIRA, e-BRC / e-VRC) prepared against verified trade documents.',
      },
      {
        num: '06',
        title: 'Value add-ons & dedicated desk',
        text: 'Dedicated GIFT City & FX desk support, maker-checker governance, and API integration available on request.',
      },
    ],
    useCases: [
      {
        title: 'Businesses with two-way trade flows',
        text: 'Collect abroad from global buyers and pay out in INR, or collect INR to settle overseas supplier invoices.',
      },
      {
        title: 'Exporters & engineering houses',
        text: 'Consolidate USD, EUR, GBP, and AED receivables into one client-named settlement workflow with e-FIRA & e-VRC support.',
      },
      {
        title: 'IT, SaaS & consulting enterprises',
        text: 'Settle large USD 100,000+ conversions at one all-in quoted rate with predictable same-day cut-offs.',
      },
      {
        title: 'Regulated institutions (case by case)',
        text: 'Available to businesses and regulated financial institutions on a case-by-case basis with full supporting documentation.',
      },
    ],
    steps: [
      {
        title: 'Document checklist',
        text: 'Submit incorporation, PAN/GST, beneficial ownership, director IDs, and business profile via our onboarding checklist.',
      },
      {
        title: 'KYB & compliance review',
        text: 'Our compliance desk and IFSCA-authorised partner review your entity and business model.',
      },
      {
        title: 'Account opens in your name',
        text: 'Your multi-currency settlement account is issued in your own company name.',
      },
      {
        title: 'Transact with supporting documents',
        text: 'Every payment is backed by supporting documents and converted at one all-in quoted rate.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/settlement-accounts (API access on request)',
      code: `// API access on request — contact sales@nixafin.ai for integration specs
curl --request POST \\
  --url https://api.nixafin.com/v1/settlement-accounts \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "entity_name": "Acme Exports Pvt Ltd",
    "currencies": ["USD", "EUR", "GBP", "AED", "SGD"],
    "inr_settlement": true
  }'`,
    },
    compliancePoints: [
      'IFSCA-authorised provider & banking partners',
      'Every payment backed by supporting documents',
      'e-FIRA & e-BRC / e-VRC documentation support',
    ],
    price: 'Indicative min. USD 100,000',
    priceNote: 'Indicative USD 100,000 minimum per conversion. Pricing depends on corridor and volume; quoted all-in rate shown upfront.',
  },
  {
    slug: 'named-usd-swift',
    name: 'Named USD SWIFT',
    tone: { tile: 'bg-emerald-50', icon: 'text-emerald-700' },
    summary:
      'Receive global USD wires in your exact legal business name with a dedicated SWIFT BIC and full compliance trail.',
    headline: 'Named USD accounts with full SWIFT access.',
    intro:
      'Dedicated USD accounts in your exact legal entity name — SWIFT & partner-bank reachable without pooled consumer accounts.',
    proofLine: 'Legal entity title · SWIFT + partner rails · Bank letter ready',
    preview: {
      title: 'Named USD SWIFT · Treasury (illustrative)',
      badge: 'Verified Entity',
      total: '$ 3,45,000.00',
      rows: [
        { tag: 'NAME', label: 'Acme Exports Pvt Ltd', sub: 'Legal beneficiary match: Verified', value: 'Verified' },
        { tag: 'BIC', label: 'SWIFT / BIC · Partner Bank', sub: 'Dedicated entity account', value: 'Active' },
        { tag: 'WIRE', label: 'Meridian Oilfield Corp', sub: 'MT103 settled · T+0* cleared', value: '+$1,45,000' },
        { tag: 'DOC', label: 'e-FIRA & e-VRC Pack', sub: 'Purpose P0102 attached', value: 'Supported' },
      ],
    },
    story: {
      title: 'Why named accounts matter',
      lead: 'A named USD SWIFT account is titled directly in your company’s exact legal name — not pooled, not shared, and not hidden behind third-party memo codes. For enterprise procurement portals and commodity buyers, that clarity streamlines vendor onboarding.',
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
          text: 'Every inbound SWIFT MT103 receipt maps cleanly to your account and supporting trade documents.',
        },
      ],
    },
    capabilities: [
      {
        num: '01',
        title: 'Receive global SWIFT wires',
        text: 'One named USD account accepts international SWIFT wires in your company’s legal name.',
      },
      {
        num: '02',
        title: 'Hold USD balances with full visibility',
        text: 'Monitor inbound MT103 tracking and settled balances clearly via dashboard or desk updates.',
      },
      {
        num: '03',
        title: 'Official bank verification letters',
        text: 'Request signed account ownership letters matching your Certificate of Incorporation & GST for buyer portals.',
      },
      {
        num: '04',
        title: 'Disburse or convert to INR',
        text: 'Route received USD to overseas suppliers or convert to INR at an all-in quoted rate.',
      },
      {
        num: '05',
        title: 'Multi-signatory treasury governance',
        text: 'Enforce role permissions and approval sign-offs before large wire disbursements execute.',
      },
      {
        num: '06',
        title: 'MT103 & e-FIRA / e-VRC audit trail',
        text: 'Receive wire copies and digital export certificates backed by supporting trade documents.',
      },
    ],
    useCases: [
      {
        title: 'Fintechs & global platforms',
        text: 'Offer named USD receiving capabilities to treasury clients through licensed partner rails.',
      },
      {
        title: 'Exporters & commodity traders',
        text: 'Pass strict US, Middle East, and European buyer AP vendor checks with exact legal beneficiary matching.',
      },
      {
        title: 'Enterprise IT & consulting contracts',
        text: 'Eliminate pooled-account rejections from enterprise procurement departments.',
      },
      {
        title: 'Companies needing ring-fenced funds',
        text: 'Keep institutional receivables separated, auditable, and backed by full sanctions & KYB controls.',
      },
    ],
    steps: [
      {
        title: 'Complete entity KYB',
        text: 'Verify incorporation, directors, and export nature once through NixaFin.',
      },
      {
        title: 'Receive named USD details',
        text: 'Get your dedicated USD account details, SWIFT BIC, and official confirmation letter.',
      },
      {
        title: 'Collect USD wires globally',
        text: 'Global customers wire in USD directly to your company name.',
      },
      {
        title: 'Convert with e-FIRA & e-VRC',
        text: 'Convert to INR at an all-in quoted rate with supporting MT103, e-FIRA & e-VRC documentation.',
      },
    ],
    apiSnippet: {
      method: 'POST',
      endpoint: '/v1/accounts/named-usd (API access on request)',
      code: `// API access on request — contact sales@nixafin.ai for sandbox credentials
curl --request POST \\
  --url https://api.nixafin.com/v1/accounts/named-usd \\
  --header 'Authorization: Bearer $NIXAFIN_KEY' \\
  --data '{
    "legal_entity_name": "Acme Exports Pvt Ltd",
    "rails": ["SWIFT"]
  }'`,
    },
    compliancePoints: [
      'Exact legal entity title verified',
      'Full sanctions & AML wire screening',
      'MT103 UETR & e-FIRA / e-VRC audit trail',
    ],
    price: 'Corridor & volume based',
    priceNote: 'Pricing depends on corridor and volume. Indicative terms and cut-offs shared during onboarding.',
  },
];

export function getSolutionBySlug(slug?: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
