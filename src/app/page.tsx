import Link from "next/link";
import LoanCalculator from "@/components/LoanCalculator";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/FaqAccordion";
import CtaSection from "@/components/CtaSection";
import { faqGroups } from "@/lib/faqs";
import {
  ArrowRight, Bag, Bank, Bolt, Car, Check, Clock, Globe, Heart, Home as HomeIcon,
  Lock, Pen, Percent, Shield, Star, User,
} from "@/components/Icons";

const stats = [
  { value: "$45M+", label: "Loans funded" },
  { value: "5 min", label: "To apply" },
  { value: "$0", label: "Origination fees" },
  { value: "24–48h", label: "Funding time" },
];

const uses = [
  { icon: Car, title: "Auto repairs", text: "Get back on the road fast when your car needs unexpected work.", tone: "from-sky-400 to-blue-600" },
  { icon: Heart, title: "Emergencies", text: "Cover medical bills, travel or urgent costs without the stress.", tone: "from-rose-400 to-pink-600" },
  { icon: Bag, title: "Major purchases", text: "Spread the cost of appliances, furniture or tech over time.", tone: "from-amber-400 to-orange-600" },
  { icon: HomeIcon, title: "Rent & bills", text: "Bridge the gap on rent, utilities or moving costs.", tone: "from-brand-400 to-brand-700" },
];

const steps = [
  { icon: User, title: "Tell us about you", text: "Choose your amount and share a few details. Checking your rate won't affect your credit score." },
  { icon: Bank, title: "Verify securely", text: "Connect your bank with encrypted, read-only access. No pay stubs or paperwork to upload." },
  { icon: Pen, title: "Sign & get funded", text: "E-sign your agreement and receive your money by direct deposit in as little as 24–48 hours." },
];

const reasons = [
  { icon: Globe, title: "Nationwide reach", text: "Serving borrowers across eligible U.S. states, fully online." },
  { icon: Percent, title: "Zero hidden fees", text: "No origination, application or prepayment fees. Ever." },
  { icon: Bolt, title: "5-minute application", text: "A simple, mobile-first flow with an instant pre-approval decision." },
  { icon: Shield, title: "Bank-grade security", text: "256-bit encryption and strict privacy controls protect your data." },
];

const reviews = [
  { name: "Maria G.", place: "Austin, TX", text: "My transmission died on a Monday and I had the money by Wednesday. The whole thing took minutes on my phone." },
  { name: "James T.", place: "Columbus, OH", text: "Clear rate, no surprise fees, and the specialist who called me was genuinely helpful. Highly recommend." },
  { name: "Priya S.", place: "Phoenix, AZ", text: "I compared three lenders. IncredsLoans was the fastest and the easiest to understand. Paid it off early with no penalty." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="bg-grid absolute inset-0" />
        <div className="pointer-events-none absolute -left-40 -top-20 h-[30rem] w-[30rem] rounded-full bg-brand-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-40 h-[26rem] w-[26rem] rounded-full bg-violet-glow/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pb-32 lg:pt-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-slate-200">
              <span className="rounded-full bg-lime-pop px-2 py-0.5 text-xs font-bold text-ink-900">NEW</span>
              Borrow $2,000 – $35,000
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Money for life&apos;s <span className="text-gradient">surprises</span>, in minutes.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Fast personal loans for car repairs, emergencies, big purchases and rent. Check your rate in minutes, pay no hidden fees and get
              funded in as little as 24–48 hours.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/apply"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-base font-semibold text-white shadow-glow transition-all hover:bg-brand-400"
              >
                Check my rate
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                How it works
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
              {[
                { icon: Lock, label: "256-bit encryption" },
                { icon: Shield, label: "Soft credit check" },
                { icon: Clock, label: "24–48 hr funding" },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4 text-brand-300" /> {label}
                </span>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {["bg-amber-400", "bg-sky-400", "bg-rose-400", "bg-brand-400"].map((c, i) => (
                  <span key={c} className={`grid h-10 w-10 place-items-center rounded-full border-2 border-ink-900 ${c} text-sm font-bold text-ink-900`}>
                    {["M", "J", "P", "A"][i]}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex text-lime-pop">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4" />)}
                </div>
                <p className="text-sm text-slate-400">4.8/5 from 3,200+ borrowers</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -left-10 -top-14 z-10 hidden animate-float rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl sm:block">
              <p className="text-xs text-slate-300">Approved</p>
              <p className="flex items-center gap-2 font-display text-lg font-bold">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-500"><Check className="h-3.5 w-3.5" /></span>
                $8,500
              </p>
            </div>
            <div className="pointer-events-none absolute -bottom-6 -right-4 z-10 hidden animate-float rounded-2xl bg-lime-pop px-4 py-3 text-ink-900 shadow-soft [animation-delay:1.5s] sm:block">
              <p className="text-xs font-medium">Funds sent</p>
              <p className="font-display text-lg font-bold">in 24 hrs ⚡</p>
            </div>
            <div className="text-ink-900">
              <LoanCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 -mt-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-soft lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white px-6 py-8 text-center">
              <p className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Uses */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 — Solutions"
          title="A loan for whatever life throws at you"
          description="From surprise repair bills to planned purchases, get the funds you need with one simple fixed monthly payment."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {uses.map(({ icon: Icon, title, text, tone }) => (
            <div key={title} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-transparent hover:shadow-soft">
              <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${tone} text-white shadow-soft transition-transform group-hover:scale-110`}>
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-ink-900">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              <Link href="/apply" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                Get started <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow="02 — Process"
            title="Three steps from application to cash"
            description="No branch visits, no stacks of paperwork. Everything happens online in one sitting."
          />
          <div className="relative mt-16 grid gap-6 md:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 md:block" />
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="relative rounded-3xl bg-white p-8 text-center shadow-soft">
                <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-ink-900 text-white ring-8 ring-slate-50">
                  <Icon className="h-8 w-8" />
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-lime-pop text-xs font-bold text-ink-900">{i + 1}</span>
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-ink-900">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/how-it-works" className="inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
              See the full process <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="relative overflow-hidden bg-ink-900 py-24 text-white">
        <div className="bg-grid absolute inset-0" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8">
          <div>
            <SectionHeading
              light
              eyebrow="03 — Why IncredsLoans"
              title="Borrowing that feels refreshingly honest"
              description="We built a lender we'd want to use ourselves: fast decisions, clear terms, and real people when you need them."
            />
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink-900 hover:bg-lime-pop">
              Our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:bg-white/10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/15 text-brand-300">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading center eyebrow="04 — Reviews" title="Loved by borrowers nationwide" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 transition-shadow hover:shadow-soft">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5" />)}
              </div>
              <blockquote className="mt-5 flex-1 leading-relaxed text-slate-700">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-100 font-bold text-brand-700">{r.name[0]}</span>
                <span>
                  <span className="block font-semibold text-ink-900">{r.name}</span>
                  <span className="text-sm text-slate-500">{r.place}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:px-8">
          <div>
            <SectionHeading eyebrow="05 — Questions" title="Got questions? We've got answers." description="Everything you need to know about applying, rates and repayment." />
            <Link href="/faq" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 font-semibold text-white hover:bg-brand-600">
              View all questions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <FaqAccordion
            items={[faqGroups[1].items[1], faqGroups[1].items[0], faqGroups[2].items[0], faqGroups[2].items[2]]}
          />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
