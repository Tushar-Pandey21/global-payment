export interface CompanySectorRow {
  tag: string;
  label: string;
  sub: string;
  value: string;
}

export interface SectorCapability {
  num: string;
  title: string;
  text: string;
  icon: 'layers' | 'globe' | 'lock' | 'shield' | 'landmark' | 'webhook' | 'send' | 'clock';
}

export interface SectorUseCase {
  title: string;
  text: string;
}

export interface SectorComparisonRow {
  feature: string;
  legacy: string;
  nixafin: string;
}

export interface SectorStep {
  num: string;
  title: string;
  text: string;
}

export interface SectorStory {
  tag: string;
  date: string;
  title: string;
  summary: string;
}

export interface CompanySector {
  slug: string;
  name: string;
  summary: string;
  hero: {
    headline: string;
    intro: string;
    proofLine: string;
    previewTag: string;
    previewTitle: string;
    previewBadge: string;
    rows: CompanySectorRow[];
  };
  story: {
    title: string;
    paragraphs: string[];
    highlight: string;
  };
  stat: {
    label: string;
    value: string;
    sub: string;
    body: string;
  };
  capabilitiesHeading: string;
  capabilities: SectorCapability[];
  useCasesHeading: string;
  useCasesIntro: string;
  useCases: SectorUseCase[];
  integrationHeading?: string;
  integrationSteps?: SectorStep[];
  comparisonHeading?: string;
  comparisonColumns?: { legacy: string; nixafin: string };
  comparisonRows?: SectorComparisonRow[];
  worksWith: { title: string; text: string; to: string }[];
  stories: SectorStory[];
}

export const COMPANY_SECTORS: CompanySector[] = [
  {
    slug: 'fintech',
    name: 'Fintech',
    summary: 'Cross-border infrastructure, FX locks, and local rails via one API.',
    hero: {
      headline: 'The payments infrastructure your fintech doesn’t have to build.',
      intro:
        'Embed global pay-ins, virtual accounts, and locked FX into your product — without assembling a patchwork of banking partners, licences, and integrations.',
      proofLine: 'One API · 30+ countries · Live in weeks',
      previewTag: 'NIXAFIN EMBEDDED RAILS',
      previewTitle: 'Live Treasury & API Flow',
      previewBadge: '99.98% uptime',
      rows: [
        {
          tag: 'VA',
          label: 'Virtual Account Provisioned',
          sub: 'USD · EUR · GBP · AED issued via /v1/accounts',
          value: 'Instant',
        },
        {
          tag: 'FX',
          label: 'POST /v1/quotes/lock',
          sub: 'INR → AED · 30-min guaranteed rate',
          value: '0.04351',
        },
        {
          tag: 'RAIL',
          label: 'UAEFTS Local Disbursement',
          sub: 'Net credit delivered · Zero intermediary cut',
          value: 'Under 2h',
        },
        {
          tag: 'DOC',
          label: 'Compliance & e-FIRA Webhook',
          sub: 'Sanctions clear · Form A2 & e-FIRA signed',
          value: '200 OK',
        },
      ],
    },
    story: {
      title: 'The fintech infrastructure problem',
      paragraphs: [
        'Every fintech eventually hits the same wall. You need to move money across borders, but building that capability in-house means years of banking partnerships, licensing applications, compliance infrastructure, and local rail integration work.',
        'Meanwhile, your users are waiting and your competitors are shipping.',
      ],
      highlight:
        'NixaFin collapses that timeline into a single integration. You get access to 30+ countries, local payout rails, virtual accounts, and transparent locked FX — from day one.',
    },
    stat: {
      label: 'Time to market',
      value: 'Weeks',
      sub: 'from API integration to live global corridors',
      body: 'Building cross-border payment infrastructure in-house takes 12–18 months of licensing, correspondent banking partnerships, and reconciliation engineering. NixaFin compresses all of it into a single REST API integration backed by GIFT City IFSC and licensed local rails.',
    },
    capabilitiesHeading: 'What NixaFin provides',
    capabilities: [
      {
        num: '01',
        title: 'Multi-currency accounts and virtual IBANs',
        text: 'Issue per-user virtual accounts and named currency balances across USD, EUR, GBP, AED, and SGD via one API.',
        icon: 'layers',
      },
      {
        num: '02',
        title: 'Global pay-in and payout',
        text: 'Collect locally and send payouts across 30+ countries over domestic clearing rails instead of slow correspondent hops.',
        icon: 'globe',
      },
      {
        num: '03',
        title: 'Real-time locked FX',
        text: 'Publish transparent exchange rates on every conversion with guaranteed 30-minute locks and 6-month forward locks.',
        icon: 'lock',
      },
      {
        num: '04',
        title: 'Built-in compliance',
        text: 'Automated KYB/KYC checks, sanctions screening, RBI Form A2 filings, and instant e-FIRA export certificates.',
        icon: 'shield',
      },
      {
        num: '05',
        title: 'Named USD SWIFT accounts',
        text: 'Dedicated SWIFT & Fedwire-reachable USD accounts titled in your legal entity or customer name for wire receipts.',
        icon: 'landmark',
      },
      {
        num: '06',
        title: 'Single API & signed webhooks',
        text: 'Quote generation, beneficiary validation, batch disbursements, and live payout status over one clean REST interface.',
        icon: 'webhook',
      },
    ],
    useCasesHeading: 'Use cases',
    useCasesIntro:
      'Modular infrastructure designed for fintechs scaling across India, the Gulf, Africa, Europe, and the Americas.',
    useCases: [
      {
        title: 'Neobanks & spend platforms',
        text: 'Offer multi-currency balances and domestic pay-in details to business customers across Asia, Gulf, Europe, and North America.',
      },
      {
        title: 'Lending & trade finance',
        text: 'Disburse working capital internationally in local supplier currencies with guaranteed net landing and live UETR tracking.',
      },
      {
        title: 'Treasury & wealth apps',
        text: 'Collect cross-border invoices into isolated virtual accounts and convert at locked wholesale rates.',
      },
      {
        title: 'B2B payment platforms',
        text: 'Connect international buyers and suppliers on one regulated rail with automated invoice matching.',
      },
      {
        title: 'Emerging market fintechs',
        text: 'Launch India, UAE, Saudi Arabia, Kenya, Philippines, and Singapore corridors on day one through licensed GIFT City & local partners.',
      },
    ],
    comparisonHeading: 'Why NixaFin over building in-house',
    comparisonColumns: { legacy: 'Without NixaFin', nixafin: 'With NixaFin' },
    comparisonRows: [
      {
        feature: 'Time to first corridor',
        legacy: '12–18 months',
        nixafin: 'Live in weeks',
      },
      {
        feature: 'Banking licences',
        legacy: 'Your own, in every jurisdiction',
        nixafin: 'NixaFin’s licensed partners cover you',
      },
      {
        feature: 'Compliance & e-FIRA',
        legacy: 'Built and staffed in-house',
        nixafin: 'KYB, Form A2 & e-FIRA built in',
      },
      {
        feature: 'Integrations',
        legacy: 'Multiple bank & vendor APIs',
        nixafin: 'One unified REST API',
      },
      {
        feature: 'Operations',
        legacy: 'Ops headcount scales with corridors',
        nixafin: 'Ops stays lean with auto-reconciliation',
      },
    ],
    worksWith: [
      {
        title: 'E-Wallets',
        text: 'Hold USD, EUR, GBP, AED and more in one place, and pay or convert at locked rates.',
        to: '/solutions/e-wallets',
      },
      {
        title: 'Payin',
        text: 'Collect globally via UPI, ACH, SEPA Instant, Faster Payments, and virtual references with live webhook notifications.',
        to: '/solutions/payin',
      },
      {
        title: 'Virtual Account',
        text: 'Issue dedicated multi-currency virtual accounts for buyer reconciliation across USD, AED, EUR, GBP, and SGD.',
        to: '/solutions/virtual-account',
      },
      {
        title: 'Named USD SWIFT',
        text: 'Give enterprise buyers dedicated USD SWIFT and Fedwire details titled in your exact entity name.',
        to: '/solutions/named-usd-swift',
      },
    ],
    stories: [
      {
        tag: 'Case study · B2B Spend Platform',
        date: 'GIFT City · India ↔ UAE & Europe',
        title: 'How Kite Treasury launched 12 international payout corridors in three weeks',
        summary:
          'Kite needed local UAEFTS, SEPA Instant, and Faster Payments disbursements for Indian exporters without spending a year negotiating direct bank rails. One NixaFin API integration enabled locked-rate payouts with automated Form A2 filings.',
      },
      {
        tag: 'Case study · Cross-Border Credit',
        date: 'Mumbai · USD & SGD Corridors',
        title: 'Named USD SWIFT accounts and virtual IBANs for global supply-chain financing',
        summary:
          'Meridian replaced pooled collection accounts with per-borrower virtual IBANs and named USD SWIFT accounts, cutting unallocated cash reconciliation from four days to real time.',
      },
    ],
  },
  {
    slug: 'payments-psp',
    name: 'Payments & PSP',
    summary: 'Multi-corridor settlement, local collections, and merchant payouts at scale.',
    hero: {
      headline: 'Expand your corridors in days, not months.',
      intro:
        'You already process payments. NixaFin gives you the regulated global pay-in and payout infrastructure to reach 30+ countries — without new banking partners, new licences, or months of integration work.',
      proofLine: 'Same-day corridor activation · 30+ local rails · Batch API',
      previewTag: 'PSP SETTLEMENT INFRASTRUCTURE',
      previewTitle: 'Multi-Corridor Routing Engine',
      previewBadge: '30+ active rails',
      rows: [
        {
          tag: 'IN',
          label: 'Payin Pool Reconciliation',
          sub: 'UPI & RTGS · Automated merchant credit',
          value: '+₹ 3,92,00,000',
        },
        {
          tag: 'AED',
          label: 'GCC Merchant Payout',
          sub: 'UAEFTS · Sub-2-hour delivery',
          value: 'AED 4,18,000',
        },
        {
          tag: 'SGD',
          label: 'APAC FAST Disbursement',
          sub: '1,420 lines validated · 202 Accepted',
          value: 'SGD 4,80,000',
        },
        {
          tag: 'USD',
          label: 'Named USD SWIFT Sweep',
          sub: 'Fedwire & MT103 UETR tracked',
          value: '$5,10,000',
        },
      ],
    },
    story: {
      title: 'The PSP scaling challenge',
      paragraphs: [
        'Payment service providers grow by adding corridors. But each new destination means sourcing local banking partners, clearing regulatory onboarding, and maintaining another bespoke integration.',
        'Every quarter spent negotiating a single corridor slows merchant expansion.',
      ],
      highlight:
        'NixaFin’s network is already connected across 30+ countries with direct local rail access. PSPs plug in via one API and activate new markets the very same day.',
    },
    stat: {
      label: 'Expansion at API speed',
      value: 'Same day',
      sub: 'corridor activation across 30+ countries',
      body: 'Once integrated into NixaFin, switching on a new local rail is a configuration change — not a six-month banking relationship. Expand from India into UAE, Saudi Arabia, Singapore, Europe, UK, Africa, and the Americas seamlessly.',
    },
    capabilitiesHeading: 'How PSPs use NixaFin',
    capabilities: [
      {
        num: '01',
        title: 'Add new payout destinations',
        text: 'Launch 30+ countries over domestic clearing rails without negotiating bilateral correspondent accounts.',
        icon: 'globe',
      },
      {
        num: '02',
        title: 'Fast local rail settlement',
        text: 'Settle sub-merchants over UAEFTS, FAST, SEPA Instant, Faster Payments, M-Pesa, PIX, and SPEI.',
        icon: 'send',
      },
      {
        num: '03',
        title: 'White-label payment flows',
        text: 'Your merchant experience stays front and centre while NixaFin powers collection and FX under the hood.',
        icon: 'layers',
      },
      {
        num: '04',
        title: 'Dedicated Virtual Accounts',
        text: 'Issue isolated virtual accounts per merchant or currency for deterministic inward reconciliation.',
        icon: 'landmark',
      },
      {
        num: '05',
        title: 'Batch payouts & pre-validation',
        text: 'Check IBANs, sort codes, and beneficiary names before money moves so settlement failure rates drop near zero.',
        icon: 'webhook',
      },
      {
        num: '06',
        title: 'Published wholesale FX locks',
        text: 'Hold multi-currency liquidity or lock conversion rates upfront for 30 minutes per batch cycle.',
        icon: 'lock',
      },
    ],
    useCasesHeading: 'Who plugs into NixaFin',
    useCasesIntro:
      'Built for licensed orchestrators, gateways, remittance providers, and high-volume settlement platforms.',
    useCases: [
      {
        title: 'Remittance platforms',
        text: 'Add receive countries across the Middle East, Asia, and Africa while lowering per-transfer rail cost.',
      },
      {
        title: 'Payout providers',
        text: 'Extend coverage into markets your incumbent sponsor banks don’t support directly.',
      },
      {
        title: 'Acquirers & gateways',
        text: 'Settle international merchants in their local currency cleanly with automated compliance documentation.',
      },
      {
        title: 'Mass payout platforms',
        text: 'Send thousands of validated creator and vendor payouts per cycle from one API call.',
      },
    ],
    integrationHeading: 'Technical integration',
    integrationSteps: [
      {
        num: '01',
        title: 'Connect',
        text: 'Single REST API integration with signed webhooks and Node/Python/Java SDKs (1–2 days).',
      },
      {
        num: '02',
        title: 'Test',
        text: 'Dedicated sandbox environment simulating full FX locks and corridor states (1–2 days).',
      },
      {
        num: '03',
        title: 'Go live',
        text: 'Hands-on solution engineering support through production launch (same week).',
      },
      {
        num: '04',
        title: 'Scale',
        text: 'Batch payout pipelines, tiered volume pricing, and new corridors enabled on demand.',
      },
    ],
    worksWith: [
      {
        title: 'Payin',
        text: 'Accept domestic and cross-border pay-ins over UPI, ACH, SEPA Instant, and FPS with webhook matching.',
        to: '/solutions/payin',
      },
      {
        title: 'Payout',
        text: 'Route single or bulk vendor and merchant disbursements over local clearing rails worldwide.',
        to: '/solutions/payout',
      },
      {
        title: 'Virtual Account',
        text: 'Spin up segregated virtual accounts in USD, EUR, GBP, AED, and SGD per sub-merchant.',
        to: '/solutions/virtual-account',
      },
      {
        title: 'Named USD SWIFT',
        text: 'Settle institutional USD treasury wires via dedicated SWIFT accounts in your entity name.',
        to: '/solutions/named-usd-swift',
      },
    ],
    stories: [
      {
        tag: 'Case study · Merchant Gateway',
        date: 'Mumbai · 18 Payout Corridors',
        title: 'Consolidating pay-ins and merchant disbursements onto one regulated rail',
        summary:
          'A regional payment gateway replaced four disconnected correspondent arrangements with NixaFin Payin and Payout endpoints, cutting settlement exceptions across Gulf and Southeast Asian merchants.',
      },
      {
        tag: 'Case study · Enterprise Orchestrator',
        date: 'Bengaluru · Batch API',
        title: '4,000+ weekly vendor settlements automated with zero name-mismatch rejects',
        summary:
          'Pre-payout beneficiary validation and real-time webhook status updates eliminated manual bank-file re-uploads across 14 destination currencies.',
      },
    ],
  },
  {
    slug: 'payroll',
    name: 'Payroll',
    summary: 'Pay distributed employees and contractors on time in their local currency.',
    hero: {
      headline: 'Pay your global team in their local currency.',
      intro:
        'NixaFin powers payout infrastructure for payroll platforms and companies with distributed teams — delivering salaries to local bank accounts and mobile wallets in 30+ countries, on time, at transparent rates.',
      proofLine: '30+ countries · Guaranteed net landing · Single batch funding',
      previewTag: 'GLOBAL PAYROLL ENGINE',
      previewTitle: 'Monthly Payroll Run',
      previewBadge: '84 team members paid',
      rows: [
        {
          tag: 'PHP',
          label: 'Manila Support Hub (26)',
          sub: 'InstaPay · Delivered under 1 hour',
          value: 'PHP 1,840,000',
        },
        {
          tag: 'KES',
          label: 'Nairobi Eng Team (14)',
          sub: 'M-Pesa & PesaLink · Full net landed',
          value: 'KES 4,250,000',
        },
        {
          tag: 'GBP',
          label: 'London Product Desk',
          sub: 'Faster Payments · Sort code cleared',
          value: '£8,400.00',
        },
        {
          tag: 'AED',
          label: 'Dubai Commercial Team (8)',
          sub: 'UAEFTS · Same-day credit',
          value: 'AED 1,68,000',
        },
      ],
    },
    story: {
      title: 'The global payroll problem',
      paragraphs: [
        'Distributed teams expect to be paid in their local currency, on time, without losing part of their salary to intermediary wire fees or unexpected FX spreads.',
        'Yet most global payroll runs still travel through correspondent SWIFT chains that take days, cost extra at every hop, and arrive short.',
      ],
      highlight:
        'NixaFin’s direct local-rail network delivers salaries in minutes to hours with all-in upfront pricing — zero hidden FX markup, zero surprise bank deductions.',
    },
    stat: {
      label: 'Predictable payday delivery',
      value: '<2 hours',
      sub: 'average local delivery across major corridors',
      body: 'Fund one domestic transfer with a locked exchange rate and route salaries directly over FAST, InstaPay, M-Pesa, Faster Payments, SEPA Instant, PIX, SPEI, and UAEFTS so every team member gets paid on payday.',
    },
    capabilitiesHeading: 'Capabilities',
    capabilities: [
      {
        num: '01',
        title: 'Batch payouts in one request',
        text: 'Upload a CSV or trigger one API batch call to pay your entire global workforce across 30+ countries.',
        icon: 'webhook',
      },
      {
        num: '02',
        title: 'Local bank & mobile money rails',
        text: 'Deliver directly into local IBANs, sort codes, CLABE accounts, or mobile wallets like M-Pesa.',
        icon: 'send',
      },
      {
        num: '03',
        title: 'All-in transparent FX',
        text: 'See the exact published fee and guaranteed exchange rate before confirming every payroll cycle.',
        icon: 'lock',
      },
      {
        num: '04',
        title: 'Aligned to every pay cycle',
        text: 'Lock rates upfront and execute weekly, bi-weekly, or monthly contractor and salary runs reliably.',
        icon: 'clock',
      },
      {
        num: '05',
        title: 'Full audit trail & Form A2',
        text: 'Download per-employee remittance advices, UTR numbers, and CA-ready compliance records automatically.',
        icon: 'shield',
      },
      {
        num: '06',
        title: 'Smart account validation',
        text: 'Catch invalid IBANs, branch codes, and beneficiary mismatches before payroll leaves your account.',
        icon: 'layers',
      },
    ],
    useCasesHeading: 'For payroll teams & platforms',
    useCasesIntro:
      'Designed both for in-house finance teams paying international talent and EOR/HR platforms embedding global payouts.',
    useCases: [
      {
        title: 'Embed NixaFin payout rails',
        text: 'Plug global disbursement capabilities directly into your own HR, EOR, or contractor portal via one API.',
      },
      {
        title: 'Better rates & guaranteed take-home',
        text: 'Replace opaque SWIFT wires with direct local routes so recipients receive the exact figure on their payslip.',
      },
      {
        title: 'Reduce failed pay runs',
        text: 'Pre-run account and routing checks verify recipient bank formats before funds are dispatched.',
      },
      {
        title: 'Multi-currency prefunding',
        text: 'Hold USD, EUR, GBP, or AED balances to fund recurring overseas salaries without double conversion.',
      },
    ],
    worksWith: [
      {
        title: 'Payout',
        text: 'Disburse local-currency salaries and contractor invoices over local rails in 30+ countries.',
        to: '/solutions/payout',
      },
      {
        title: 'E-Wallets',
        text: 'Hold balances in USD, EUR, GBP, and AED to pay global teams in their billing currency.',
        to: '/solutions/e-wallets',
      },
      {
        title: 'Payin',
        text: 'Collect employer prefunding locally across domestic rails and settle cleanly into payroll pools.',
        to: '/solutions/payin',
      },
      {
        title: 'Virtual Account',
        text: 'Assign segregated virtual funding accounts per employer entity for zero-effort reconciliation.',
        to: '/solutions/virtual-account',
      },
    ],
    stories: [
      {
        tag: 'Case study · Distributed Engineering',
        date: 'Pune · Africa & Southeast Asia Payroll',
        title: 'Same-day contractor payroll across Kenya, Nigeria, and the Philippines',
        summary:
          'A fast-growing product studio moved Friday contractor batches to NixaFin Payouts, cutting wire deductions to zero and sharing live WhatsApp/tracking confirmations with every recipient.',
      },
      {
        tag: 'Case study · Global EOR Platform',
        date: 'Bengaluru · 14 Currencies',
        title: 'Automating 100+ monthly international salaries with pre-validated bank checks',
        summary:
          'Integrating pre-payout validation and webhook reconciliation removed manual spreadsheet chasing for finance ops.',
      },
    ],
  },
  {
    slug: 'import-export',
    name: 'Import/Export',
    summary: 'Trade invoice collections, supplier payouts, Form A2, and automated e-FIRA.',
    hero: {
      headline: 'Move trade payments across borders — faster and cheaper.',
      intro:
        'NixaFin replaces slow, expensive SWIFT chains with direct routes to banks in 30+ countries. Collect export invoices in your company’s name, pay overseas suppliers locally, and automate e-FIRA & Form A2.',
      proofLine: 'Under 60 min supplier rails · Named USD SWIFT · Instant e-FIRA',
      previewTag: 'CROSS-BORDER TRADE LEDGER',
      previewTitle: 'Import & Export Settlement',
      previewBadge: 'e-FIRA & Form A2 ready',
      rows: [
        {
          tag: 'USD',
          label: 'Pacific Apparel Inc · PO-891',
          sub: 'Named USD SWIFT · Full invoice settled',
          value: '+$2,45,000',
        },
        {
          tag: 'AED',
          label: 'Al Noor Raw Materials LLC',
          sub: 'UAEFTS · Form A2 generated',
          value: 'AED 3,85,000',
        },
        {
          tag: 'EUR',
          label: 'Stuttgart Machinery GmbH',
          sub: 'SEPA Instant · e-FIRA #EF-9042',
          value: '+€1,12,000',
        },
        {
          tag: 'SAR',
          label: 'Riyadh Polymers Co',
          sub: 'SARIE · Rate locked upfront',
          value: 'SAR 2,90,000',
        },
      ],
    },
    story: {
      title: 'The trade payment problem',
      paragraphs: [
        'International trade still runs on correspondent SWIFT wires that take 2–5 business days, lock up working capital, and shave intermediary fees off every invoice.',
        'For exporters and importers moving physical goods, payment delays turn straight into container holds, delayed bills of lading, and margin erosion.',
      ],
      highlight:
        'NixaFin’s direct banking network clears trade receipts and supplier payouts rapidly with locked FX rates — freeing working capital and giving your buyers named local accounts.',
    },
    stat: {
      label: 'Settlement speed',
      value: '<60 min',
      sub: 'typical clearing across core local trade rails',
      body: 'Supplier transfers that used to sit in correspondent queues for 2–5 business days arrive over direct local rails like UAEFTS, FAST, and SEPA Instant. Suppliers release shipments sooner and working capital stops sitting in transit.',
    },
    capabilitiesHeading: 'Capabilities',
    capabilities: [
      {
        num: '01',
        title: 'Multi-currency trade payments',
        text: 'Collect from buyers and pay manufacturers across 30+ countries without double INR conversion.',
        icon: 'globe',
      },
      {
        num: '02',
        title: 'Named USD SWIFT accounts',
        text: 'Receive international USD wires in your exact legal entity name for smooth buyer AP approvals.',
        icon: 'landmark',
      },
      {
        num: '03',
        title: 'Real-time & forward FX locks',
        text: 'Lock quotes for 30 minutes upfront, or fix rates up to 6 months ahead against purchase orders.',
        icon: 'lock',
      },
      {
        num: '04',
        title: 'Automated e-FIRA & Form A2',
        text: 'Export certificates and purpose-code documentation issued cleanly per transaction for CA & AD bank closure.',
        icon: 'shield',
      },
      {
        num: '05',
        title: 'Recurring supplier schedules',
        text: 'Manage repeatable factory deposits, freight settlements, and staged milestone invoices cleanly.',
        icon: 'clock',
      },
      {
        num: '06',
        title: 'Multi-supplier & buyer ledger',
        text: 'Track every shipment invoice, UTR reference, and FX rate across dozens of overseas counterparties.',
        icon: 'layers',
      },
    ],
    useCasesHeading: 'Use cases',
    useCasesIntro:
      'Purpose-built for exporters of goods, raw-material importers, engineering manufacturers, and trading houses.',
    useCases: [
      {
        title: 'Pay overseas suppliers fast',
        text: 'Settle Gulf, Asian, and European factories on tighter timelines without intermediary SWIFT cuts.',
      },
      {
        title: 'Receive buyer payments locally',
        text: 'Collect via local USD, EUR, GBP, and AED details or named USD SWIFT so buyers never short-pay.',
      },
      {
        title: 'Protect PO trade margins',
        text: 'Lock exchange rates when quoting export contracts or locking future supplier payables.',
      },
      {
        title: 'Simplify EDPMS & CA audits',
        text: 'Access unified invoice matching, MT103 UETRs, Form A2, and downloadable e-FIRAs in one place.',
      },
    ],
    comparisonHeading: 'NixaFin vs Traditional SWIFT Trade Wires',
    comparisonColumns: { legacy: 'Traditional Bank SWIFT', nixafin: 'With NixaFin' },
    comparisonRows: [
      {
        feature: 'Settlement speed',
        legacy: '2–5 business days',
        nixafin: 'Under 2 hours on local rails',
      },
      {
        feature: 'Intermediary cuts',
        legacy: '$25–$45 lost per wire',
        nixafin: 'Zero hidden deductions · Net guaranteed',
      },
      {
        feature: 'FX pricing',
        legacy: '1.5–3% bank spread added silently',
        nixafin: 'Published rate locked 30 min upfront',
      },
      {
        feature: 'Compliance docs',
        legacy: 'Manual branch follow-up for e-FIRA',
        nixafin: 'Automated e-FIRA & Form A2 per receipt',
      },
    ],
    worksWith: [
      {
        title: 'Named USD SWIFT',
        text: 'Receive international USD trade wires in your exact company name with instant MT103 tracking.',
        to: '/solutions/named-usd-swift',
      },
      {
        title: 'Payin',
        text: 'Let overseas customers pay local USD, EUR, GBP, or AED invoice transfers with auto-reconciliation.',
        to: '/solutions/payin',
      },
      {
        title: 'Payout',
        text: 'Pay raw-material suppliers and freight partners over domestic rails across 30+ countries.',
        to: '/solutions/payout',
      },
      {
        title: 'Virtual Account',
        text: 'Assign unique virtual IBANs per overseas buyer to auto-match every incoming shipment payment.',
        to: '/solutions/virtual-account',
      },
    ],
    stories: [
      {
        tag: 'Case study · Textile Exports',
        date: 'Surat · Germany & UK Corridors',
        title: 'Ending €30+ short-payments on European textile export invoices',
        summary:
          'Switching German buyers from international wires to local EUR IBAN pay-ins meant 100% of every invoice value landed on time with automated e-FIRA generation.',
      },
      {
        tag: 'Case study · Engineering Procurement',
        date: 'Chennai · UAE & Singapore Suppliers',
        title: 'Saving 2–3 days per container release with direct local vendor payouts',
        summary:
          'Paying Gulf suppliers via UAEFTS rather than correspondent wires got shipping bills cleared the same afternoon.',
      },
    ],
  },
  {
    slug: 'luxury',
    name: 'Luxury',
    summary: 'High-value client collections and discreet, white-glove treasury settlement.',
    hero: {
      headline: 'Cross-border payments built for high-value commerce.',
      intro:
        'Your clients are global. Their payment experience should be too. NixaFin moves high-value transactions across currencies and borders with the speed, discretion, and regulatory precision luxury houses expect.',
      proofLine: 'Named entity accounts · White-glove FX desk · Transparent wholesale rates',
      previewTag: 'PRIVATE CLIENT & BESPOKE TREASURY',
      previewTitle: 'High-Value Settlements',
      previewBadge: 'Dedicated FX desk',
      rows: [
        {
          tag: 'SWIFT',
          label: 'Geneva Boutique Consignment',
          sub: 'Named USD SWIFT · MT103 settled same day',
          value: '+$3,20,000',
        },
        {
          tag: 'AED',
          label: 'Dubai Flagship Collector',
          sub: 'UAEFTS · Verified KYB clearance',
          value: '+AED 8,90,000',
        },
        {
          tag: 'GBP',
          label: 'Mayfair Private Acquisition',
          sub: 'Faster Payments · Full net landed',
          value: '+£1,85,000',
        },
        {
          tag: 'EUR',
          label: 'Milan Craft Atelier Settlement',
          sub: 'SEPA Instant · Rate locked',
          value: '€1,40,000',
        },
      ],
    },
    story: {
      title: 'Why luxury is different',
      paragraphs: [
        'High-value transactions carry requirements standard retail processors were never built to handle. Large ticket sizes stall on arbitrary card limits, multi-jurisdiction clients expect to pay in their home currency, and clumsy wire instructions erode the bespoke purchase experience.',
        'Failed cards and multi-day SWIFT delays don’t belong beside fine jewellery, art, or private acquisitions.',
      ],
      highlight:
        'NixaFin’s direct banking and named SWIFT network settles large cross-border transfers with institutional FX clarity, dedicated relationship managers, and streamlined compliance.',
    },
    stat: {
      label: 'Dedicated institutional execution',
      value: '$0 cut',
      sub: 'zero silent intermediary fees on published quotes',
      body: 'Every high-value transfer is supported by GIFT City & local banking compliance, pre-verified documentation, and named beneficiary details so six-figure receipts clear smoothly without surprise wire deductions.',
    },
    capabilitiesHeading: 'Capabilities',
    capabilities: [
      {
        num: '01',
        title: 'High-value transfer limits',
        text: 'Settle five- and six-figure commercial and private-client invoices cleanly without retail card caps.',
        icon: 'landmark',
      },
      {
        num: '02',
        title: 'Multi-currency client acceptance',
        text: 'Buyers pay locally in USD, EUR, GBP, AED, or SGD while you hold or settle cleanly in INR.',
        icon: 'globe',
      },
      {
        num: '03',
        title: 'Named USD SWIFT accounts',
        text: 'Clients wire directly to an account titled in your exact house or gallery legal name.',
        icon: 'layers',
      },
      {
        num: '04',
        title: 'Wholesale FX transparency',
        text: 'Access tight dealer FX pricing locked upfront via dashboard or directly with our treasury desk.',
        icon: 'lock',
      },
      {
        num: '05',
        title: 'Enhanced compliance built in',
        text: 'Structured KYB, provenance-ready transaction packs, MT103 UETRs, and instant e-FIRA files.',
        icon: 'shield',
      },
      {
        num: '06',
        title: 'Discreet white-glove support',
        text: 'Direct WhatsApp and phone coordination with senior FX specialists from quote through settlement.',
        icon: 'send',
      },
    ],
    useCasesHeading: 'Use cases',
    useCasesIntro:
      'Trusted for high-value cross-border settlements where timing, legal naming, and discrete support matter.',
    useCases: [
      {
        title: 'Fine jewellery & gems',
        text: 'Settle international wholesale consignments and private collector commissions across Dubai, Antwerp, Geneva, and US buyers.',
      },
      {
        title: 'Art & auctions',
        text: 'Enable overseas collectors and auction galleries to settle high-ticket invoices locally or by named USD SWIFT.',
      },
      {
        title: 'Luxury retail & bespoke ateliers',
        text: 'Accept multi-currency deposits and pay European or Gulf artisans promptly with locked FX margins.',
      },
      {
        title: 'Real estate & premium assets',
        text: 'Handle cross-border reservation deposits and closing milestones with full compliance audit trails.',
      },
      {
        title: 'Private client concierge',
        text: 'Coordinate urgent multi-currency disbursements across 30+ countries with dedicated desk backing.',
      },
    ],
    worksWith: [
      {
        title: 'Named USD SWIFT',
        text: 'Give international buyers and auction houses dedicated USD SWIFT accounts in your legal house name.',
        to: '/solutions/named-usd-swift',
      },
      {
        title: 'Payin',
        text: 'Provide clean domestic wire or local rail payment instructions tailored to each client currency.',
        to: '/solutions/payin',
      },
      {
        title: 'E-Wallets',
        text: 'Hold USD, EUR, GBP, and AED client receipts and settle artisan or partner bills directly.',
        to: '/solutions/e-wallets',
      },
      {
        title: 'Virtual Account',
        text: 'Provision bespoke virtual client accounts per transaction or boutique showroom.',
        to: '/solutions/virtual-account',
      },
    ],
    stories: [
      {
        tag: 'Case study · Fine Jewellery Exports',
        date: 'Mumbai · Geneva & Dubai Corridors',
        title: 'Settling $300k+ international boutique consignments on the same day',
        summary:
          'Named USD SWIFT accounts paired with bank verification letters passed strict Swiss buyer compliance checks immediately, with full invoice value credited without deductions.',
      },
      {
        tag: 'Case study · Luxury Interior & Design',
        date: 'New Delhi · Milan & London Studios',
        title: 'Coordinating multi-currency artisan retainers across Europe and the Gulf',
        summary:
          'Holding EUR and AED balances eliminated double conversion losses across bespoke architectural commission milestones.',
      },
    ],
  },
];

export function getCompanySectorBySlug(slug?: string): CompanySector | undefined {
  return COMPANY_SECTORS.find((s) => s.slug === slug);
}
