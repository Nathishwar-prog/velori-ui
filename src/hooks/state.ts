"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

/** Controlled when value is defined; do not switch modes during a mount. */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
}): [T, Dispatch<SetStateAction<T>>] {
  const [internal, setInternal] = useState<T>(() => defaultValue);
  const current = value === undefined ? internal : value;
  const latest = useRef({ current, value, onChange });
  useEffect(() => {
    latest.current = { current, value, onChange };
  });
  const set = useCallback((update: SetStateAction<T>) => {
    const previous = latest.current.current;
    const next =
      typeof update === "function" ? (update as (v: T) => T)(previous) : update;
    if (Object.is(previous, next)) return;
    if (latest.current.value === undefined) {
      latest.current.current = next;
      setInternal(() => next);
    }
    latest.current.onChange?.(next);
  }, []);
  return [current, set];
}
/** Boolean state with a stable toggle action. */
export function useToggle(initial = false) {
  const [value, set] = useState(initial);
  const toggle = useCallback(() => set((v) => !v), []);
  return [value, toggle, set] as const;
}
/** Open/close controls for a consumer-owned overlay. */
export function useDisclosure(initial = false) {
  const [isOpen, toggle, set] = useToggle(initial);
  const open = useCallback(() => set(true), [set]);
  const close = useCallback(() => set(false), [set]);
  return { isOpen, open, close, toggle, setOpen: set };
}
/** Value from the previous committed render; initially undefined. */
export function usePrevious<T>(value: T) {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
/** Stable callback that invokes the latest committed callback. */
export function useLatestCallback<A extends unknown[], R>(
  callback: (...args: A) => R,
) {
  const ref = useRef(callback);
  useEffect(() => {
    ref.current = callback;
  });
  return useCallback((...args: A) => ref.current(...args), []);
}
