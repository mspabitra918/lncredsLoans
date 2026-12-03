"use client";

import React, { type FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSyncApi } from "@/hooks/useSyncApi";
import { api, type ApplicationStatus } from "@/lib/api";
import { formatUSD } from "@/lib/site";
import { Search } from "./Icons";

const field =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

type StatusViewConfig = {
  label: string;
  color: string;
  bg: string;
  /** Optional bold call-to-action line shown under the label. */
  headline?: string;
  /** Phone number in `headline` to turn into a tap-to-call link. */
  phone?: string;
  description: string;
  action?: { label: string; href: (id: string) => string };
};

/** Backend status → label, colors, copy, and optional CTA. */
const STATUS_VIEW: Record<ApplicationStatus, StatusViewConfig> = {
  bank_verification_pending: {
    label: "Bank Verification Pending",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
    description:
      "Please complete your bank verification so we can move your application forward.",
    action: {
      label: "Verify your bank account",
      href: (id) => `/verify-bank?applicationId=${encodeURIComponent(id)}`,
    },
  },
  bank_reverification: {
    label: "Bank Reverification Required",
    color: "text-amber-700",
    bg: "bg-amber-50 border-amber-200",
    description:
      "Your bank verification needs to be completed again. Please update your bank details to continue.",
    action: {
      label: "Reconnect your bank",
      href: (id) =>
        `/reconnect-bank-verification?applicationId=${encodeURIComponent(id)}`,
    },
  },
  request_a_call: {
    label: "Review Call Requested",
    color: "text-indigo-700",
    bg: "bg-indigo-50 border-indigo-200",
    description:
      "Urgent action is required. Please call our underwriting team at (747) 208-3657 to discuss your application and next steps.",
  },
  declined_pb: {
    label: "Declined PB",
    color: "text-red-700",
    bg: "bg-red-50 border-red-200",
    description:
      "Your application was declined because the bank account provided is an online-only or prepaid account. Contact us at (747) 208-3657 if you have a traditional checking account you would like to add.",
  },
  declined_hd: {
    label: "Declined HD",
    color: "text-red-700",
    bg: "bg-red-50 border-red-200",
    description:
      "Your application was declined after review due to an unstable repayment history and a high debt-to-income (DTI) ratio.",
  },
  bank_verification_completed: {
    label: "Bank Verification Completed",
    color: "text-green-700",
    bg: "bg-green-50 border-green-200",
    headline: "Call (800) 555-0142 to Move Forward With Your Loan",
    phone: "(800) 555-0142",
    description: "Your loan is approved, but not ready for funding.",
  },
  funded: {
    label: "Funded",
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
    description:
      "Your loan has been funded and the amount has been disbursed to your bank account.",
  },
};

const fallbackView: StatusViewConfig = {
  label: "Under Review",
  color: "text-slate-700",
  bg: "bg-slate-50 border-slate-200",
  description: "Your application is currently being reviewed by our team.",
};

export default function TrackLoanForm() {
  const searchParams = useSearchParams();
  const queryEmail = searchParams.get("email");
  const queryAppId =
    searchParams.get("applicationId") ??
    searchParams.get("applicationid") ??
    searchParams.get("id");

  // null until the user edits the field; until then fall back to the URL email (if any).
  const [typedEmail, setTypedEmail] = useState<string | null>(null);
  const email = typedEmail ?? (queryEmail || "");
  const [appId, setAppId] = useState(
    (queryAppId ?? "").replace(/\D/g, "").slice(0, 5),
  );
  const [showResult, setShowResult] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const status = useSyncApi(api.applicationStatus);
  const loading = status.loading;
  const app = showResult ? status.data?.application : null;
  const view = app
    ? (STATUS_VIEW[app.status as ApplicationStatus] ?? fallbackView)
    : null;

  // With `cacheComponents`, Next keeps visited routes mounted but hidden (React <Activity>),
  // so state survives navigating away and back. Effects are cleaned up when the route is
  // hidden, so reset the lookup here to show a fresh form on return.
  const resetStatus = status.reset;
  useEffect(() => {
    return () => {
      setShowResult(false);
      setTypedEmail(null);
      setAppId((queryAppId ?? "").replace(/\D/g, "").slice(0, 5));
      resetStatus();
    };
  }, [resetStatus, queryAppId]);

  useEffect(() => {
    const cleanEmail = (queryEmail ?? "").trim();
    const cleanId = (queryAppId ?? "").replace(/\D/g, "").slice(0, 5);
    if (!cleanEmail || !/^\d{5}$/.test(cleanId)) return;

    let cancelled = false;
    void status.call(cleanId, cleanEmail).then(() => {
      if (!cancelled) setShowResult(true);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryEmail, queryAppId]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanId = appId.trim();
    await status.call(cleanId, cleanEmail);
    setShowResult(true);
  }

  function resetLookup() {
    setShowResult(false);
    setAppId("");
    requestAnimationFrame(() => emailRef.current?.focus());
  }

  if (app && view) {
    return (
      <div className="rounded-[2rem] bg-white p-8 shadow-soft sm:p-10">
        <p className="text-sm font-medium text-slate-500">
          Application #{app.id}
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-ink-900">
          {app.first_name ? `Hi ${app.first_name}` : "Your application"}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {formatUSD(app.loan_amount)} · {app.loan_term} months · applied{" "}
          {new Date(app.created_at).toLocaleDateString()}
        </p>

        <div className={`mt-6 rounded-2xl border p-5 ${view.bg}`}>
          <p
            className={`text-xs font-semibold uppercase tracking-wide ${view.color}`}
          >
            Status
          </p>
          <h3 className={`mt-1 font-display text-xl font-bold ${view.color}`}>
            {view.label}
          </h3>
          {view.headline && (
            <p className="mt-2 text-base font-semibold text-ink-900">
              {view.phone && view.headline.includes(view.phone) ? (
                <>
                  {view.headline.split(view.phone)[0]}
                  <a
                    href={`tel:${view.phone.replace(/\D/g, "")}`}
                    className={`underline underline-offset-2 ${view.color}`}
                  >
                    {view.phone}
                  </a>
                  {view.headline.split(view.phone)[1]}
                </>
              ) : (
                view.headline
              )}
            </p>
          )}
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {view.description}
          </p>
          {view.action && (
            <Link
              href={view.action.href(app.id)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              {view.action.label}
            </Link>
          )}
        </div>

        {app.status.startsWith("declined") && (
          <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
            Questions about this decision?{" "}
            <Link href="/contact" className="font-semibold text-brand-600">
              Contact us
            </Link>
            .
          </p>
        )}

        <div className="mt-8 border-t border-slate-100 pt-6">
          <button
            type="button"
            onClick={resetLookup}
            className="w-full rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-ink-900 transition hover:bg-slate-50 sm:w-auto"
          >
            Look up another application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] bg-white p-8 shadow-soft sm:p-10">
      <form onSubmit={onSubmit} className="space-y-5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">
            Application ID
          </span>
          <input
            required
            name="appId"
            value={appId}
            onChange={(e) =>
              setAppId(e.target.value.replace(/\D/g, "").slice(0, 5))
            }
            inputMode="numeric"
            pattern="\d{5}"
            maxLength={5}
            title="Your 5-digit application ID"
            className={field}
            placeholder="e.g. 20481"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">
            Email address
          </span>
          <input
            ref={emailRef}
            required
            type="email"
            name="email"
            value={email}
            onChange={(e) => setTypedEmail(e.target.value)}
            className={field}
            placeholder="you@example.com"
          />
        </label>
        {status.error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {status.error.message}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-4 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
        >
          <Search className="h-5 w-5" />{" "}
          {loading ? "Looking up…" : "Track my loan"}
        </button>
        <p className="text-center text-sm text-slate-500">
          Can&apos;t find your ID? It&apos;s in your confirmation email, or{" "}
          <Link href="/contact" className="font-semibold text-brand-600">
            contact us
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
