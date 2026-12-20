"use client";
import { useCallback, useSyncExternalStore } from "react";

/** SSR uses defaultValue; subscribes after hydration. */
export function useMediaQuery(query: string, defaultValue = false) {
  const subscribe = useCallback(
    (notify: () => void) => {
      if (typeof window.matchMedia !== "function") return () => {};
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    [query],
  );
  const snapshot = useCallback(
    () =>
      typeof window.matchMedia === "function"
        ? window.matchMedia(query).matches
        : defaultValue,
    [query, defaultValue],
  );
  return useSyncExternalStore(subscribe, snapshot, () => defaultValue);
}
