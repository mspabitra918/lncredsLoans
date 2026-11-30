import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaSection from "@/components/CtaSection";
import { ArrowRight, Bank, Check, Doc, Pen, Phone, User } from "@/components/Icons";

export const metadata: Metadata = {
  title: "How it works",
  description: "Apply online in minutes, verify securely, and get funded in as little as 24–48 hours.",
};

const steps = [
  { icon: User, time: "~5 minutes", title: "Submit your application", text: "Pick your loan amount and term, then share basic personal and income details. We use a soft credit pull, so checking your rate never affects your score.", points: ["Instant pre-approval decision", "Mobile-friendly, no paperwork", "Save and finish later"] },
  { icon: Bank, time: "~1 minute", title: "Verify your bank securely", text: "Connect your checking account through our encrypted banking partner. This confirms your income automatically — no pay stub uploads required.", points: ["Read-only, tokenized access", "We never see your password", "256-bit encryption"] },
  { icon: Phone, time: "~10 minutes", title: "Quick call with a specialist", text: "A friendly loan specialist reviews your application with you, answers questions and finalizes your terms. No pressure, ever.", points: ["Real people, U.S.-based", "Clear explanation of costs", "Choose your due date"] },
  { icon: Pen, time: "24–48 hours", title: "Sign & receive your funds", text: "Review and e-sign your loan agreement online. Your money is sent by direct deposit, typically arriving within 24–48 hours.", points: ["Secure digital signature", "Direct deposit to your bank", "Autopay set up for you"] },
];

const checklist = [
  "Be at least 18 years old",
  "Live in a state where we offer loans",
  "Valid driver's license, state ID or U.S. passport",
  "Proof of address",
  "Personal checking account in your name that accepts direct deposits",
  "Verifiable, steady source of income",
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={<>From application to funded in <span className="text-gradient">four easy steps</span></>}
        description="We've removed the paperwork, branch visits and waiting rooms. Here's exactly what to expect when you apply."
      >
        <Link href="/apply" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-semibold text-white shadow-glow hover:bg-brand-400">
          Start my application <ArrowRight className="h-5 w-5" />
        </Link>
      </PageHero>

      <section className="mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
        <ol className="relative space-y-8 before:absolute before:bottom-8 before:left-7 before:top-8 before:w-0.5 before:bg-gradient-to-b before:from-brand-400 before:to-brand-100 sm:before:left-9">
          {steps.map(({ icon: Icon, time, title, text, points }, i) => (
            <li key={title} className="relative flex gap-5 sm:gap-8">
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink-900 text-white shadow-soft sm:h-18 sm:w-18">
                <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
              </span>
              <div className="flex-1 rounded-3xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-soft sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-bold text-brand-600">Step {i + 1}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{time}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink-900">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <SectionHeading
            eyebrow="Before you apply"
            title="What you'll need"
            description="Have these ready and you'll breeze through the application in one sitting."
          />
          <div className="rounded-3xl bg-white p-8 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Doc className="h-5 w-5" /></span>
              <p className="font-display text-lg font-bold text-ink-900">Eligibility checklist</p>
            </div>
            <ul className="mt-6 space-y-4">
              {checklist.map((c) => (
                <li key={c} className="flex items-start gap-3 text-slate-700">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500 text-white"><Check className="h-3.5 w-3.5" /></span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
