import type { FaqItem } from "@/components/faq-accordion";
import { type Country, regionPricing } from "@/data/countries";

export type Direction = "send" | "receive";

/** "Bank account or M-Pesa" → "bank account or M-Pesa"; leaves "IBAN", "CLABE" alone. */
const lowerFirst = (s: string) =>
  /^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;

/** Corridor-specific copy, built from the country data. */
export function corridorContent(c: Country, direction: Direction) {
  const pricing = regionPricing[c.region];
  const send = direction === "send";

  const fees = [
    {
      label: "Transfer fee",
      send: `${pricing.sendFee.toFixed(2)}% of amount`,
      receive: `${pricing.receiveFee.toFixed(2)}% of amount`,
    },
    {
      label: "FX margin over mid-market",
      send: `${pricing.margin.toFixed(2)}%`,
      receive: `${pricing.margin.toFixed(2)}%`,
    },
    {
      label: "Minimum fee",
      send: "INR 421 (about $5)",
      receive: `${c.currency} equivalent of $5`,
    },
    {
      label: "Correspondent or intermediary charges",
      send: "None",
      receive: "None",
    },
    {
      label: "Settlement time",
      send: `${c.settlement} via ${c.rail}`,
      receive: "Same day to your INR account",
    },
    {
      label: "Limit per transfer",
      send: `Up to ${pricing.limit}`,
      receive: "No upper limit for export receipts",
    },
  ];

  const flow = send
    ? [
      {
        title: "Your business",
        text: "Pays INR from your Indian bank account",
        tone: "plain",
      },
      {
        title: "NixaFin, GIFT City",
        text: `Locks the rate, screens and converts to ${c.currency}`,
        tone: "brand",
      },
      {
        title: "Licensed partner",
        text: `Regulated payout partner in ${c.name}`,
        tone: "plain",
      },
      {
        title: "Your recipient",
        text: `Paid in ${c.currency} via ${c.rail}`,
        tone: "accent",
      },
    ]
    : [
      {
        title: "Your customer",
        text: `Pays ${c.currency} locally via ${c.rail}`,
        tone: "accent",
      },
      {
        title: "Collection account",
        text: `Local ${c.currency} details held with our partner`,
        tone: "plain",
      },
      {
        title: "NixaFin, GIFT City",
        text: "Matches the invoice and converts at your locked rate",
        tone: "brand",
      },
      {
        title: "Your business",
        text: "Receives INR with an e-FIRA",
        tone: "plain",
      },
    ];

  const steps = send
    ? [
      {
        title: "Get a quote",
        text:
          `Choose how much you’re sending to ${c.name}. Your quote shows the fee, the exchange rate and the amount received.`,
        time: "2 minutes",
      },
      {
        title: "Add your recipient",
        text: `Their ${
          lowerFirst(c.payoutMethod)
        } and their full name. We check the name before the money moves.`,
        time: "3 minutes",
      },
      {
        title: "Confirm and pay",
        text: "Review your quote, then pay.",
        time: "Rate held 30 min",
      },
      {
        title: "Compliance check",
        text:
          "We verify identity and screen against sanctions lists on every transfer.",
        time: "Usually minutes",
      },
      {
        title: `Paid out in ${c.name}`,
        text:
          `Our licensed partner pays your recipient in ${c.currency} over ${c.rail}. You receive a confirmation.`,
        time: `Typically ${c.settlement.toLowerCase()}`,
      },
    ]
    : [
      {
        title: "Get local collection details",
        text:
          `We issue ${c.currency} account details your customers in ${c.name} can pay like a domestic transfer.`,
        time: "Within 24 hours",
      },
      {
        title: "Share them on your invoice",
        text:
          `Your customer pays in ${c.currency} via ${c.rail}, with no international wire fees on their side.`,
        time: "Your customer’s timing",
      },
      {
        title: "Funds arrive and are matched",
        text:
          "We match the payment to your invoice and notify you on email and WhatsApp.",
        time: c.settlement,
      },
      {
        title: "Convert at your locked rate",
        text:
          `Convert immediately or hold ${c.currency} and convert when you choose.`,
        time: "Instant",
      },
      {
        title: "INR to your bank, with e-FIRA",
        text:
          "INR lands in your Indian account and we issue an e-FIRA for your export records.",
        time: "Same day",
      },
    ];

  const documents = send
    ? [
      "Invoice, contract or proforma for the payment",
      `Recipient’s ${
        lowerFirst(c.payoutMethod)
      } and their full name. We check the name before the money moves.`,
      "Purpose of payment code (for example S0802 for software services)",
      "Form A2 declaration, generated for you in the dashboard",
    ]
    : [
      `Export invoice or service agreement with the ${c.name} customer`,
      "Shipping bill for goods exports",
      "Your Indian bank account for INR settlement",
      "Business KYC completed once on NixaFin",
    ];

  const faqs: FaqItem[] = [
    {
      question: "How long does it take?",
      answer:
        `Typically ${c.settlement.toLowerCase()}. It depends on the receiving bank and our checks. Your quote shows an estimate.`,
    },
    {
      question: "What does it cost?",
      answer:
        "Your quote shows the fee and the exchange rate before you confirm.",
    },
    {
      question: `Can I receive payments from customers in ${c.name}?`,
      answer:
        `Yes. We issue local ${c.currency} collection details. Your customers pay locally and you receive INR in your bank with an e-FIRA.`,
    },
    {
      question: "What can my recipient be paid into?",
      answer:
        `${c.payoutMethod}. We confirm the recipient’s name before the money moves.`,
    },
  ];

  return { pricing, fees, flow, steps, documents, faqs };
}
