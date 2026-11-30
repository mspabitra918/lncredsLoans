import Link from "next/link";
import { ArrowRight, Check } from "./Icons";

export default function CtaSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 via-brand-600 to-ink-800 px-6 py-14 text-white shadow-glow sm:px-14 sm:py-16">
        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-lime-pop/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-violet-glow/30 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Check your rate in 5 minutes.</h2>
            <p className="mt-4 max-w-xl text-lg text-white/85">
              See your personalized offer with a soft credit check. No obligation, no hidden fees, and no impact to your credit score.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/90">
              {["No origination fees", "Fixed monthly payments", "Funds in 24–48 hrs"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-lime-pop" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <Link
              href="/apply"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-ink-900 shadow-soft transition-all hover:bg-lime-pop"
            >
              Check my rate
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/how-it-works" className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/10">
              See how it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
