import type { Metadata } from "next";
import { Suspense } from "react";
import TrackLoanForm from "@/components/TrackLoanForm";
import { Lock } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Track your loan",
  description: "Check the status of your loan application in real time.",
};

export default function TrackLoanPage() {
  return (
    <section className="relative overflow-hidden bg-ink-900">
      <div className="bg-grid absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-violet-glow/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8 lg:py-28">
        <div className="text-white">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
            Track your loan
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Know exactly where your loan stands.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Enter your application details to see real-time progress — from
            submission to funds in your account.
          </p>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-300">
            <Lock className="h-4 w-4 text-brand-300" /> Secured with 256-bit
            encryption
          </p>
        </div>
        <Suspense
          fallback={
            <div className="min-h-[400px] rounded-[2rem] bg-white shadow-soft" />
          }
        >
          <TrackLoanForm />
        </Suspense>
      </div>
    </section>
  );
}
