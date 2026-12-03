"use client";

import { type FormEvent } from "react";
import { useSyncApi } from "@/hooks/useSyncApi";
import { api } from "@/lib/api";
import { Check } from "./Icons";

const field = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

export default function ContactForm() {
  const contact = useSyncApi(api.contact);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const phone = get("phone");
    await contact.call({
      name: `${get("firstName")} ${get("lastName")}`.trim(),
      email: get("email"),
      subject: get("topic") || "General question",
      message: phone ? `${get("message")}\n\nPhone: ${phone}` : get("message"),
    });
  }

  if (contact.data) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center shadow-soft">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-500 text-white"><Check className="h-8 w-8" /></span>
        <h3 className="mt-6 font-display text-2xl font-bold text-ink-900">Message sent!</h3>
        <p className="mt-2 text-slate-600">Thanks for reaching out. A member of our team will reply within one business day.</p>
        <button type="button" onClick={contact.reset} className="mt-6 text-sm font-semibold text-brand-600">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-3xl bg-white p-8 shadow-soft">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">First name</span>
          <input required name="firstName" className={field} placeholder="Jane" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Last name</span>
          <input required name="lastName" className={field} placeholder="Doe" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
          <input required type="email" name="email" className={field} placeholder="jane@example.com" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Phone (optional)</span>
          <input type="tel" name="phone" className={field} placeholder="(555) 123-4567" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Topic</span>
        <select name="topic" className={field} defaultValue="General question">
          <option>General question</option>
          <option>My application</option>
          <option>Existing loan / payments</option>
          <option>Privacy request</option>
          <option>Complaint</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Message</span>
        <textarea required minLength={10} maxLength={1900} name="message" rows={5} className={field} placeholder="How can we help?" />
      </label>
      {contact.error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{contact.error.message}</p>
      )}
      <p className="text-xs text-slate-500">Please don&apos;t include your Social Security number or bank details in this form.</p>
      <button type="submit" disabled={contact.loading} className="w-full rounded-full bg-brand-500 px-6 py-4 font-semibold text-white shadow-glow transition hover:bg-brand-600 disabled:opacity-60">
        {contact.loading ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
