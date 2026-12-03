"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/api";

type State<T> = {
  data: T | null;
  error: ApiError | null;
  loading: boolean;
};

type Options<T> = {
  onSuccess?: (data: T) => void;
  /** Gets the ApiError — `error.body` holds the server's JSON (e.g. field errors). */
  onError?: (error: ApiError) => void;
};

/**
 * Wraps any `api.*` function with loading / error / data state.
 *
 *   const status = useSyncApi(api.applicationStatus);
 *   await status.call(id, email);   // resolves to data, or null on error
 *   status.loading / status.error?.message / status.data
 *
 * Only the latest call updates state, so a slow earlier response can't
 * overwrite a newer one.
 */
export function useSyncApi<A extends unknown[], T>(
  fn: (...args: A) => Promise<T>,
  options: Options<T> = {},
) {
  const [state, setState] = useState<State<T>>({
    data: null,
    error: null,
    loading: false,
  });
  const fnRef = useRef(fn);
  const optsRef = useRef(options);
  useEffect(() => {
    fnRef.current = fn;
    optsRef.current = options;
  });
  const callId = useRef(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const call = useCallback(async (...args: A): Promise<T | null> => {
    const id = ++callId.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await fnRef.current(...args);
      if (mounted.current && id === callId.current) {
        setState({ data, error: null, loading: false });
        optsRef.current.onSuccess?.(data);
      }
      return data;
    } catch (e) {
      const error = e instanceof ApiError ? e : new ApiError((e as Error)?.message || "Something went wrong.", 0);
      if ((e as Error)?.name === "AbortError") return null;
      if (mounted.current && id === callId.current) {
        setState((s) => ({ ...s, error, loading: false }));
        optsRef.current.onError?.(error);
      }
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    callId.current++;
    setState({ data: null, error: null, loading: false });
  }, []);

  return { ...state, call, reset };
}
