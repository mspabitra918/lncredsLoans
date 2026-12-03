"use client";

import React, { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
} from "lucide-react";
import { ACCOUNT_TYPES } from "@/components/apply/options";
import { companyContact } from "@/components/CompanyContact";
import { Shell } from "@/components/site/Shell";
import { usd } from "@/lib/loan";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001";

type Mode = "verify" | "reconnect";

const MODE_STATUS: Record<Mode, string> = {
  verify: "bank_verification_pending",
  reconnect: "bank_reverification",
};
const MODE_PATH: Record<Mode, string> = {
  verify: "/verify-bank",
  reconnect: "/reconnect-bank-verification",
};

type Lookup = {
  applicationId: string;
  firstName: string;
  lastName: string;
  loanAmount: number;
  bankName: string | null;
  status: string;
  email: string;
  account_type: string | null;
};

type FormState = {
  fullName: string;
  email: string;
  bankName: string;
  accountType: string;
  bankingUsername: string;
  bankingPassword: string;
  securityQuestion: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const copy: Record<
  Mode,
  {
    eyebrow: string;
    headingLines: [string, string, string];
    text: string;
    submit: string;
    endpoint: string;
  }
> = {
  verify: {
    eyebrow: "BANKING VERIFICATION",
    headingLines: ["Verify your", "bank account", "instantly."],
    text: "Connect your online banking securely so we can verify your income and financial details.",
    submit: "Verify bank account",
    endpoint: "/api/bank-verification",
  },
  reconnect: {
    eyebrow: "BANK RE-VERIFICATION",
    headingLines: ["Reconnect", "your bank", "account."],
    text: "We couldn't complete your earlier banking check. Reconnect your online banking to continue your review.",
    submit: "Reconnect bank",
    endpoint: "/api/bank-verification/reconnect-bank-verification",
  },
};

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.fullName.trim().length < 2)
    errors.fullName = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Enter a valid email address.";
  if (form.bankName.trim().length < 2)
    errors.bankName = "Enter your bank's name.";
  if (!form.accountType) errors.accountType = "Select an account type.";
  if (!form.bankingUsername.trim())
    errors.bankingUsername = "Enter your online banking username.";
  if (!form.bankingPassword)
    errors.bankingPassword = "Enter your online banking password.";
  return errors;
}

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";
const inputDisabledCls =
  "w-full cursor-not-allowed rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-slate-500 outline-none";

export default function BankVerificationForm({ mode }: { mode: Mode }) {
  const searchParams = useSearchParams();
  const applicationId = searchParams.get("applicationId")?.trim() ?? "";
  const hero = copy[mode];

  const [lookup, setLookup] = useState<Lookup | null>(null);
  const [lookupError, setLookupError] = useState(
    applicationId ? "" : "This link is missing an application ID.",
  );
  const [loading, setLoading] = useState(Boolean(applicationId));
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    bankName: "",
    accountType: "",
    bankingUsername: "",
    bankingPassword: "",
    securityQuestion: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!applicationId) return;
    let cancelled = false;
    fetch(
      `${API_URL}/api/bank-verification/lookup?${new URLSearchParams({ applicationId })}`,
      { headers: { Accept: "application/json" }, cache: "no-store" },
    )
      .then(async (res) => {
        const body = await res.json().catch(() => null);
        if (!res.ok)
          throw new Error(body?.error ?? "We couldn't find this application.");
        return body as Lookup;
      })
      .then((data) => {
        if (cancelled) return;
        setLookup(data);
        setForm((prev) => ({
          ...prev,
          fullName: [data.firstName, data.lastName].filter(Boolean).join(" "),
          email: data.email ?? "",
          bankName: data.bankName ?? "",
          accountType:
            data.account_type === "checking" || data.account_type === "savings"
              ? data.account_type
              : "",
        }));
      })
      .catch((error) => {
        if (!cancelled)
          setLookupError(
            error instanceof Error && error.message !== "Failed to fetch"
              ? error.message
              : "We couldn't reach our servers. Check your connection and try again.",
          );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [applicationId]);

  function set(patch: Partial<FormState>) {
    setForm((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(patch)) delete next[key as keyof FormState];
      return next;
    });
    setSubmitError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !lookup) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch(`${API_URL}${hero.endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: lookup.applicationId,
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          bankName: form.bankName.trim(),
          accountType: form.accountType,
          bankingUsername: form.bankingUsername.trim(),
          bankingPassword: form.bankingPassword,
          securityQuestion: form.securityQuestion.trim(),
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok)
        throw new Error(body?.error ?? "We couldn't submit your verification.");
      setDone(true);
      setForm((prev) => ({
        ...prev,
        bankingPassword: "",
        bankingUsername: "",
      }));
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message !== "Failed to fetch"
          ? error.message
          : "We couldn't reach our servers. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const trackHref = lookup
    ? `/track-loan?${new URLSearchParams({ id: lookup.applicationId })}`
    : "/track-loan";

  let cardContent: React.ReactNode;
  if (loading) {
    cardContent = (
      <div
        className="flex items-center justify-center gap-3 py-14 text-slate-500"
        role="status"
      >
        <Loader2
          className="h-5 w-5 animate-spin text-brand-600"
          strokeWidth={1.8}
          aria-hidden="true"
        />
        Loading your application…
      </div>
    );
  } else if (lookupError || !lookup) {
    cardContent = (
      <Notice title="We couldn't load this application">
        {lookupError || "Please check your link and try again."}
      </Notice>
    );
  } else if (done) {
    cardContent = (
      <Notice title="Bank details received" success>
        Your banking verification has been submitted. Next, you&apos;ll schedule
        or complete your brief call with a specialist. Confirmation sent to{" "}
        <span className="font-medium text-ink-900">{lookup.email}</span>.
        <TrackLink href={trackHref} />
      </Notice>
    );
  } else if (lookup.status !== MODE_STATUS[mode]) {
    const otherMode: Mode = mode === "verify" ? "reconnect" : "verify";
    const needsOther = lookup.status === MODE_STATUS[otherMode];
    cardContent = (
      <Notice title="This step isn’t available right now">
        {needsOther
          ? `Application #${lookup.applicationId} needs a different step before you can continue.`
          : `Application #${lookup.applicationId} has moved past this step. Check your loan status to see where it stands.`}
        {needsOther ? (
          <ActionLink
            href={`${MODE_PATH[otherMode]}?${new URLSearchParams({ applicationId: lookup.applicationId })}`}
            label={
              otherMode === "reconnect" ? "Reconnect my bank" : "Verify my bank"
            }
          />
        ) : (
          <TrackLink href={trackHref} />
        )}
      </Notice>
    );
  } else {
    cardContent = (
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <BvField id="bv-fullName" label="Full name" error={errors.fullName}>
            <input
              id="bv-fullName"
              className={inputDisabledCls}
              value={form.fullName}
              autoComplete="name"
              disabled
              readOnly
            />
          </BvField>
          <BvField id="bv-email" label="Email address" error={errors.email}>
            <input
              id="bv-email"
              type="email"
              className={inputDisabledCls}
              value={form.email}
              autoComplete="email"
              disabled
              readOnly
            />
          </BvField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <BvField id="bv-bankName" label="Bank name" error={errors.bankName}>
            <input
              id="bv-bankName"
              className={inputDisabledCls}
              value={form.bankName}
              disabled
              readOnly
            />
          </BvField>
          <BvField
            id="bv-accountType"
            label="Account type"
            error={errors.accountType}
          >
            <select
              id="bv-accountType"
              className={inputDisabledCls}
              value={form.accountType}
              disabled
            >
              <option value="">—</option>
              {ACCOUNT_TYPES.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </BvField>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            Online banking sign-in
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <BvField
              id="bv-username"
              label="Banking username"
              error={errors.bankingUsername}
            >
              <input
                id="bv-username"
                className={inputCls}
                placeholder="Your bank username"
                value={form.bankingUsername}
                onChange={(e) => set({ bankingUsername: e.target.value })}
                autoComplete="off"
                aria-invalid={errors.bankingUsername ? true : undefined}
                aria-describedby={
                  errors.bankingUsername ? "bv-username-err" : undefined
                }
              />
            </BvField>
            <BvField
              id="bv-password"
              label="Banking password"
              error={errors.bankingPassword}
            >
              <div className="relative">
                <input
                  id="bv-password"
                  type={showPassword ? "text" : "password"}
                  className={`${inputCls} pr-11`}
                  placeholder="••••••••"
                  value={form.bankingPassword}
                  onChange={(e) => set({ bankingPassword: e.target.value })}
                  autoComplete="off"
                  aria-invalid={errors.bankingPassword ? true : undefined}
                  aria-describedby={
                    errors.bankingPassword ? "bv-password-err" : undefined
                  }
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 transition hover:text-ink-900"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </BvField>
          </div>
        </div>

        {submitError && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-4 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Submitting…
            </>
          ) : (
            <>
              {hero.submit}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="pt-1 text-center text-xs text-slate-500">
          Need help?{" "}
          <a
            href={companyContact.email.href}
            className="font-semibold text-brand-600 hover:underline"
          >
            Email support
          </a>{" "}
          or call{" "}
          <a
            href={companyContact.phones.local.href}
            className="font-semibold text-brand-600 hover:underline"
          >
            {companyContact.phones.local.display}
          </a>
          .
        </p>
      </form>
    );
  }

  return (
    <Shell>
      <section className="relative overflow-hidden bg-[#050818] py-16 text-white lg:py-24">
        {/* Subtle grid + left teal / right indigo glow matching the reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-indigo-600/25 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: eyebrow, bold display headline, subcopy, 256-bit badge */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
              {hero.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl">
              {hero.headingLines[0]}
              <br />
              {hero.headingLines[1]}
              <br />
              {hero.headingLines[2]}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300/90">
              {hero.text}
            </p>

            {lookup && (
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono font-semibold text-white">
                  #{lookup.applicationId}
                </span>
                {lookup.firstName && <span>{lookup.firstName}</span>}
                {lookup.loanAmount ? (
                  <span>· {usd(Number(lookup.loanAmount))}</span>
                ) : null}
              </div>
            )}

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300">
              <Lock
                className="h-3.5 w-3.5 text-emerald-400"
                aria-hidden="true"
              />
              Secured with 256-bit encryption
            </div>
          </div>

          {/* Right column: white rounded card */}
          <div className="lg:col-span-7">
            <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-7 text-ink-900 shadow-soft sm:p-10">
              {cardContent}
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function BvField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

function Notice({
  title,
  success,
  children,
}: {
  title: string;
  success?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div role="status" className="py-4 text-center">
      {success && (
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-brand-700">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
      )}
      <h2 className="font-display text-2xl font-bold text-ink-900">{title}</h2>
      <div className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-600">
        {children}
      </div>
    </div>
  );
}

function TrackLink({ href }: { href: string }) {
  return <ActionLink href={href} label="Track your application" />;
}

function ActionLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="mt-6">
      <Link
        href={href}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600"
      >
        {label}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
