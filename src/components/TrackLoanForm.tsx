"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Check, Search } from "./Icons";

const field = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

const stages = ["Application received", "Bank verified", "Specialist review", "Agreement signed", "Funds sent"];

export default function TrackLoanForm() {
  const [result, setResult] = useState<{ id: string; stage: number } | null>(null);
  const [loading, setLoading] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const id = String(new FormData(e.currentTarget).get("appId") || "").toUpperCase();
    setLoading(true);
    // Demo lookup — replace with a call to your loan status API.
    setTimeout(() => {
      setResult({ id, stage: 2 });
      setLoading(false);
    }, 700);
  }

  return (
    <div className="rounded-[2rem] bg-white p-8 shadow-soft sm:p-10">
      <form onSubmit={onSubmit} className="space-y-5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Application ID</span>
          <input required name="appId" className={field} placeholder="e.g. IL-204815" />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Email address</span>
            <input required type="email" name="email" className={field} placeholder="you@example.com" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Last 4 of SSN</span>
            <input required name="ssn4" inputMode="numeric" pattern="\d{4}" maxLength={4} className={field} placeholder="••••" />
          </label>
        </div>
        <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-4 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60">
          <Search className="h-5 w-5" /> {loading ? "Looking up…" : "Track my loan"}
        </button>
        <p className="text-center text-sm text-slate-500">
          Can&apos;t find your ID? It&apos;s in your confirmation email, or <Link href="/contact" className="font-semibold text-brand-600">contact us</Link>.
        </p>
      </form>

      {result && (
        <div className="mt-10 border-t border-slate-200 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Application</p>
              <p className="font-display text-xl font-bold text-ink-900">{result.id}</p>
            </div>
            <span className="rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-700">In review</span>
          </div>
          <ol className="mt-8 space-y-5">
            {stages.map((s, i) => {
              const done = i < result.stage;
              const current = i === result.stage;
              return (
                <li key={s} className="flex items-center gap-4">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${done ? "bg-brand-500 text-white" : current ? "bg-amber-400 text-ink-900 ring-4 ring-amber-100" : "bg-slate-100 text-slate-400"}`}>
                    {done ? <Check className="h-4 w-4" /> : i + 1}
                  </span>
                  <span className={`font-medium ${done || current ? "text-ink-900" : "text-slate-400"}`}>{s}</span>
                  {current && <span className="text-xs text-amber-600">A specialist will call you shortly</span>}
                </li>
              );
            })}
          </ol>
          <p className="mt-6 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">Demo status shown. Connect this form to your loan servicing API to display live results.</p>
        </div>
      )}
    </div>
  );
}
