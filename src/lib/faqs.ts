import type { FaqItem } from "@/components/FaqAccordion";

export const faqGroups: { title: string; items: FaqItem[] }[] = [
  {
    title: "Applying",
    items: [
      { q: "What information do I need to apply?", a: "Just the basics: your name, date of birth, address, Social Security number, income details and how much you'd like to borrow. It takes about five minutes and you can do it from your phone." },
      { q: "How does bank verification work?", a: "Instead of uploading pay stubs, you securely connect your checking account through our encrypted banking partner. This lets us confirm your income and deposits in seconds. We only get read-only access, and we never see or store your banking password." },
      { q: "How long does the application take?", a: "Most people finish the online application in about five minutes. You'll see whether you're pre-approved right away, and a loan specialist may call briefly to confirm details." },
      { q: "Can I save my application and finish later?", a: "Yes. Your progress is saved as you go. Use the link in your confirmation email or the Track Your Loan page to pick up where you left off." },
    ],
  },
  {
    title: "Eligibility & credit",
    items: [
      { q: "Who is eligible for a loan?", a: "You must be at least 18 years old, a U.S. resident in a state where we lend, have a valid government-issued ID, a personal checking account in your name, and a verifiable source of steady income." },
      { q: "Will checking my rate affect my credit score?", a: "No. Checking your rate uses a soft credit inquiry, which doesn't affect your credit score. A hard inquiry only happens if you accept an offer and move forward with your loan." },
      { q: "Can I apply with fair or limited credit?", a: "Yes. We look beyond your credit score — including your income, banking history and ability to repay — so many people with fair or thin credit files still qualify." },
    ],
  },
  {
    title: "Funding & repayment",
    items: [
      { q: "How fast will I get my money?", a: "Once you sign your loan agreement, funds are typically deposited into your bank account within 24–48 hours, depending on your bank's processing times." },
      { q: "How do repayments work?", a: "You'll make fixed monthly payments that are automatically drawn from your checking account on your due date. You can also make manual payments anytime." },
      { q: "Can I pay off my loan early?", a: "Absolutely. There are no prepayment penalties, so paying early can save you money on interest." },
      { q: "What happens if I miss a payment?", a: "Contact us as soon as possible — we can often adjust your due date or set up a plan. A late fee may apply and late payments may be reported to credit bureaus." },
    ],
  },
  {
    title: "Security & privacy",
    items: [
      { q: "Is my information safe?", a: "Yes. We use 256-bit bank-level encryption, secure data centers and strict access controls. We never sell your personal information." },
      { q: "Do you store my banking password?", a: "Never. Bank connections are handled by a certified third-party provider using tokenized, read-only access. Your login credentials are never shared with or stored by us." },
    ],
  },
];
