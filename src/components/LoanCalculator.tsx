"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatUSD, monthlyPayment, site } from "@/lib/site";
import { ArrowRight } from "./Icons";

export default function LoanCalculator({ variant = "card", showApr = false }: { variant?: "card" | "wide"; showApr?: boolean }) {
  const [amount, setAmount] = useState(5000);
  const [term, setTerm] = useState(36);
  const [apr, setApr] = useState(site.minApr);

  const { monthly, total, interest } = useMemo(() => {
    const m = monthlyPayment(amount, apr, term);
    return { monthly: m, total: m * term, interest: m * term - amount };
  }, [amount, apr, term]);

  const fill = ((amount - site.minAmount) / (site.maxAmount - site.minAmount)) * 100;
  const aprFill =
    site.maxApr === site.minApr
      ? 100
      : ((apr - site.minApr) / (site.maxApr - site.minApr)) * 100;

  return (
    <div className={`rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-soft sm:p-8 ${variant === "wide" ? "lg:grid lg:grid-cols-[1.3fr_1fr] lg:gap-10" : ""}`}>
      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-500">How much do you need?</p>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">Soft check only</span>
        </div>
        <p className="mt-2 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">{formatUSD(amount)}</p>
        <input
          type="range"
          className="range mt-6 w-full"
          min={site.minAmount}
          max={site.maxAmount}
          step={500}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={{ ["--fill" as string]: `${fill}%` }}
          aria-label="Loan amount"
        />
        <div className="mt-2 flex justify-between text-xs font-medium text-slate-400">
          <span>{formatUSD(site.minAmount)}</span>
          <span>{formatUSD(site.maxAmount)}</span>
        </div>

        <p className="mt-7 text-sm font-semibold text-slate-500">Repayment term</p>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {site.terms.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTerm(t)}
              className={`rounded-xl py-2.5 text-sm font-semibold transition-all ${
                term === t ? "bg-ink-900 text-white shadow-soft" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {t}
              <span className="block text-[10px] font-medium opacity-70">mo</span>
            </button>
          ))}
        </div>

        {showApr && site.minApr !== site.maxApr && (
          <>
            <div className="mt-7 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-500">Estimated APR</p>
              <p className="text-sm font-bold text-ink-900">{apr.toFixed(2)}%</p>
            </div>
            <input
              type="range"
              className="range mt-3 w-full"
              min={site.minApr}
              max={site.maxApr}
              step={0.5}
              value={apr}
              onChange={(e) => setApr(Number(e.target.value))}
              style={{ ["--fill" as string]: `${aprFill}%` }}
              aria-label="Estimated APR"
            />
          </>
        )}
      </div>

      <div className={variant === "wide" ? "mt-8 lg:mt-0" : "mt-8"}>
        <div className="rounded-2xl bg-gradient-to-br from-ink-900 to-ink-800 p-6 text-white">
          <p className="text-sm text-slate-300">Estimated monthly payment</p>
          <p className="mt-1 font-display text-4xl font-bold tracking-tight">
            {formatUSD(monthly, 2)}
            <span className="text-base font-medium text-slate-400"> /mo</span>
          </p>
          <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
            <div className="flex justify-between"><dt className="text-slate-400">Amount borrowed</dt><dd className="font-semibold">{formatUSD(amount)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-400">APR {showApr ? "" : "(example)"}</dt><dd className="font-semibold">{apr.toFixed(2)}%</dd></div>
            <div className="flex justify-between"><dt className="text-slate-400">Total interest</dt><dd className="font-semibold">{formatUSD(interest, 2)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-400">Total repayable</dt><dd className="font-semibold text-brand-300">{formatUSD(total, 2)}</dd></div>
          </dl>
        </div>
        <Link
          href={`/apply?amount=${amount}&term=${term}`}
          className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-4 text-base font-semibold text-white shadow-glow transition-all hover:bg-brand-600"
        >
          Check my rate
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
        <p className="mt-3 text-center text-xs text-slate-400">
          Rates from {site.minApr}% – {site.maxApr}% APR. Estimates only; your actual rate depends on your credit profile.
        </p>
      </div>
    </div>
  );
}
