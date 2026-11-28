import type { LucideIcon } from "lucide-react";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Code,
  Lock,
  Wallet,
} from "lucide-react";

export interface Solution {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Tailwind classes for the icon tile. */
  tone: { tile: string; icon: string };
  summary: string;
  headline: string;
  intro: string;
  preview: {
    title: string;
    badge: string;
    total: string;
    rows: { tag: string; label: string; sub: string; value: string }[];
  };
  audience: string[];
  steps: { title: string; text: string }[];
  features: { title: string; text: string }[];
  quote: { text: string; name: string; role: string };
  price: string;
  priceNote: string;
}

export const solutions: Solution[] = [
  {
    slug: "global-collections",
    name: "Global Collections",
    icon: ArrowDownToLine,
    tone: { tile: "bg-indigo-tint", icon: "text-indigo" },
    summary: "Receive payments from customers abroad, in 30 countries.",
    headline: "Get paid from abroad like a local business",
    intro:
      "Give overseas customers local account details in their currency. They pay like a domestic transfer; you receive INR at a locked rate with an e-FIRA for every receipt.",
    preview: {
      title: "Incoming payments",
      badge: "This week",
      total: "₹ 38,42,610",
      rows: [
        {
          tag: "USD",
          label: "Globex Inc",
          sub: "Invoice 1042 matched",
          value: "+$12,500",
        },
        {
          tag: "EUR",
          label: "Müller GmbH",
          sub: "Converted at 91.84",
          value: "+€8,200",
        },
        {
          tag: "GBP",
          label: "Northwind Ltd",
          sub: "e-FIRA issued",
          value: "+£4,750",
        },
        {
          tag: "AED",
          label: "Al Noor Trading",
          sub: "Awaiting invoice",
          value: "+AED 18,000",
        },
      ],
    },
    audience: [
      "Exporters of goods",
      "IT and SaaS companies",
      "Agencies and freelancers",
      "Marketplaces selling abroad",
    ],
    steps: [
      {
        title: "Get local details",
        text:
          "We issue USD, EUR, GBP, AED and other collection details for your business.",
      },
      {
        title: "Add them to invoices",
        text:
          "Your customers pay locally, with no international wire fees on their side.",
      },
      {
        title: "We match and notify",
        text:
          "Each payment is matched to its invoice and you are notified on email and WhatsApp.",
      },
      {
        title: "Receive INR",
        text:
          "Convert at a locked rate and get INR in your bank with an e-FIRA.",
      },
    ],
    features: [
      {
        title: "Local details in 10+ currencies",
        text:
          "Customers see a familiar account format, so fewer payments bounce or get delayed.",
      },
      {
        title: "Automatic e-FIRA",
        text:
          "Every receipt comes with the paperwork your CA and bank need for export compliance.",
      },
      {
        title: "Invoice matching",
        text:
          "Payments are reconciled to invoices, so you always know who has paid.",
      },
      {
        title: "Hold or convert",
        text:
          "Keep foreign currency for future payouts or convert to INR when the rate suits you.",
      },
    ],
    quote: {
      text:
        "Buyers stopped short-paying our invoices the week we switched. What they send is what we receive.",
      name: "Riya Patel",
      role: "Finance lead, textile exporter, Surat",
    },
    price: "From 0.25%",
    priceNote:
      "Per receipt, plus a published FX margin. No account opening or monthly fees.",
  },
  {
    slug: "global-payouts",
    name: "Global Payouts",
    icon: ArrowUpFromLine,
    tone: { tile: "bg-purple-tint", icon: "text-purple-deep" },
    summary:
      "Pay suppliers, staff and contractors abroad over local payout rails.",
    headline: "Pay suppliers, staff and contractors abroad",
    intro:
      "Your recipient is paid in their own currency over a local payout rail. See your quote, with the fee, the exchange rate and the amount received, before you confirm.",
    preview: {
      title: "Outgoing payouts",
      badge: "Today",
      total: "₹ 21,08,400",
      rows: [
        {
          tag: "KES",
          label: "Wanjiru Studio",
          sub: "Paid to M-Pesa",
          value: "KES 210,000",
        },
        {
          tag: "SGD",
          label: "Lumen Pte Ltd",
          sub: "Settled via FAST",
          value: "SGD 6,400",
        },
        {
          tag: "GBP",
          label: "Hart Design",
          sub: "In transit, 18 min",
          value: "£2,900",
        },
        {
          tag: "USD",
          label: "Cloudwave LLC",
          sub: "Rate locked",
          value: "$9,800",
        },
      ],
    },
    audience: [
      "Importers paying suppliers",
      "Companies with overseas contractors",
      "Travel and education businesses",
      "Media and ad buyers",
    ],
    steps: [
      {
        title: "Get a quote",
        text:
          "Choose where you’re sending and how much. Your fee and rate are shown before you confirm.",
      },
      {
        title: "Add your recipient",
        text:
          "Bank account, IBAN or mobile wallet, plus the invoice for the payment.",
      },
      {
        title: "Confirm and pay",
        text: "Review your quote, then pay.",
      },
      {
        title: "Paid out locally",
        text:
          "Our licensed partner pays your recipient and you get a payment advice.",
      },
    ],
    features: [
      {
        title: "Local rails in 30 countries",
        text:
          "SEPA, Faster Payments, FAST, M-Pesa, PIX and more, instead of slow SWIFT chains.",
      },
      {
        title: "A quote before every transfer",
        text:
          "See the fee, the exchange rate and the amount your recipient gets before you confirm.",
      },
      {
        title: "Tracking for every payout",
        text:
          "Share a tracking link so your supplier knows exactly when money arrives.",
      },
      {
        title: "Form A2 done for you",
        text:
          "Purpose codes and declarations are generated from the invoice you upload.",
      },
    ],
    quote: {
      text:
        "We pay contractors in Kenya and Nigeria every Friday. It lands the same day, every time.",
      name: "Arjun Kulkarni",
      role: "Co-founder, design agency, Pune",
    },
    price: "From 0.40%",
    priceNote: "Per payout, plus a published FX margin. Minimum fee about $5.",
  },
  {
    slug: "multi-currency-accounts",
    name: "Multi-currency Accounts",
    icon: Wallet,
    tone: { tile: "bg-sky-50", icon: "text-sky-700" },
    summary:
      "Hold USD, EUR, GBP, AED and more in one place, and convert when the rate is right for you.",
    headline: "One account, every currency you trade in",
    intro:
      "Hold balances in the currencies you earn and spend. Pay suppliers from them directly, or convert to INR when it suits your cash flow.",
    preview: {
      title: "Balances",
      badge: "4 currencies",
      total: "$ 74,315.20",
      rows: [
        {
          tag: "USD",
          label: "US dollar",
          sub: "Routing 026 073 150",
          value: "$48,250.00",
        },
        {
          tag: "EUR",
          label: "Euro",
          sub: "IBAN DE89 •••• 3000",
          value: "€12,840.00",
        },
        {
          tag: "GBP",
          label: "Pound sterling",
          sub: "Sort code 04-00-75",
          value: "£6,120.00",
        },
        {
          tag: "AED",
          label: "UAE dirham",
          sub: "IBAN AE07 •••• 1182",
          value: "AED 9,400",
        },
      ],
    },
    audience: [
      "Businesses earning in several currencies",
      "Companies with foreign costs",
      "Startups with global customers",
      "Trading houses",
    ],
    steps: [
      {
        title: "Open your account",
        text: "Complete business KYC once and choose the currencies you need.",
      },
      {
        title: "Receive into balances",
        text: "Customer payments land in the matching currency balance.",
      },
      {
        title: "Pay from balances",
        text: "Pay suppliers in the same currency with no conversion at all.",
      },
      {
        title: "Convert on your terms",
        text: "Move to INR at a locked rate whenever you choose.",
      },
    ],
    features: [
      {
        title: "Named account details",
        text:
          "Details in your business name, so customers see who they are paying.",
      },
      {
        title: "No double conversion",
        text: "Earn in USD and pay in USD without going through INR twice.",
      },
      {
        title: "Rate alerts",
        text: "Get a WhatsApp alert when a currency reaches the rate you want.",
      },
      {
        title: "Statements for your CA",
        text: "Monthly statements per currency, ready for your accounts.",
      },
    ],
    quote: {
      text:
        "We earn in dollars and pay our cloud bills in dollars. Not converting twice saves real money every month.",
      name: "Sameer Mehta",
      role: "CFO, SaaS company, Bengaluru",
    },
    price: "No monthly fee",
    priceNote: "You pay only when you receive, convert or pay out.",
  },
  {
    slug: "fx-rate-lock",
    name: "FX and Rate Locking",
    icon: Lock,
    tone: { tile: "bg-amber-50", icon: "text-amber-700" },
    summary:
      "Lock the rate on a quote, or for future invoices, so currency swings don’t eat your margin.",
    headline: "Lock your rate, protect your margin",
    intro:
      "Fix the exchange rate when you quote or invoice, so the money you planned for is the money you get, however the market moves.",
    preview: {
      title: "Rate locks",
      badge: "3 active",
      total: "1 USD = 84.21 INR",
      rows: [
        {
          tag: "USD",
          label: "Invoice 1042",
          sub: "Locked until 30 Nov",
          value: "84.21",
        },
        {
          tag: "EUR",
          label: "Order 77 deposit",
          sub: "Locked until 15 Dec",
          value: "91.84",
        },
        {
          tag: "GBP",
          label: "Q1 retainer",
          sub: "Locked until 31 Jan",
          value: "106.40",
        },
        {
          tag: "AED",
          label: "Supplier batch",
          sub: "Expires in 22 min",
          value: "22.93",
        },
      ],
    },
    audience: [
      "Exporters quoting in foreign currency",
      "Importers with future bills",
      "Businesses with thin margins",
      "Finance teams planning cash flow",
    ],
    steps: [
      {
        title: "Pick the amount and date",
        text: "Tell us the currency, amount and when the money will move.",
      },
      {
        title: "Get a locked rate",
        text:
          "We quote a fixed rate for that date, with the cost shown upfront.",
      },
      {
        title: "Confirm",
        text:
          "Accept the lock in the dashboard or on WhatsApp with your relationship manager.",
      },
      {
        title: "Settle at that rate",
        text: "When funds move, you get exactly the rate you locked.",
      },
    ],
    features: [
      {
        title: "30-minute spot locks",
        text:
          "Every quote holds while you fund the transfer, at no extra cost.",
      },
      {
        title: "Future-dated locks",
        text: "Fix rates up to 6 months ahead for known invoices and bills.",
      },
      {
        title: "Transparent cost",
        text:
          "You see the margin on every lock, so you can compare with your bank.",
      },
      {
        title: "Named FX desk",
        text:
          "Talk to a real dealer about timing and size on large conversions.",
      },
    ],
    quote: {
      text:
        "Locking the rate when we quote has stopped currency moves wiping out our margin on big orders.",
      name: "Kavya Iyer",
      role: "Director, engineering exports, Chennai",
    },
    price: "From 0.20%",
    priceNote:
      "FX margin over mid-market, published on every quote. Future locks priced per request.",
  },
  {
    slug: "bulk-api-payouts",
    name: "Bulk and API Payouts",
    icon: Code,
    tone: { tile: "bg-emerald-50", icon: "text-emerald-700" },
    summary:
      "Pay hundreds of people abroad from one file, or automate payouts from your own platform.",
    headline: "Hundreds of payouts, one upload",
    intro:
      "Upload a CSV or connect our API to pay sellers, creators or contractors across 30 countries in one batch, with status for every line.",
    preview: {
      title: "Batch #2026-11-14",
      badge: "248 payouts",
      total: "₹ 1,84,20,000",
      rows: [
        {
          tag: "API",
          label: "POST /v1/payouts/batch",
          sub: "Accepted",
          value: "202",
        },
        { tag: "OK", label: "241 paid", sub: "12 countries", value: "97%" },
        {
          tag: "…",
          label: "5 in transit",
          sub: "ETA under 1 hour",
          value: "2%",
        },
        { tag: "!", label: "2 need review", sub: "Name mismatch", value: "1%" },
      ],
    },
    audience: [
      "Marketplaces paying sellers",
      "Creator and gig platforms",
      "BPOs with global teams",
      "Fintechs adding cross-border",
    ],
    steps: [
      {
        title: "Upload or call the API",
        text:
          "Send a CSV in the dashboard or a single batch request from your system.",
      },
      {
        title: "Validate every line",
        text: "We check account formats and names before anything is paid.",
      },
      {
        title: "Fund once",
        text: "One INR transfer covers the whole batch at a locked rate.",
      },
      {
        title: "Track per payout",
        text: "Webhooks and a live report show the status of each line.",
      },
    ],
    features: [
      {
        title: "REST API and webhooks",
        text:
          "Sandbox keys in minutes, with SDKs for Node.js, Python and Java.",
      },
      {
        title: "Pre-payout validation",
        text: "Catch wrong IBANs and name mismatches before money moves.",
      },
      {
        title: "Approvals",
        text: "Maker-checker controls so large batches need a second sign-off.",
      },
      {
        title: "Reconciliation reports",
        text: "Export results per line for your finance and support teams.",
      },
    ],
    quote: {
      text:
        "We moved 4,000 monthly seller payouts to one API call and cut failed payments almost to zero.",
      name: "Neha Batra",
      role: "Head of payments, B2B marketplace, Gurugram",
    },
    price: "Volume based",
    priceNote:
      "Per-payout pricing that steps down with monthly volume. Talk to us for a quote.",
  },
];

export const getSolution = (slug: string | undefined) =>
  solutions.find((s) => s.slug === slug);
