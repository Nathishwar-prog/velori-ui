"use client";
import { useCallback, useEffect, useRef } from "react";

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
