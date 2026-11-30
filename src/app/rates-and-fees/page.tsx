import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import LoanCalculator from "@/components/LoanCalculator";
import CtaSection from "@/components/CtaSection";
import { formatUSD, monthlyPayment, site } from "@/lib/site";
import { Check } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Rates & fees",
  description:
    "Fixed APRs from 10%, terms of 12–60 months, and zero origination, application or prepayment fees.",
};

const highlights = [
  { label: "Loan amounts", value: "$2K – $35K" },
  { label: "Fixed APR", value: `${site.minApr}% – ${site.maxApr}%` },
  { label: "Loan terms", value: "12 – 60 mo" },
  { label: "Origination fee", value: "$0" },
];

const fees = [
  {
    name: "Origination fee",
    amount: "$0",
    note: "We never deduct a fee from your loan amount.",
  },
  {
    name: "Application fee",
    amount: "$0",
    note: "Checking your rate and applying is free.",
  },
  {
    name: "Prepayment penalty",
    amount: "$0",
    note: "Pay off early anytime and save on interest.",
  },
  {
    name: "Monthly maintenance",
    amount: "$0",
    note: "No account or servicing fees.",
  },
  {
    name: "Late payment fee",
    amount: "$15 or 5%",
    note: "Whichever is less, if a payment is 15+ days late. State limits apply.",
  },
  {
    name: "Returned payment fee",
    amount: "$15",
    note: "If a payment is returned by your bank. State limits apply.",
  },
];

const examples = [
  { amount: 3000, apr: 10, term: 24 },
  { amount: 5000, apr: 10, term: 36 },
  { amount: 10000, apr: 10, term: 48 },
  { amount: 20000, apr: 10, term: 60 },
];

export default function RatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Rates & fees"
        title={
          <>
            Clear pricing. <span className="text-gradient">No surprises.</span>
          </>
        }
        description="Your rate is fixed for the life of your loan and based on your credit profile, income and term. Here's everything you could pay — and everything you won't."
      >
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
            >
              <p className="text-xs text-slate-400">{h.label}</p>
              <p className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                {h.value}
              </p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Calculator"
          title="Estimate your monthly payment"
          description="Adjust the amount and term to see what your fixed 10% APR loan could look like."
        />
        <div className="mt-10">
          <LoanCalculator variant="wide" showApr />
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Fee schedule"
            title="The complete list of fees"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {fees.map((f) => {
              const free = f.amount === "$0";
              return (
                <div
                  key={f.name}
                  className="rounded-3xl border border-slate-200 bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-ink-900">{f.name}</p>
                    {free && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                        <Check className="h-3 w-3" /> Free
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-4 font-display text-4xl font-bold ${free ? "text-brand-600" : "text-ink-900"}`}
                  >
                    {f.amount}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {f.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Representative examples"
          title="What a loan could cost"
          description="Illustrative examples only. Your actual rate and payment depend on your application."
        />
        <div className="mt-10 overflow-x-auto rounded-3xl border border-slate-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-ink-900 text-white">
              <tr>
                {[
                  "Loan amount",
                  "APR",
                  "Term",
                  "Monthly payment",
                  "Total interest",
                  "Total repaid",
                ].map((h) => (
                  <th key={h} className="px-6 py-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {examples.map((e) => {
                const m = monthlyPayment(e.amount, e.apr, e.term);
                return (
                  <tr key={e.amount} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-ink-900">
                      {formatUSD(e.amount)}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{e.apr}%</td>
                    <td className="px-6 py-4 text-slate-600">
                      {e.term} months
                    </td>
                    <td className="px-6 py-4 font-semibold text-brand-700">
                      {formatUSD(m, 2)}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {formatUSD(m * e.term - e.amount, 2)}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {formatUSD(m * e.term, 2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          APR (Annual Percentage Rate) reflects the total yearly cost of
          borrowing. APR and available terms may vary by state.
        </p>
      </section>

      <CtaSection />
    </>
  );
}
