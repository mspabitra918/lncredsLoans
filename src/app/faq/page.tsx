import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import { faqGroups } from "@/lib/faqs";
import { site } from "@/lib/site";
import { Mail, Phone } from "@/components/Icons";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about applying, eligibility, funding, repayment and security.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" description="Can't find what you're looking for? Our team is happy to help." />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Topics</p>
          <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col">
            {faqGroups.map((g) => (
              <li key={g.title}>
                <a href={`#${slug(g.title)}`} className="block rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 lg:rounded-xl">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden rounded-3xl bg-ink-900 p-6 text-white lg:block">
            <p className="font-display text-lg font-bold">Still have questions?</p>
            <a href={site.phoneHref} className="mt-4 flex items-center gap-2 text-sm text-slate-300 hover:text-white"><Phone className="h-4 w-4 text-brand-300" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="mt-2 flex items-center gap-2 text-sm text-slate-300 hover:text-white"><Mail className="h-4 w-4 text-brand-300" />Email us</a>
          </div>
        </aside>

        <div className="space-y-14">
          {faqGroups.map((g, gi) => (
            <div key={g.title} id={slug(g.title)} className="scroll-mt-28">
              <h2 className="mb-5 font-display text-2xl font-bold text-ink-900">{g.title}</h2>
              <FaqAccordion items={g.items} defaultOpen={gi === 0 ? 0 : null} />
            </div>
          ))}
          <div className="rounded-3xl bg-brand-50 p-8 text-center">
            <p className="font-display text-xl font-bold text-ink-900">Didn&apos;t find your answer?</p>
            <p className="mt-2 text-slate-600">Our loan specialists are available Monday through Saturday.</p>
            <Link href="/contact" className="mt-5 inline-flex rounded-full bg-ink-900 px-6 py-3 font-semibold text-white hover:bg-brand-600">Contact support</Link>
          </div>
        </div>
      </section>
    </>
  );
}
