"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useSyncApi } from "@/hooks/useSyncApi";
import { api, type SubmitErrorBody } from "@/lib/api";
import { formatUSD, monthlyPayment, site } from "@/lib/site";
import { ArrowRight, Bank, Check, Lock, Shield, User } from "./Icons";
import {
  ACCOUNT_AGES,
  ACCOUNT_TYPES,
  BALANCE_BANDS,
  EMPLOYED_STATUSES,
  EMPLOYMENT_STATUSES,
  HOUSING_STATUSES,
  INCOME_SOURCES,
  LOAN_PURPOSES,
  LOAN_TERMS,
  MONTHS,
  PAY_FREQUENCIES,
  US_STATES,
  labelOf,
  type Option,
} from "./apply/options";
import {
  AMOUNT_STEP,
  MAX_AMOUNT,
  MIN_AMOUNT,
  emptyApplication,
  type ApplicationFormData,
  type FieldOf,
  type Section,
} from "./apply/types";
import {
  SECTIONS,
  localToday,
  validateApplication,
  validateSection,
  type Errors,
} from "./apply/validation";

/* ---------- helpers ---------- */

const inputCls =
  "w-full rounded-xl border bg-white px-4 py-3 text-ink-900 outline-none transition placeholder:text-slate-400 focus:ring-4";
const okCls = "border-slate-200 focus:border-brand-500 focus:ring-brand-100";
const badCls = "border-red-400 focus:border-red-500 focus:ring-red-100";

const STEP_LABELS: Record<Section, string> = {
  loan: "Loan",
  personal: "About you",
  employment: "Income",
  banking: "Banking",
  consent: "Review",
};

const digits = (v: string, max: number) => v.replace(/\D/g, "").slice(0, max);
const numOrNaN = (v: string) => (v.trim() === "" ? NaN : Number(v));
const numValue = (n: number) => (Number.isFinite(n) ? String(n) : "");

function formatPhone(d: string) {
  if (d.length <= 3) return d;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

function formatSsn(d: string) {
  if (d.length <= 3) return d;
  if (d.length <= 5) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 5)}-${d.slice(5)}`;
}

function clampAmount(v: string | null) {
  const n = Number(v);
  if (v === null || !Number.isFinite(n) || n <= 0) return 10000;
  return Math.min(
    MAX_AMOUNT,
    Math.max(MIN_AMOUNT, Math.round(n / AMOUNT_STEP) * AMOUNT_STEP),
  );
}

function initialTerm(v: string | null) {
  const t = Number(v);
  return LOAN_TERMS.some((o) => o.value === t) ? t : 36;
}

/* ---------- field components ---------- */

function Field({
  label,
  error,
  hint,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: (
    id: string,
    describedBy: string | undefined,
    invalid: boolean,
  ) => ReactNode;
}) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>
      {children(id, error || hint ? msgId : undefined, !!error)}
      {error ? (
        <p id={msgId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={msgId} className="mt-1.5 text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  error,
  hint,
  className,
  ...rest
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  className?: string;
} & Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "className"
>) {
  return (
    <Field label={label} error={error} hint={hint} className={className}>
      {(id, describedBy, invalid) => (
        <input
          id={id}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          className={`${inputCls} ${invalid ? badCls : okCls}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
        />
      )}
    </Field>
  );
}

function SelectInput<V extends string | number>({
  label,
  value,
  options,
  onChange,
  error,
  className,
  placeholder = "Select…",
}: {
  label: string;
  value: V | "";
  options: Option<V>[];
  onChange: (v: V) => void;
  error?: string;
  className?: string;
  placeholder?: string;
}) {
  return (
    <Field label={label} error={error} className={className}>
      {(id, describedBy, invalid) => (
        <select
          id={id}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          className={`${inputCls} ${invalid ? badCls : okCls}`}
          value={String(value)}
          onChange={(e) => {
            const opt = options.find((o) => String(o.value) === e.target.value);
            if (opt) onChange(opt.value);
          }}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={String(o.value)} value={String(o.value)}>
              {o.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

function ConsentBox({
  checked,
  onChange,
  error,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm text-slate-600">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 accent-brand-500"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
        />
        <span>{children}</span>
      </label>
      {error && <p className="ml-7 mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function StepHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink-900">{title}</h2>
      <p className="mt-1 text-slate-500">{sub}</p>
    </div>
  );
}

/* ---------- wizard ---------- */

export default function ApplyWizard() {
  const params = useSearchParams();
  const [form, setForm] = useState<ApplicationFormData>(() =>
    emptyApplication(
      clampAmount(params.get("amount")),
      initialTerm(params.get("term")),
    ),
  );
  const [stepIdx, setStepIdx] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<Section, Errors>>>({});
  const submitApi = useSyncApi(api.apply.submit, {
    // Server-side validation: show its field errors and jump to the first bad step.
    onError: (error) => {
      const body = error.body as SubmitErrorBody;
      let fieldErrors = body.errors;
      // Backend usually reports a single field as a path, e.g. "personal.email".
      if (!fieldErrors && body.field) {
        const [sec, name] = body.field.split(".");
        if (SECTIONS.includes(sec as Section) && name) {
          fieldErrors = { [sec]: { [name]: body.error ?? "Please check this field." } };
        }
      }
      if (!fieldErrors) return;
      setErrors(fieldErrors);
      const bad = SECTIONS.findIndex(
        (s) => fieldErrors[s] && Object.keys(fieldErrors[s]!).length,
      );
      if (bad !== -1) goTo(bad);
    },
  });
  const routingApi = useSyncApi(api.routingLookup, {
    // Pre-fill the bank name from the routing number, without overwriting what the user typed.
    onSuccess: (r) => {
      if (r.valid && r.bankName) {
        setForm((prev) =>
          prev.banking.bankName.trim()
            ? prev
            : { ...prev, banking: { ...prev.banking, bankName: r.bankName } },
        );
      }
    },
  });
  const submitting = submitApi.loading;
  const submitError = submitApi.error?.message ?? "";
  const result = submitApi.data;

  const section = SECTIONS[stepIdx];
  const isLast = stepIdx === SECTIONS.length - 1;

  function update<S extends Section, F extends FieldOf<S>>(
    s: S,
    f: F,
    value: ApplicationFormData[S][F],
  ) {
    setForm((prev) => ({ ...prev, [s]: { ...prev[s], [f]: value } }));
    // Clear the error for this field once the user edits it.
    setErrors((prev) => {
      const sec = prev[s];
      const key = f.startsWith("dob") ? "dob" : f;
      if (!sec?.[key]) return prev;
      const { [key]: _removed, ...rest } = sec;
      void _removed;
      return { ...prev, [s]: rest };
    });
  }

  const err = (s: Section, f: string) => errors[s]?.[f];
  const { loan, personal: p, employment: em, banking: b, consent: c } = form;
  const hasEmployer = EMPLOYED_STATUSES.includes(em.employmentStatus);

  const routingHint = routingApi.loading
    ? "Looking up your bank…"
    : routingApi.data?.valid && routingApi.data.bankName
      ? `${routingApi.data.bankName}${routingApi.data.city ? ` — ${routingApi.data.city}, ${routingApi.data.state}` : ""}`
      : "9 digits, bottom-left of your checks.";

  const estimate = monthlyPayment(loan.amount, site.minApr, loan.loanTerm);
  const fill = ((loan.amount - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100;

  function goTo(i: number) {
    setStepIdx(i);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const stepErrors = validateSection(section, form);
    if (Object.keys(stepErrors).length) {
      setErrors((prev) => ({ ...prev, [section]: stepErrors }));
      return;
    }
    setErrors((prev) => ({ ...prev, [section]: {} }));

    if (!isLast) return goTo(stepIdx + 1);

    // Final check across every step, jumping back to the first one with problems.
    const all = validateApplication(form);
    const firstBad = SECTIONS.findIndex((s) => all[s]);
    if (firstBad !== -1) {
      setErrors(all);
      return goTo(firstBad);
    }

    await submitApi.call(form);
  }

  if (result) {
    return (
      <div className="mx-auto max-w-xl rounded-[2rem] bg-white p-10 text-center shadow-soft">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-500 text-white shadow-glow">
          <Check className="h-10 w-10" />
        </span>
        <h2 className="mt-6 font-display text-3xl font-bold text-ink-900">
          Application received!
        </h2>
        <p className="mt-3 text-slate-600">
          Thanks, {p.firstName}. We&apos;re reviewing your request for{" "}
          <strong>{formatUSD(loan.amount)}</strong>. A specialist will reach out
          to finalize your offer.
        </p>
        {result.applicationId && (
          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            Your application ID:{" "}
            <span className="font-mono font-bold text-ink-900">
              {result.applicationId}
            </span>
          </div>
        )}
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
        onSubmit={onSubmit}
        noValidate
        className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-10"
      >
        {/* Progress */}
        <ol className="mb-10 flex items-center gap-2">
          {SECTIONS.map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => i < stepIdx && goTo(i)}
                disabled={i >= stepIdx}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold transition ${
                  i < stepIdx
                    ? "bg-brand-500 text-white"
                    : i === stepIdx
                      ? "bg-ink-900 text-white ring-4 ring-brand-100"
                      : "bg-slate-100 text-slate-400"
                }`}
                aria-label={`Step ${i + 1}: ${STEP_LABELS[s]}`}
                aria-current={i === stepIdx ? "step" : undefined}
              >
                {i < stepIdx ? <Check className="h-4 w-4" /> : i + 1}
              </button>
              <span
                className={`hidden text-sm font-medium md:block ${i <= stepIdx ? "text-ink-900" : "text-slate-400"}`}
              >
                {STEP_LABELS[s]}
              </span>
              {i < SECTIONS.length - 1 && (
                <span
                  className={`h-0.5 flex-1 rounded ${i < stepIdx ? "bg-brand-500" : "bg-slate-200"}`}
                />
              )}
            </li>
          ))}
        </ol>

        {/* Step 1: loan */}
        {section === "loan" && (
          <div className="space-y-8">
            <StepHeading
              title="How much would you like to borrow?"
              sub="You can adjust this later. Checking your rate won’t affect your credit."
            />
            <div>
              <p className="font-display text-5xl font-bold text-ink-900">
                {formatUSD(loan.amount)}
              </p>
              <input
                type="range"
                className="range mt-6 w-full"
                min={MIN_AMOUNT}
                max={MAX_AMOUNT}
                step={AMOUNT_STEP}
                value={loan.amount}
                onChange={(e) =>
                  update("loan", "amount", Number(e.target.value))
                }
                style={{ ["--fill" as string]: `${fill}%` }}
                aria-label="Loan amount"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>{formatUSD(MIN_AMOUNT)}</span>
                <span>{formatUSD(MAX_AMOUNT)}</span>
              </div>
              {err("loan", "amount") && (
                <p className="mt-1.5 text-sm text-red-600">
                  {err("loan", "amount")}
                </p>
              )}
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-slate-700">
                Repayment term
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {LOAN_TERMS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    aria-pressed={loan.loanTerm === t.value}
                    onClick={() => update("loan", "loanTerm", t.value)}
                    className={`rounded-xl py-3 text-sm font-semibold transition ${
                      loan.loanTerm === t.value
                        ? "bg-ink-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              {err("loan", "loanTerm") && (
                <p className="mt-1.5 text-sm text-red-600">
                  {err("loan", "loanTerm")}
                </p>
              )}
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <SelectInput
                label="What’s it for?"
                value={loan.purpose}
                options={LOAN_PURPOSES}
                onChange={(v) => update("loan", "purpose", v)}
                error={err("loan", "purpose")}
                className={loan.purpose === "other" ? "" : "sm:col-span-2"}
              />
              {loan.purpose === "other" && (
                <TextInput
                  label="Describe the purpose"
                  value={loan.otherPurpose}
                  maxLength={200}
                  onChange={(v) => update("loan", "otherPurpose", v)}
                  error={err("loan", "otherPurpose")}
                />
              )}
            </div>
          </div>
        )}

        {/* Step 2: personal */}
        {section === "personal" && (
          <div className="space-y-6">
            <StepHeading
              title="Tell us about yourself"
              sub="This helps us verify your identity."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput
                label="First name"
                autoComplete="given-name"
                value={p.firstName}
                onChange={(v) => update("personal", "firstName", v)}
                error={err("personal", "firstName")}
              />
              <TextInput
                label="Last name"
                autoComplete="family-name"
                value={p.lastName}
                onChange={(v) => update("personal", "lastName", v)}
                error={err("personal", "lastName")}
              />
              <TextInput
                label="Email"
                type="email"
                autoComplete="email"
                value={p.email}
                onChange={(v) => update("personal", "email", v.trim())}
                error={err("personal", "email")}
              />
              <TextInput
                label="Mobile phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="(555) 555-5555"
                value={formatPhone(p.phone)}
                onChange={(v) => update("personal", "phone", digits(v, 10))}
                error={err("personal", "phone")}
              />
            </div>

            <fieldset>
              <legend className="mb-1.5 text-sm font-medium text-slate-700">
                Date of birth
              </legend>
              <div className="grid grid-cols-[2fr_1fr_1.3fr] gap-3">
                <SelectInput
                  label="Month"
                  value={p.dobMonth}
                  options={MONTHS}
                  placeholder="Month"
                  onChange={(v) => update("personal", "dobMonth", v)}
                />
                <TextInput
                  label="Day"
                  inputMode="numeric"
                  placeholder="DD"
                  autoComplete="bday-day"
                  value={p.dobDay}
                  onChange={(v) => update("personal", "dobDay", digits(v, 2))}
                />
                <TextInput
                  label="Year"
                  inputMode="numeric"
                  placeholder="YYYY"
                  autoComplete="bday-year"
                  value={p.dobYear}
                  onChange={(v) => update("personal", "dobYear", digits(v, 4))}
                />
              </div>
              {err("personal", "dob") && (
                <p className="mt-1.5 text-sm text-red-600">
                  {err("personal", "dob")}
                </p>
              )}
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput
                label="Social Security number"
                inputMode="numeric"
                autoComplete="off"
                placeholder="XXX-XX-XXXX"
                value={formatSsn(p.ssn)}
                onChange={(v) => update("personal", "ssn", digits(v, 9))}
                error={err("personal", "ssn")}
                hint="Encrypted and used only to verify your identity."
              />
              <div className="grid grid-cols-[1.4fr_1fr] gap-3">
                <TextInput
                  label="Driver’s license #"
                  autoComplete="off"
                  value={p.dlNumber}
                  onChange={(v) =>
                    update("personal", "dlNumber", v.toUpperCase())
                  }
                  error={err("personal", "dlNumber")}
                />
                <SelectInput
                  label="Issuing state"
                  value={p.dlState}
                  options={US_STATES}
                  placeholder="State"
                  onChange={(v) => update("personal", "dlState", v)}
                  error={err("personal", "dlState")}
                />
              </div>

              <TextInput
                label="Street address"
                className="sm:col-span-2"
                autoComplete="address-line1"
                value={p.streetAddress}
                onChange={(v) => update("personal", "streetAddress", v)}
                error={err("personal", "streetAddress")}
              />
              <TextInput
                label="Apt, suite, unit (optional)"
                className="sm:col-span-2"
                autoComplete="address-line2"
                value={p.addressLine2}
                onChange={(v) => update("personal", "addressLine2", v)}
              />
              <TextInput
                label="City"
                autoComplete="address-level2"
                value={p.city}
                onChange={(v) => update("personal", "city", v)}
                error={err("personal", "city")}
              />
              <div className="grid grid-cols-2 gap-3">
                <SelectInput
                  label="State"
                  value={p.state}
                  options={US_STATES}
                  placeholder="State"
                  onChange={(v) => update("personal", "state", v)}
                  error={err("personal", "state")}
                />
                <TextInput
                  label="ZIP"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  value={p.zip}
                  onChange={(v) => update("personal", "zip", digits(v, 5))}
                  error={err("personal", "zip")}
                />
              </div>

              <TextInput
                label="Years at this address"
                type="number"
                min={0}
                max={99}
                inputMode="numeric"
                value={numValue(p.yearsAtAddress)}
                onChange={(v) =>
                  update("personal", "yearsAtAddress", numOrNaN(v))
                }
                error={err("personal", "yearsAtAddress")}
              />
              <SelectInput
                label="Housing status"
                value={p.housingStatus}
                options={HOUSING_STATUSES}
                onChange={(v) => update("personal", "housingStatus", v)}
                error={err("personal", "housingStatus")}
              />
              <TextInput
                label="Monthly housing payment ($)"
                type="number"
                min={0}
                inputMode="decimal"
                placeholder="0"
                value={numValue(p.monthlyHousingCost)}
                onChange={(v) =>
                  update("personal", "monthlyHousingCost", numOrNaN(v))
                }
                error={err("personal", "monthlyHousingCost")}
              />
            </div>
          </div>
        )}

        {/* Step 3: employment */}
        {section === "employment" && (
          <div className="space-y-6">
            <StepHeading
              title="Income & employment"
              sub="Tell us how you get paid so we can size your payment."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <SelectInput
                label="Employment status"
                className="sm:col-span-2"
                value={em.employmentStatus}
                options={EMPLOYMENT_STATUSES}
                onChange={(v) => update("employment", "employmentStatus", v)}
                error={err("employment", "employmentStatus")}
              />

              {hasEmployer && (
                <>
                  <TextInput
                    label={
                      em.employmentStatus === "self_employed"
                        ? "Business name"
                        : "Employer name"
                    }
                    autoComplete="organization"
                    value={em.employerName}
                    onChange={(v) => update("employment", "employerName", v)}
                    error={err("employment", "employerName")}
                  />
                  <TextInput
                    label="Job title"
                    autoComplete="organization-title"
                    value={em.jobTitle}
                    onChange={(v) => update("employment", "jobTitle", v)}
                    error={err("employment", "jobTitle")}
                  />
                  <TextInput
                    label="Months with this employer"
                    type="number"
                    min={0}
                    max={720}
                    inputMode="numeric"
                    value={numValue(em.employmentLengthMo)}
                    onChange={(v) =>
                      update("employment", "employmentLengthMo", numOrNaN(v))
                    }
                    error={err("employment", "employmentLengthMo")}
                  />
                  <TextInput
                    label="Employer phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="(555) 555-5555"
                    value={formatPhone(em.employerPhone)}
                    onChange={(v) =>
                      update("employment", "employerPhone", digits(v, 10))
                    }
                    error={err("employment", "employerPhone")}
                  />
                </>
              )}

              <SelectInput
                label="Main income source"
                value={em.incomeSource}
                options={INCOME_SOURCES}
                onChange={(v) => update("employment", "incomeSource", v)}
                error={err("employment", "incomeSource")}
              />
              <TextInput
                label="Monthly take-home pay ($)"
                inputMode="decimal"
                placeholder="3500"
                value={em.netMonthlyIncome}
                onChange={(v) =>
                  update(
                    "employment",
                    "netMonthlyIncome",
                    v.replace(/[^\d.]/g, ""),
                  )
                }
                error={err("employment", "netMonthlyIncome")}
              />
              <SelectInput
                label="How often are you paid?"
                value={em.payFrequency}
                options={PAY_FREQUENCIES}
                onChange={(v) => update("employment", "payFrequency", v)}
                error={err("employment", "payFrequency")}
              />
              <TextInput
                label="Next pay date"
                type="date"
                min={localToday()}
                value={em.nextPayDate}
                onChange={(v) => update("employment", "nextPayDate", v)}
                error={err("employment", "nextPayDate")}
              />
            </div>
          </div>
        )}

        {/* Step 4: banking */}
        {section === "banking" && (
          <div className="space-y-6">
            <StepHeading
              title="Where should we send your funds?"
              sub="Approved funds are deposited to this account."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput
                label="Bank name"
                value={b.bankName}
                onChange={(v) => update("banking", "bankName", v)}
                error={err("banking", "bankName")}
              />
              <SelectInput
                label="Account type"
                value={b.accountType}
                options={ACCOUNT_TYPES}
                onChange={(v) => update("banking", "accountType", v)}
                error={err("banking", "accountType")}
              />
              <TextInput
                label="Routing number"
                inputMode="numeric"
                autoComplete="off"
                value={b.routingNumber}
                onChange={(v) => {
                  const routing = digits(v, 9);
                  update("banking", "routingNumber", routing);
                  if (routing.length === 9) void routingApi.call(routing);
                  else routingApi.reset();
                }}
                error={err("banking", "routingNumber")}
                hint={routingHint}
              />
              <div className="hidden sm:block" />
              <TextInput
                label="Account number"
                inputMode="numeric"
                autoComplete="off"
                value={b.accountNumber}
                onChange={(v) =>
                  update("banking", "accountNumber", digits(v, 17))
                }
                error={err("banking", "accountNumber")}
              />
              <TextInput
                label="Confirm account number"
                inputMode="numeric"
                autoComplete="off"
                value={b.confirmAccountNumber}
                onPaste={(e) => e.preventDefault()}
                onChange={(v) =>
                  update("banking", "confirmAccountNumber", digits(v, 17))
                }
                error={err("banking", "confirmAccountNumber")}
              />
              <SelectInput
                label="How long have you had this account?"
                value={b.accountAge}
                options={ACCOUNT_AGES}
                onChange={(v) => update("banking", "accountAge", v)}
                error={err("banking", "accountAge")}
              />
              <SelectInput
                label="Current balance"
                value={b.currentBalanceBand}
                options={BALANCE_BANDS}
                onChange={(v) => update("banking", "currentBalanceBand", v)}
                error={err("banking", "currentBalanceBand")}
              />
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-slate-700">
                Is your pay direct-deposited into this account?
              </legend>
              <div className="mt-3 flex gap-2">
                {[
                  { v: true, l: "Yes" },
                  { v: false, l: "No" },
                ].map(({ v, l }) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={b.directDeposit === v}
                    onClick={() => update("banking", "directDeposit", v)}
                    className={`rounded-full border px-6 py-2 text-sm font-medium transition ${
                      b.directDeposit === v
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              {err("banking", "directDeposit") && (
                <p className="mt-1.5 text-sm text-red-600">
                  {err("banking", "directDeposit")}
                </p>
              )}
            </fieldset>

            <div className="flex items-start gap-3 rounded-2xl bg-brand-50 p-4 text-sm text-slate-700">
              <Bank className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              Your bank details are encrypted in transit and at rest, and are
              only used to deposit funds and set up repayments.
            </div>
          </div>
        )}

        {/* Step 5: review & consent */}
        {section === "consent" && (
          <div className="space-y-6">
            <StepHeading
              title="Review & submit"
              sub="Double-check your details before checking your rate."
            />
            <dl className="grid gap-4 rounded-2xl border border-slate-200 p-6 text-sm sm:grid-cols-2">
              {(
                [
                  ["Loan amount", formatUSD(loan.amount)],
                  ["Term", labelOf(LOAN_TERMS, loan.loanTerm)],
                  [
                    "Purpose",
                    loan.purpose === "other"
                      ? loan.otherPurpose
                      : labelOf(LOAN_PURPOSES, loan.purpose),
                  ],
                  ["Name", `${p.firstName} ${p.lastName}`],
                  ["Email", p.email],
                  ["Phone", formatPhone(p.phone)],
                  ["SSN", p.ssn ? `•••-••-${p.ssn.slice(-4)}` : ""],
                  [
                    "Address",
                    [p.streetAddress, p.addressLine2, p.city, p.state, p.zip]
                      .filter(Boolean)
                      .join(", "),
                  ],
                  [
                    "Employment",
                    labelOf(EMPLOYMENT_STATUSES, em.employmentStatus),
                  ],
                  [
                    "Monthly income",
                    em.netMonthlyIncome
                      ? formatUSD(Number(em.netMonthlyIncome))
                      : "",
                  ],
                  ["Pay frequency", labelOf(PAY_FREQUENCIES, em.payFrequency)],
                  [
                    "Deposit account",
                    b.accountNumber
                      ? `${b.bankName} ${labelOf(ACCOUNT_TYPES, b.accountType)} ••••${b.accountNumber.slice(-4)}`
                      : "",
                  ],
                ] as const
              ).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="font-semibold text-ink-900">{v || "—"}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-4">
              <ConsentBox
                checked={c.esign}
                onChange={(v) => update("consent", "esign", v)}
                error={err("consent", "esign")}
              >
                I agree to the{" "}
                <Link
                  href="/e-sign-consent"
                  target="_blank"
                  className="font-semibold text-brand-600 underline"
                >
                  E-Sign Consent
                </Link>{" "}
                and to receive documents electronically.
              </ConsentBox>
              <ConsentBox
                checked={c.privacy}
                onChange={(v) => update("consent", "privacy", v)}
                error={err("consent", "privacy")}
              >
                I have read and agree to the{" "}
                <Link
                  href="/terms-of-service"
                  target="_blank"
                  className="font-semibold text-brand-600 underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  target="_blank"
                  className="font-semibold text-brand-600 underline"
                >
                  Privacy Policy
                </Link>
                .
              </ConsentBox>
              <ConsentBox
                checked={c.creditPull}
                onChange={(v) => update("consent", "creditPull", v)}
                error={err("consent", "creditPull")}
              >
                I authorize {site.name} to obtain my credit report via a soft
                inquiry, which will not affect my credit score.
              </ConsentBox>
              <ConsentBox
                checked={c.tcpa}
                onChange={(v) => update("consent", "tcpa", v)}
              >
                (Optional) I agree that {site.name} may contact me by call or
                text, including automated messages, at the number provided.
                Consent is not a condition of the loan.
              </ConsentBox>
            </div>
          </div>
        )}

        {submitError && (
          <p
            role="alert"
            className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            {submitError}
          </p>
        )}

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
          {stepIdx > 0 ? (
            <button
              type="button"
              onClick={() => goTo(stepIdx - 1)}
              disabled={submitting}
              className="rounded-full px-5 py-3 font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
            >
              Back
            </button>
          ) : (
            <span />
          )}
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 font-semibold text-white shadow-glow transition hover:bg-brand-600 disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? "Submitting…" : isLast ? "Check my rate" : "Continue"}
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
              <dd className="font-semibold">{formatUSD(loan.amount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Term</dt>
              <dd className="font-semibold">{loan.loanTerm} months</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Example APR</dt>
              <dd className="font-semibold">{site.minApr}%</dd>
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
