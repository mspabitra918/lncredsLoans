"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { formatUSD, monthlyPayment, site } from "@/lib/site";
import { ArrowRight, Bank, Check, Lock, Shield, User } from "./Icons";

const field =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

const purposes = [
  "Auto repair",
  "Emergency",
  "Medical",
  "Major purchase",
  "Rent / bills",
  "Debt consolidation",
  "Other",
];
const stepLabels = ["Loan", "About you", "Income", "Review"];

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </span>
      {children}
    </label>
  );
}

function clampAmount(v: string | null) {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return 5000;
  return Math.min(
    site.maxAmount,
    Math.max(site.minAmount, Math.round(n / 500) * 500),
  );
}

export default function ApplyWizard() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [amount, setAmount] = useState(() => clampAmount(params.get("amount")));
  const [term, setTerm] = useState(() => {
    const t = Number(params.get("term"));
    return site.terms.includes(t) ? t : 36;
  });
  const [purpose, setPurpose] = useState(purposes[0]);
  const [data, setData] = useState<Record<string, string>>({});

  const set = (k: string) => (e: { target: { value: string } }) =>
    setData((d) => ({ ...d, [k]: e.target.value }));
  const estimate = monthlyPayment(amount, site.minApr, term);
  const fill =
    ((amount - site.minAmount) / (site.maxAmount - site.minAmount)) * 100;

  function next(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < stepLabels.length - 1) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // TODO: POST application to your backend here.
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-10 text-center shadow-soft">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-500 text-white shadow-glow">
          <Check className="h-10 w-10" />
        </span>
        <h2 className="mt-6 font-display text-3xl font-bold text-ink-900">
          Application received!
        </h2>
        <p className="mt-3 text-slate-600">
          Thanks{data.firstName ? `, ${data.firstName}` : ""}. We&apos;re
          reviewing your request for <strong>{formatUSD(amount)}</strong>. Next,
          you&apos;ll securely verify your bank account and a specialist will
          reach out to finalize your offer.
        </p>
        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          Your application ID:{" "}
          <span className="font-mono font-bold text-ink-900">IL-204815</span>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/track-loan"
            className="rounded-full bg-ink-900 px-6 py-3 font-semibold text-white hover:bg-brand-600"
          >
            Track my loan
          </Link>
          <Link
            href="/"
            className="rounded-full border border-slate-200 px-6 py-3 font-semibold text-ink-900 hover:bg-slate-50"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <form
        onSubmit={next}
        className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-10"
      >
        {/* Progress */}
        <ol className="mb-10 flex items-center gap-2">
          {stepLabels.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => i < step && setStep(i)}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold transition ${
                  i < step
                    ? "bg-brand-500 text-white"
                    : i === step
                      ? "bg-ink-900 text-white ring-4 ring-brand-100"
                      : "bg-slate-100 text-slate-400"
                }`}
                aria-label={`Step ${i + 1}: ${label}`}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </button>
              <span
                className={`hidden text-sm font-medium sm:block ${i <= step ? "text-ink-900" : "text-slate-400"}`}
              >
                {label}
              </span>
              {i < stepLabels.length - 1 && (
                <span
                  className={`h-0.5 flex-1 rounded ${i < step ? "bg-brand-500" : "bg-slate-200"}`}
                />
              )}
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink-900">
                How much would you like to borrow?
              </h2>
              <p className="mt-1 text-slate-500">
                You can adjust this later. Checking your rate won&apos;t affect
                your credit.
              </p>
            </div>
            <div>
              <p className="font-display text-5xl font-bold text-ink-900">
                {formatUSD(amount)}
              </p>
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
              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>{formatUSD(site.minAmount)}</span>
                <span>{formatUSD(site.maxAmount)}</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-700">Term</p>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {site.terms.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTerm(t)}
                    className={`rounded-xl py-3 text-sm font-semibold transition ${term === t ? "bg-ink-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                  >
                    {t} mo
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-700">
                What&apos;s it for?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {purposes.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPurpose(p)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${purpose === p ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink-900">
                Tell us about yourself
              </h2>
              <p className="mt-1 text-slate-500">
                This helps us verify your identity.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="First name">
                <input
                  required
                  className={field}
                  value={data.firstName ?? ""}
                  onChange={set("firstName")}
                  autoComplete="given-name"
                />
              </Field>
              <Field label="Last name">
                <input
                  required
                  className={field}
                  value={data.lastName ?? ""}
                  onChange={set("lastName")}
                  autoComplete="family-name"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  className={field}
                  value={data.email ?? ""}
                  onChange={set("email")}
                  autoComplete="email"
                />
              </Field>
              <Field label="Mobile phone">
                <input
                  required
                  type="tel"
                  className={field}
                  value={data.phone ?? ""}
                  onChange={set("phone")}
                  autoComplete="tel"
                />
              </Field>
              <Field label="Date of birth">
                <input
                  required
                  type="date"
                  className={field}
                  value={data.dob ?? ""}
                  onChange={set("dob")}
                />
              </Field>
              <Field label="SSN (last 4)">
                <input
                  required
                  inputMode="numeric"
                  pattern="\d{4}"
                  maxLength={4}
                  className={field}
                  value={data.ssn4 ?? ""}
                  onChange={set("ssn4")}
                  placeholder="••••"
                />
              </Field>
              <Field label="Street address" className="sm:col-span-2">
                <input
                  required
                  className={field}
                  value={data.street ?? ""}
                  onChange={set("street")}
                  autoComplete="street-address"
                />
              </Field>
              <Field label="City">
                <input
                  required
                  className={field}
                  value={data.city ?? ""}
                  onChange={set("city")}
                />
              </Field>
              <div className="grid grid-cols-2 gap-5">
                <Field label="State">
                  <input
                    required
                    maxLength={2}
                    className={`${field} uppercase`}
                    value={data.state ?? ""}
                    onChange={set("state")}
                    placeholder="CA"
                  />
                </Field>
                <Field label="ZIP">
                  <input
                    required
                    inputMode="numeric"
                    pattern="\d{5}"
                    maxLength={5}
                    className={field}
                    value={data.zip ?? ""}
                    onChange={set("zip")}
                  />
                </Field>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink-900">
                Income & employment
              </h2>
              <p className="mt-1 text-slate-500">
                You&apos;ll confirm this with a secure bank connection — no pay
                stubs needed.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Employment status">
                <select
                  required
                  className={field}
                  value={data.employment ?? ""}
                  onChange={set("employment")}
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Self-employed</option>
                  <option>Retired</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Employer / income source">
                <input
                  required
                  className={field}
                  value={data.employer ?? ""}
                  onChange={set("employer")}
                />
              </Field>
              <Field label="Monthly take-home pay">
                <input
                  required
                  type="number"
                  min={0}
                  className={field}
                  value={data.income ?? ""}
                  onChange={set("income")}
                  placeholder="$"
                />
              </Field>
              <Field label="How often are you paid?">
                <select
                  required
                  className={field}
                  value={data.payFreq ?? ""}
                  onChange={set("payFreq")}
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  <option>Weekly</option>
                  <option>Every two weeks</option>
                  <option>Twice a month</option>
                  <option>Monthly</option>
                </select>
              </Field>
              <Field label="Housing status">
                <select
                  required
                  className={field}
                  value={data.housing ?? ""}
                  onChange={set("housing")}
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  <option>Rent</option>
                  <option>Own</option>
                  <option>Live with family</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Monthly housing payment">
                <input
                  required
                  type="number"
                  min={0}
                  className={field}
                  value={data.housingCost ?? ""}
                  onChange={set("housingCost")}
                  placeholder="$"
                />
              </Field>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-brand-50 p-4 text-sm text-slate-700">
              <Bank className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              After you submit, you&apos;ll connect your checking account using
              read-only, encrypted access to verify income instantly.
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink-900">
                Review & submit
              </h2>
              <p className="mt-1 text-slate-500">
                Double-check your details before checking your rate.
              </p>
            </div>
            <dl className="grid gap-4 rounded-2xl border border-slate-200 p-6 text-sm sm:grid-cols-2">
              {[
                ["Loan amount", formatUSD(amount)],
                ["Term", `${term} months`],
                ["Purpose", purpose],
                ["Name", `${data.firstName ?? ""} ${data.lastName ?? ""}`],
                ["Email", data.email],
                ["Phone", data.phone],
                [
                  "Address",
                  [data.street, data.city, data.state?.toUpperCase(), data.zip]
                    .filter(Boolean)
                    .join(", "),
                ],
                [
                  "Monthly income",
                  data.income ? formatUSD(Number(data.income)) : "",
                ],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="font-semibold text-ink-900">{v || "—"}</dd>
                </div>
              ))}
            </dl>
            <label className="flex items-start gap-3 text-sm text-slate-600">
              <input
                required
                type="checkbox"
                className="mt-1 h-4 w-4 accent-brand-500"
              />
              <span>
                I agree to the{" "}
                <Link
                  href="/e-sign-consent"
                  className="font-semibold text-brand-600 underline"
                >
                  E-Sign Consent
                </Link>
                ,{" "}
                <Link
                  href="/terms-of-service"
                  className="font-semibold text-brand-600 underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-brand-600 underline"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm text-slate-600">
              <input
                required
                type="checkbox"
                className="mt-1 h-4 w-4 accent-brand-500"
              />
              <span>
                I authorize {site.name} to obtain my credit report via a soft
                inquiry, which will not affect my credit score.
              </span>
            </label>
          </div>
        )}

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="rounded-full px-5 py-3 font-semibold text-slate-600 hover:bg-slate-100"
            >
              Back
            </button>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 font-semibold text-white shadow-glow transition hover:bg-brand-600"
          >
            {step === stepLabels.length - 1 ? "Check my rate" : "Continue"}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </form>

      <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl bg-ink-900 p-7 text-white">
          <p className="text-sm text-slate-400">Your estimate</p>
          <p className="mt-1 font-display text-4xl font-bold">
            {formatUSD(estimate, 2)}
            <span className="text-base font-medium text-slate-400">/mo</span>
          </p>
          <dl className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-400">Amount</dt>
              <dd className="font-semibold">{formatUSD(amount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Term</dt>
              <dd className="font-semibold">{term} months</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Example APR</dt>
              <dd className="font-semibold">10%</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-slate-500">
            Estimate only. Your actual rate is shown after review.
          </p>
        </div>
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 text-sm">
          {[
            { icon: Shield, t: "No impact to your credit score" },
            { icon: Lock, t: "256-bit bank-level encryption" },
            { icon: User, t: "Real specialists, ready to help" },
          ].map(({ icon: Icon, t }) => (
            <p key={t} className="flex items-center gap-3 text-slate-700">
              <Icon className="h-5 w-5 text-brand-500" /> {t}
            </p>
          ))}
        </div>
      </aside>
    </div>
  );
}
