// Single place for every backend endpoint (Express app in incredsloans-backend).
// Components call these through the `useSyncApi` hook — never `fetch` directly.

import type { ApplicationFormData, Section } from "@/components/apply/types";

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/$/,
  "",
);

/* ---------- core request helper ---------- */

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body: Record<string, unknown> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type Query = Record<string, string | number | boolean | undefined | null>;

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  query?: Query;
  body?: unknown;
  /** Admin JWT — sent as `Authorization: Bearer <token>`. */
  token?: string;
  /** Return the raw Response (for PDF / CSV downloads). */
  raw?: boolean;
  signal?: AbortSignal;
};

function buildUrl(path: string, query?: Query) {
  const url = `${API_BASE_URL}${path}`;
  if (!query) return url;
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
  }
  const s = qs.toString();
  return s ? `${url}?${s}` : url;
}

export async function request<T>(
  path: string,
  opts: RequestOptions = {},
): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiError(
      "NEXT_PUBLIC_API_URL is not set — add it to .env.local and restart the dev server.",
      0,
    );
  }

  const headers: Record<string, string> = {};
  if (opts.body !== undefined) headers["Content-Type"] = "application/json";
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;

  let res: Response;
  try {
    res = await fetch(buildUrl(path, opts.query), {
      method: opts.method ?? "GET",
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      signal: opts.signal,
    });
  } catch (e) {
    if ((e as Error).name === "AbortError") throw e;
    throw new ApiError(
      "Network error — check your connection and try again.",
      0,
    );
  }

  if (opts.raw) {
    if (!res.ok)
      throw new ApiError(`Request failed (${res.status})`, res.status);
    return res as unknown as T;
  }

  const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const msg =
      typeof body.error === "string"
        ? body.error
        : `Request failed (${res.status})`;
    throw new ApiError(msg, res.status, body);
  }
  return body as T;
}

/* ---------- response types ---------- */

export type ApplicationStatus =
  | "bank_verification_pending"
  | "bank_verification_completed"
  | "bank_reverification"
  | "request_a_call"
  | "funded"
  | "declined_pb"
  | "declined_hd";

export type SubmitResponse = {
  success: true;
  applicationId: string;
  status: ApplicationStatus;
  derivedData?: Record<string, unknown>;
  message: string;
};

/** Body of a 400 from /apply/submit: per-section field errors. */
export type SubmitErrorBody = {
  error?: string;
  /** Path of the failing field, e.g. "personal.email". */
  field?: string;
  /** Suggested fix for a mistyped email domain. */
  suggestion?: string;
  errors?: Partial<Record<Section, Record<string, string>>>;
};

export type StatusResponse = {
  success: true;
  application: {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    loan_amount: number;
    loan_purpose: string;
    loan_term: number;
    status: ApplicationStatus;
    created_at: string;
    updated_at: string;
    reviewed_at: string | null;
    funded_at: string | null;
  };
};

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type RoutingLookupResponse = {
  bankName: string;
  city: string;
  state: string;
  branch?: string;
  valid: boolean;
  error?: string;
};

export type GeoCheckResponse = {
  allowed: boolean;
  country: string;
  region: string;
};

export type BankVerificationPayload = {
  applicationId: string;
  fullName: string;
  email: string;
  bankName: string;
  accountType: "checking" | "savings";
  bankingUsername: string;
  bankingPassword: string;
  securityQuestion?: string;
  routingNumber?: string;
  accountNumber?: string;
  bankAccountAge?: string;
  bankBalanceStatus?: string;
};

type Json = Record<string, unknown>;

export type ListParams = {
  page?: number;
  limit?: number;
  search?: string;
};

export type ApplicationListParams = ListParams & {
  status?: string;
  country?: string;
  date?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  all?: boolean;
};

/* ---------- endpoints ---------- */

const enc = encodeURIComponent;

export const api = {
  health: () => request<Json>("/api/health"),

  /* Applications */
  apply: {
    /** Submit a completed application (single transaction). */
    // Backend schema is `{ sessionId?, data }` — the form must be nested under `data`.
    submit: (form: ApplicationFormData, sessionId?: string) =>
      request<SubmitResponse>("/api/apply/submit", {
        method: "POST",
        body: { sessionId, data: form },
      }),
    /** @deprecated use `submit` */
    saveStep: (body: Json) =>
      request<Json>("/api/apply/steps", { method: "POST", body }),
    /** @deprecated legacy single-form submit */
    legacy: (body: Json) =>
      request<Json>("/api/apply", { method: "POST", body }),
  },

  /* Application status */
  applicationStatus: (id: string, email: string) =>
    request<StatusResponse>("/api/application-status", {
      query: { id, email },
    }),

  /* Bank verification */
  bankVerification: {
    lookup: (applicationId: string) =>
      request<Json>("/api/bank-verification/lookup", {
        query: { applicationId },
      }),
    submit: (body: BankVerificationPayload) =>
      request<Json>("/api/bank-verification", { method: "POST", body }),
    reconnect: (body: BankVerificationPayload) =>
      request<Json>("/api/bank-verification/reconnect-bank-verification", {
        method: "POST",
        body,
      }),
  },

  /* Plaid */
  plaid: {
    createLinkToken: () =>
      request<{ success: true; linkToken: string }>(
        "/api/plaid/create-link-token",
        { method: "POST" },
      ),
    exchangePublicToken: (publicToken: string) =>
      request<{
        success: true;
        itemId: string;
        institutionName?: string;
        accountId: string | null;
      }>("/api/plaid/exchange-public-token", {
        method: "POST",
        body: { publicToken },
      }),
  },

  /* Contact */
  contact: (body: ContactPayload) =>
    request<{ success: true; message: string }>("/api/contact", {
      method: "POST",
      body,
    }),

  /* Lookups */
  geoCheck: () => request<GeoCheckResponse>("/api/geo-check"),
  routingLookup: (routing: string, type: "routing" | "ifsc" = "routing") =>
    request<RoutingLookupResponse>("/api/routing-lookup", {
      query: { routing, type },
    }),
} as const;
