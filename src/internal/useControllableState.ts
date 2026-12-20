"use client";
import type { Dispatch, SetStateAction } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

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
