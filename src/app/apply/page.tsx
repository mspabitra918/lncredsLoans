import type { Metadata } from "next";
import { Suspense } from "react";
import ApplyWizard from "@/components/ApplyWizard";

export const metadata: Metadata = {
  title: "Apply now",
  description: "Check your rate in about five minutes with no impact to your credit score.",
};

export default function ApplyPage() {
  return (
    <section className="bg-gradient-to-b from-brand-50/70 via-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Apply now</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">Check your rate in minutes</h1>
          <p className="mt-3 text-lg text-slate-600">Five quick steps. No paperwork. No impact to your credit score.</p>
        </div>
        <Suspense fallback={<div className="h-[600px] animate-pulse rounded-[2rem] bg-white shadow-soft" />}>
          <ApplyWizard />
        </Suspense>
      </div>
    </section>
  );
}
