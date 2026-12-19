"use client";
import { useEffect, useMemo, useRef } from "react";
import { useLatestCallback } from "./state.js";
export { useDebounce as useDebounceValue } from "./useDebounce.js";

/** Trailing debounce; changing delay cancels pending work. */
export function useDebouncedCallback<A extends unknown[]>(
  callback: (...args: A) => void,
  delay = 300,
) {
  const invoke = useLatestCallback(callback);
  const result = useMemo(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let pending: A | undefined;
    const cancel = () => {
      clearTimeout(timer);
      timer = undefined;
      pending = undefined;
    };
    const flush = () => {
      const args = pending;
      cancel();
      if (args) invoke(...args);
    };
    const call = (...args: A) => {
      cancel();
      pending = args;
      timer = setTimeout(flush, Math.max(0, delay));
    };
    return Object.assign(call, { cancel, flush });
  }, [invoke, delay]);
  useEffect(() => result.cancel, [result]);
  return result;
}
/** Leading and trailing throttle; cancel resets the window; flush runs pending args. */
export function useThrottledCallback<A extends unknown[]>(
  callback: (...args: A) => void,
  delay = 100,
) {
  const invoke = useLatestCallback(callback);
  const result = useMemo(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let pending: A | undefined;
    const cancel = () => {
      clearTimeout(timer);
      timer = undefined;
      pending = undefined;
    };
    const flush = () => {
      const args = pending;
      cancel();
      if (args) invoke(...args);
    };
    const call = (...args: A) => {
      if (timer !== undefined) {
        pending = args;
        return;
      }
      timer = setTimeout(flush, Math.max(0, delay));
      invoke(...args);
    };
    return Object.assign(call, { cancel, flush });
  }, [invoke, delay]);
  useEffect(() => result.cancel, [result]);
  return result;
}
/** Null pauses the interval. Callback changes do not restart it. */
export function useInterval(callback: () => void, delay: number | null) {
  const invoke = useLatestCallback(callback);
  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(invoke, Math.max(1, delay));
    return () => clearInterval(id);
  }, [invoke, delay]);
}
/** Null cancels the timeout; delay changes restart it. */
export function useTimeout(callback: () => void, delay: number | null) {
  const invoke = useLatestCallback(callback);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    if (delay === null) return;
    timer.current = setTimeout(invoke, Math.max(0, delay));
    return () => clearTimeout(timer.current);
  }, [invoke, delay]);
}
