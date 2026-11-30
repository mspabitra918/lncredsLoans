import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaSection from "@/components/CtaSection";
import { Heart, Shield, Sparkle, Users } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About us",
  description: "We're on a mission to make borrowing fast, fair and transparent for everyday Americans.",
};

const values = [
  { icon: Shield, title: "Transparency first", text: "Every cost is disclosed upfront in plain English. If it isn't on your offer, you don't pay it." },
  { icon: Heart, title: "People over paperwork", text: "We look at the whole person — not just a score — and treat every borrower with respect." },
  { icon: Sparkle, title: "Built for speed", text: "Modern technology lets us make decisions in minutes and send funds in as little as a day." },
  { icon: Users, title: "Here for the long run", text: "Our U.S.-based specialists support you from your first question to your final payment." },
];

const milestones = [
  { year: "2019", text: "Founded with a simple idea: borrowing shouldn't be confusing." },
  { year: "2021", text: "Launched our 5-minute mobile application and instant decisions." },
  { year: "2023", text: "Surpassed $25 million in loans funded across eligible states." },
  { year: "2025", text: "Crossed $45 million funded with a 4.8-star borrower rating." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Making borrowing <span className="text-gradient">fast, fair</span> and human.</>}
        description="We started IncredsLoans because too many people faced unexpected expenses with nowhere good to turn. Today we help thousands of borrowers get the funds they need — with clarity and respect."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading eyebrow="Our mission" title="Financial breathing room for everyday life" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
            <p>Life doesn&apos;t send a calendar invite before your car breaks down or a medical bill arrives. When it happens, you deserve a lender that moves quickly and tells you the truth.</p>
            <p>We combine smart underwriting technology with real human support to offer personal loans with fixed rates, no hidden fees and decisions in minutes — all from your phone.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { v: "$45M+", l: "Funded to borrowers" },
            { v: "3,200+", l: "5-star reviews" },
            { v: "24–48h", l: "Typical funding" },
            { v: "100%", l: "Online process" },
          ].map((s, i) => (
            <div key={s.l} className={`rounded-3xl p-7 ${i % 3 === 0 ? "bg-ink-900 text-white" : "bg-brand-50 text-ink-900"}`}>
              <p className="font-display text-4xl font-bold">{s.v}</p>
              <p className={`mt-2 text-sm ${i % 3 === 0 ? "text-slate-300" : "text-slate-600"}`}>{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading center eyebrow="Our values" title="What we stand for" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl bg-white p-7 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-white"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading center eyebrow="Our journey" title="Milestones along the way" />
        <ol className="mt-12 space-y-6">
          {milestones.map((m) => (
            <li key={m.year} className="flex items-center gap-6 rounded-3xl border border-slate-200 bg-white p-6">
              <span className="font-display text-3xl font-bold text-brand-500">{m.year}</span>
              <p className="text-slate-700">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaSection />
    </>
  );
}
