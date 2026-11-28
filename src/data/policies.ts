export interface Policy {
  slug: string;
  title: string;
  updated: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

/** Placeholder policy text. Replace with legally reviewed copy before launch. */
export const policies: Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    updated: "1 November 2026",
    summary:
      "We collect only what we need to verify your business, move your money safely and meet our regulatory duties. We never sell your data.",
    sections: [
      {
        heading: "What we collect",
        body:
          "Business details, director identity documents, bank account details, transaction records, and contact details you share with us. On our website we also collect basic usage data such as pages visited and device type.",
      },
      {
        heading: "Why we use it",
        body:
          "To verify your identity and business (KYC), process transfers, screen for fraud and sanctions, issue compliance documents such as e-FIRA, and support you when you contact us.",
      },
      {
        heading: "Who we share it with",
        body:
          "Licensed banking and payment partners that process your transfers, identity verification providers, and regulators or law enforcement when the law requires it. Each partner is bound by confidentiality obligations.",
      },
      {
        heading: "How long we keep it",
        body:
          "Transaction and KYC records are kept for the period required under Indian anti-money laundering rules, currently at least five years after the relationship ends.",
      },
      {
        heading: "Your choices",
        body:
          "You can ask to see, correct or delete your personal data, subject to records we must keep by law. Write to us and we will respond within 30 days.",
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and conditions",
    updated: "1 November 2026",
    summary:
      "These terms govern your use of Nixafin’s cross-border payment services. By opening an account you agree to them.",
    sections: [
      {
        heading: "Our services",
        body:
          "Nixafin arranges cross-border collections, payouts and currency conversion through licensed partner institutions. We are not a bank and do not accept deposits.",
      },
      {
        heading: "Eligibility",
        body:
          "Services are available to businesses registered in India that complete our verification process. We may decline or close accounts where required by law or risk policy.",
      },
      {
        heading: "Quotes and rates",
        body:
          "Rates are locked for the period shown on your quote. If funds arrive after a quote expires, a new rate applies and we will show it before the transfer proceeds.",
      },
      {
        heading: "Your responsibilities",
        body:
          "You must give accurate recipient details and supporting documents, and use the service only for lawful business purposes declared to us.",
      },
      {
        heading: "Liability",
        body:
          "We are responsible for transfers we process correctly on your instructions. We are not liable for delays caused by incorrect details, partner holidays, or events outside our reasonable control.",
      },
    ],
  },
  {
    slug: "onboarding-policy",
    title: "On-boarding policy",
    updated: "1 November 2026",
    summary:
      "How we verify businesses before they can send or receive money, and what we need from you.",
    sections: [
      {
        heading: "Who can on-board",
        body:
          "Private and public limited companies, LLPs, partnerships and sole proprietors registered in India, operating in permitted business categories.",
      },
      {
        heading: "Documents we ask for",
        body:
          "Certificate of incorporation, company PAN and GST, constitution documents, a recent bank statement, beneficial ownership declaration, and identity and address proof for each director or partner.",
      },
      {
        heading: "Review process",
        body:
          "Our compliance team reviews every application manually. Most reviews finish within 24 hours; we may ask for more information on complex structures.",
      },
      {
        heading: "Restricted businesses",
        body:
          "We do not on-board businesses involved in gambling, crypto exchange, arms, adult content, or any activity prohibited by RBI or IFSCA rules.",
      },
      {
        heading: "Ongoing checks",
        body:
          "We periodically refresh KYC and monitor transactions. Accounts may be paused while we complete a review.",
      },
    ],
  },
  {
    slug: "refund-policy",
    title: "Refund policy",
    updated: "1 November 2026",
    summary:
      "When a transfer can’t be completed, your money comes back to you in full. Here is how and when.",
    sections: [
      {
        heading: "Failed or rejected transfers",
        body:
          "If a partner bank rejects a payout, for example because of incorrect beneficiary details, we return the full amount to your account, including our fee.",
      },
      {
        heading: "Cancelling a transfer",
        body:
          "You can cancel a transfer free of charge until it has been sent to the payout partner. After that, cancellation depends on the recipient bank and may not be possible.",
      },
      {
        heading: "Currency differences",
        body:
          "If a returned payment has already been converted, it is converted back at the prevailing rate. We absorb any loss where the failure was our error.",
      },
      {
        heading: "Timelines",
        body:
          "Refunds to your Indian bank account are usually completed within 3 to 7 working days of the return reaching us.",
      },
      {
        heading: "How to request",
        body:
          "Contact our support team with the transfer reference. We confirm receipt within one business day.",
      },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie policy",
    updated: "1 November 2026",
    summary:
      "Our website uses a small number of cookies to work properly and to understand how it is used.",
    sections: [
      {
        heading: "Essential cookies",
        body:
          "Needed for security and remembering your preferences. These cannot be turned off.",
      },
      {
        heading: "Analytics cookies",
        body:
          "Help us see which pages are useful and where people get stuck. Data is aggregated and not used to identify you.",
      },
      {
        heading: "Marketing cookies",
        body:
          "We only set these with your consent, to measure the performance of our campaigns.",
      },
      {
        heading: "Managing cookies",
        body:
          "You can block or delete cookies at any time in your browser settings.",
      },
    ],
  },
];

export const getPolicy = (slug: string | undefined) =>
  policies.find((p) => p.slug === slug);
