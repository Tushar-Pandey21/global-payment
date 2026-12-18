export const CONTACT = {
  phoneDisplay: '+91 88663 75633',
  phoneHref: 'tel:+918866375633',
  whatsappHref: 'https://wa.me/918866375633',
  email: 'sales@nixafin.ai',
  emailHref: 'mailto:sales@nixafin.ai',
  linkedinHref: 'https://www.linkedin.com/company/nixafinai/',
  linkedinHandle: 'linkedin.com/company/nixafinai',
  grievance: {
    officer: 'Grievance Redressal Officer — NixaFin Compliance Desk',
    email: 'grievance@nixafin.ai',
    emailHref: 'mailto:grievance@nixafin.ai',
    acknowledgement: 'Within 1 business day',
    resolution: 'Within 7–15 business days (complex partner escalations up to 30 days)',
  },
  hours: 'Monday to Saturday, 9:00 to 21:00 IST',
  offices: [
    {
      city: 'GIFT City, Gandhinagar',
      entity: 'Nixafin Global Payments IFSC Private Limited',
      address: 'Unit A-140, Shilp Incubation, GIFT SEZ, Gandhinagar, Gujarat 382050',
    },
    {
      city: 'Vadodara',
      entity: 'Nixasoft Fintech Private Limited',
      address: 'Offices 19–21, Shree Siddheshwar Plaza, Waghodia Road, Vadodara, Gujarat 390025',
    },
  ],
};

export const CERTIFICATIONS = ['FIU-IND', 'IAMAI', 'GIFT City IFSC'];

export const LICENSED_PARTNERS = [
  'Aster Bank',
  'Meridian FX',
  'Harbor Trust',
  'Savanna Pay',
  'Northgate EMI',
  'Orient Clearing',
];

export const PILLARS = [
  {
    title: 'Different banks',
    text: 'Pay into your recipient’s bank account in any of the 30 countries we cover.',
  },
  {
    title: 'Different currencies',
    text: 'Rupee, dollar, euro, pound, dirham and more, at a locked rate.',
  },
  {
    title: 'Different rails',
    text: 'UPI, SWIFT, local transfers, cards and wallets, on one route.',
  },
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Get a quote',
    text: 'Choose where you’re sending and how much.',
    badge: 'Fee and rate shown upfront',
  },
  {
    step: 2,
    title: 'Verify once',
    text: 'We check your identity or business documents.',
    badge: 'Requirements vary by country',
  },
  {
    step: 3,
    title: 'Confirm and pay',
    text: 'Review your quote, then pay.',
    badge: 'Review before you pay',
  },
  {
    step: 4,
    title: 'They get paid',
    text: 'The money goes to the recipient’s account.',
    badge: 'Typical times vary by country',
  },
];

export const TESTIMONIALS: {
  quote: string;
  name: string;
  role: string;
  initials: string;
  company: string;
}[] = [];

export const HOME_FAQS = [
  {
    question: 'Which countries and currencies are live?',
    answer:
      'We operate live settlement across 10 major currencies — USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF and AED — plus BTN and INR collection and payout through our banking partners. Other corridors on our countries page are available on request or coming soon.',
  },
  {
    question: 'How long does a transfer take?',
    answer:
      'Indicative settlement is T+0* on cleared funds when complete supporting documents are submitted before the 1:30 PM IST conversion cut-off (with INR credit typically by 3:30 PM IST). Timelines vary by corridor, receiving bank, and compliance checks.',
  },
  {
    question: 'What does it cost?',
    answer:
      'Pricing depends on corridor and volume. Your quote shows the fee, the all-in exchange rate, and the amount that lands before you confirm.',
  },
  {
    question: 'What do I need to get started?',
    answer:
      'Businesses and regulated institutions complete KYB onboarding — company registration, PAN/GST, constitution documents, beneficial ownership declaration, director IDs, and supporting trade or invoice documents per payment.',
  },
  {
    question: 'How long is my rate locked?',
    answer:
      'Quoted rates apply within the validity window shown on your quote, subject to cleared funds arriving before the daily conversion cut-off.',
  },
  {
    question: 'Who provides the service?',
    answer: 'NixaFin services are provided through licensed partners, including an IFSCA-authorised provider and its banking partners.',
  },
  {
    question: 'What if something goes wrong or I need a refund?',
    answer:
      'If a transfer can’t be completed, the full amount is returned to your account. Our refund policy sets out timelines for each case.',
  },
];

export const INDUSTRY_CARDS = [
  {
    title: 'Exporters of Goods',
    subtitle: 'Trade collections with e-FIRA & e-BRC / e-VRC support',
    photo: '/photos/india-2.jpg',
    to: '/solutions/virtual-account',
  },
  {
    title: 'IT & SaaS Companies',
    subtitle: 'Multi-currency settlement account in your company name',
    photo: '/photos/uae-2.jpg',
    to: '/solutions/virtual-account',
  },
  {
    title: 'Importers & Suppliers',
    subtitle: 'Collect INR, pay out abroad at one all-in quoted rate',
    photo: '/photos/uae-1.jpg',
    to: '/solutions/payout',
  },
  {
    title: 'Agencies & Contractors',
    subtitle: 'B2B cross-border payouts across live currencies',
    photo: '/photos/kenya-1.jpg',
    to: '/solutions/payout',
  },
  {
    title: 'B2B Marketplaces',
    subtitle: 'Structured collections and payouts (API access on request)',
    photo: '/photos/philippines-1.jpg',
    to: '/solutions/payin',
  },
  {
    title: 'Trading Houses',
    subtitle: 'All-in quoted FX conversion with T+0* cleared settlement',
    photo: '/photos/saudi-arabia-1.jpg',
    to: '/solutions/virtual-account',
  },
];

export const COMPLIANCE_CARDS = [
  {
    country: 'India',
    flag: 'in',
    authority: 'GIFT City IFSC · FIU-IND',
    rail: 'INR collection & payout via banking partner',
    photo: '/photos/india-1.jpg',
    to: '/countries',
  },
  {
    country: 'UAE',
    flag: 'ae',
    authority: 'Live corridor · AED',
    rail: 'T+0* on cleared funds & documents',
    photo: '/photos/uae-1.jpg',
    to: '/countries/united-arab-emirates',
  },
  {
    country: 'Saudi Arabia',
    flag: 'sa',
    authority: 'SARIE corridor',
    rail: 'On request · Coming soon',
    photo: '/photos/saudi-arabia-1.jpg',
    to: '/countries/saudi-arabia',
  },
  {
    country: 'Qatar',
    flag: 'qa',
    authority: 'QPS corridor',
    rail: 'On request · Coming soon',
    photo: '/photos/qatar-1.jpg',
    to: '/countries/qatar',
  },
  {
    country: 'Kenya',
    flag: 'ke',
    authority: 'M-Pesa & PesaLink',
    rail: 'Coming soon',
    photo: '/photos/kenya-1.jpg',
    to: '/countries/kenya',
  },
  {
    country: 'Philippines',
    flag: 'ph',
    authority: 'InstaPay corridor',
    rail: 'Coming soon',
    photo: '/photos/philippines-1.jpg',
    to: '/countries/philippines',
  },
];

export interface Policy {
  slug: string;
  title: string;
  updated: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export const POLICIES: Policy[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy policy',
    updated: '1 November 2026',
    summary:
      'We collect only what we need to verify your business, move your money safely and meet our regulatory duties. We never sell your data.',
    sections: [
      {
        heading: 'What we collect',
        body: 'Business details, director identity documents, bank account details, transaction records, and contact details you share with us. On our website we also collect basic usage data such as pages visited and device type.',
      },
      {
        heading: 'Why we use it',
        body: 'To verify your identity and business (KYC), process transfers, screen for fraud and sanctions, issue compliance documents such as e-FIRA, and support you when you contact us.',
      },
      {
        heading: 'Who we share it with',
        body: 'Licensed banking and payment partners that process your transfers, identity verification providers, and regulators or law enforcement when the law requires it. Each partner is bound by confidentiality obligations.',
      },
      {
        heading: 'How long we keep it',
        body: 'Transaction and KYC records are kept for the period required under Indian anti-money laundering rules, currently at least five years after the relationship ends.',
      },
      {
        heading: 'Your choices',
        body: 'You can ask to see, correct or delete your personal data, subject to records we must keep by law. Write to us and we will respond within 30 days.',
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms and conditions',
    updated: '1 November 2026',
    summary:
      'These terms govern your use of Nixafin’s cross-border payment services. By opening an account you agree to them.',
    sections: [
      {
        heading: 'Our services',
        body: 'Nixafin arranges cross-border collections, payouts and currency conversion through licensed partner institutions. We are not a bank and do not accept deposits.',
      },
      {
        heading: 'Eligibility',
        body: 'Services are available to businesses registered in India that complete our verification process. We may decline or close accounts where required by law or risk policy.',
      },
      {
        heading: 'Quotes and rates',
        body: 'Rates are locked for the period shown on your quote. If funds arrive after a quote expires, a new rate applies and we will show it before the transfer proceeds.',
      },
      {
        heading: 'Your responsibilities',
        body: 'You must give accurate recipient details and supporting documents, and use the service only for lawful business purposes declared to us.',
      },
      {
        heading: 'Liability',
        body: 'We are responsible for transfers we process correctly on your instructions. We are not liable for delays caused by incorrect details, partner holidays, or events outside our reasonable control.',
      },
    ],
  },
  {
    slug: 'onboarding-policy',
    title: 'On-boarding policy',
    updated: '1 November 2026',
    summary:
      'How we verify businesses before they can send or receive money, and what we need from you.',
    sections: [
      {
        heading: 'Who can on-board',
        body: 'Private and public limited companies, LLPs, partnerships and sole proprietors registered in India, operating in permitted business categories.',
      },
      {
        heading: 'Documents we ask for',
        body: 'Certificate of incorporation, company PAN and GST, constitution documents, a recent bank statement, beneficial ownership declaration, and identity and address proof for each director or partner.',
      },
      {
        heading: 'Review process',
        body: 'Our compliance team reviews every application manually. Most reviews finish within 24 hours; we may ask for more information on complex structures.',
      },
      {
        heading: 'Restricted businesses',
        body: 'We do not on-board businesses involved in gambling, crypto exchange, arms, adult content, or any activity prohibited by RBI or IFSCA rules.',
      },
      {
        heading: 'Ongoing checks',
        body: 'We periodically refresh KYC and monitor transactions. Accounts may be paused while we complete a review.',
      },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'Refund policy',
    updated: '1 November 2026',
    summary:
      'When a transfer can’t be completed, your money comes back to you in full. Here is how and when.',
    sections: [
      {
        heading: 'Failed or rejected transfers',
        body: 'If a partner bank rejects a payout, for example because of incorrect beneficiary details, we return the full amount to your account, including our fee.',
      },
      {
        heading: 'Cancelling a transfer',
        body: 'You can cancel a transfer free of charge until it has been sent to the payout partner. After that, cancellation depends on the recipient bank and may not be possible.',
      },
      {
        heading: 'Currency differences',
        body: 'If a returned payment has already been converted, it is converted back at the prevailing rate. We absorb any loss where the failure was our error.',
      },
      {
        heading: 'Timelines',
        body: 'Refunds to your Indian bank account are usually completed within 3 to 7 working days of the return reaching us.',
      },
      {
        heading: 'How to request',
        body: 'Contact our support team with the transfer reference. We confirm receipt within one business day.',
      },
    ],
  },
  {
    slug: 'cookie-policy',
    title: 'Cookie policy',
    updated: '1 November 2026',
    summary:
      'Our website uses a small number of cookies to work properly and to understand how it is used.',
    sections: [
      {
        heading: 'Essential cookies',
        body: 'Needed for security and remembering your preferences. These cannot be turned off.',
      },
      {
        heading: 'Analytics cookies',
        body: 'Help us see which pages are useful and where people get stuck. Data is aggregated and not used to identify you.',
      },
      {
        heading: 'Marketing cookies',
        body: 'We only set these with your consent, to measure the performance of our campaigns.',
      },
      {
        heading: 'Managing cookies',
        body: 'You can block or delete cookies at any time in your browser settings.',
      },
    ],
  },
];

export function getPolicyBySlug(slug?: string): Policy | undefined {
  return POLICIES.find((p) => p.slug === slug);
}
