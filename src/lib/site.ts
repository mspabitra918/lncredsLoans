export const site = {
  name: "IncredsLoans",
  shortName: "Increds",
  tagline: "Personal loans that move at your speed.",
  email: "support@incredsloans.com",
  phone: "(800) 555-0142",
  phoneHref: "tel:+18005550142",
  address: "100 Market Street, Suite 400, San Francisco, CA 94105",
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 8:00 PM ET" },
    { day: "Saturday", time: "9:00 AM – 2:00 PM ET" },
    { day: "Sunday", time: "Closed" },
  ],
  minAmount: 2000,
  maxAmount: 35000,
  minApr: 10,
  maxApr: 10,
  terms: [12, 24, 36, 48, 60],
};

export const mainNav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/rates-and-fees", label: "Rates & fees" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const legalNav = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/fair-lending", label: "Fair Lending Statement" },
  { href: "/direct-lender-disclosure", label: "Direct Lender Disclosure" },
  { href: "/state-licenses", label: "State Licenses & Disclosures" },
  { href: "/e-sign-consent", label: "E-Sign Consent" },
];

export function formatUSD(n: number, digits = 0) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** Standard amortized monthly payment. */
export function monthlyPayment(
  principal: number,
  aprPercent: number,
  months: number,
) {
  const r = aprPercent / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}
