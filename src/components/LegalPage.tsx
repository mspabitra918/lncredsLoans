import Link from "next/link";
import type { ReactNode } from "react";
import { legalNav } from "@/lib/site";

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
  current,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  current: string;
  sections: { id: string; title: string; body: ReactNode }[];
}) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-50/70 to-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Legal</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-slate-500">Last updated: {updated}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">On this page</p>
          <ul className="mt-4 space-y-2 border-l border-slate-200 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent pl-4 text-slate-600 hover:border-brand-500 hover:text-ink-900">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Other policies</p>
          <ul className="mt-4 space-y-2 text-sm">
            {legalNav
              .filter((l) => l.href !== current)
              .map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-600 hover:text-brand-600">{l.label}</Link>
                </li>
              ))}
          </ul>
        </aside>

        <article className="legal max-w-3xl">
          <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-6 text-[15px] leading-relaxed text-slate-700">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id}>
              <h2 id={s.id}>
                <span className="mr-2 text-brand-500">{String(i + 1).padStart(2, "0")}.</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
