import Link from "next/link";
import Logo from "./Logo";
import CurrentYear from "./CurrentYear";
import { legalNav, site } from "@/lib/site";
import { Clock, Lock, Mail, Phone, Shield } from "./Icons";

const columns = [
  {
    title: "Application",
    links: [
      { href: "/apply", label: "Apply now" },
      { href: "/track-loan", label: "Track your loan" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/rates-and-fees", label: "Rates & fees" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
  { title: "Legal", links: legalNav },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-slate-300">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Simple, transparent personal loans from {site.name}. Check your
              rate in minutes with no impact to your credit score.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 hover:text-white"
              >
                <Phone className="h-4 w-4 text-brand-400" /> {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand-400" /> {site.email}
              </a>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-brand-400" /> Mon–Fri,{" "}
                {site.hours[0].time}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-slate-400 transition-colors hover:text-brand-300"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          {[
            { icon: Lock, label: "256-bit SSL encryption" },
            { icon: Shield, label: "Soft credit check" },
            { icon: Clock, label: "24–48 hr funding" },
          ].map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300"
            >
              <Icon className="h-4 w-4 text-brand-400" /> {label}
            </span>
          ))}
        </div>

        <div className="mt-10 space-y-4 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-500">
          <p>
            <strong className="text-slate-400">Important disclosures:</strong>{" "}
            Loan approval, amount, APR and funding time are subject to identity
            verification, bank account authorization, credit review and
            underwriting criteria. Not all applicants will qualify. Rates range
            from {site.minApr}% to {site.maxApr}% APR with terms of 12 to 60
            months. Example: a $5,000 loan over 36 months at 10% APR would
            have 36 monthly payments of $161.34, for a total repayment of
            $5,808.09. Funding within 24–48 hours is typical after final
            approval but may vary depending on your bank. Loans are not
            available in all states.
          </p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <p>
              © <CurrentYear /> {site.name}. All rights reserved.
            </p>
            <p>{site.address}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
