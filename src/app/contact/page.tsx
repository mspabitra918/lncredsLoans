import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import { Clock, Mail, MapPin, Phone } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with our U.S.-based loan specialists by phone, email or message.",
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, title: "Call us", value: site.phone, href: site.phoneHref },
    { icon: Mail, title: "Email us", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, title: "Visit us", value: site.address },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="We're here to help" description="Questions about an application, a payment or anything else? Reach out — real people answer." />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
        <div className="space-y-4">
          {cards.map(({ icon: Icon, title, value, href }) => {
            const inner = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Icon className="h-6 w-6" /></span>
                <span>
                  <span className="block text-sm text-slate-500">{title}</span>
                  <span className="block font-semibold text-ink-900">{value}</span>
                </span>
              </>
            );
            return href ? (
              <a key={title} href={href} className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-soft">{inner}</a>
            ) : (
              <div key={title} className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-6">{inner}</div>
            );
          })}
          <div className="rounded-3xl bg-ink-900 p-7 text-white">
            <p className="flex items-center gap-2 font-display text-lg font-bold"><Clock className="h-5 w-5 text-brand-300" /> Business hours</p>
            <dl className="mt-5 space-y-3 text-sm">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between border-b border-white/10 pb-3 last:border-0">
                  <dt className="text-slate-300">{h.day}</dt>
                  <dd className="font-semibold">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="rounded-[2rem] bg-slate-50 p-2 sm:p-4">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
