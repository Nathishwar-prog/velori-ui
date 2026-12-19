"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { RefObject, SetStateAction } from "react";
import { useLatestCallback } from "./state.js";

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
/** Conservatively disable motion until the client preference is known. */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)", true);
}
const onlineSubscribe = (notify: () => void) => {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
};
export function useOnlineStatus() {
  return useSyncExternalStore(
    onlineSubscribe,
    () => navigator.onLine,
    () => true,
  );
}
const visibilitySubscribe = (notify: () => void) => {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
};
export function usePageVisibility() {
  return useSyncExternalStore(
    visibilitySubscribe,
    () => document.visibilityState === "visible",
    () => true,
  );
}

/** Target is resolved after mount. Replace target identity to resubscribe. */
export function useEventListener<K extends keyof WindowEventMap>(
  type: K,
  listener: (event: WindowEventMap[K]) => void,
  target?: EventTarget | null,
  options?: AddEventListenerOptions,
) {
  const invoke = useLatestCallback(listener);
  const capture = options?.capture;
  const passive = options?.passive;
  const once = options?.once;
  const signal = options?.signal;
  useEffect(() => {
    const node = target === undefined ? window : target;
    if (!node) return;
    const callback = invoke as EventListener;
    const config = { capture, passive, once, signal };
    node.addEventListener(type, callback, config);
    return () => node.removeEventListener(type, callback, capture);
  }, [type, target, invoke, capture, passive, once, signal]);
}
/** Include portal refs to treat their composed paths as inside. */
export function useOnClickOutside(
  refs:
    RefObject<HTMLElement | null> | readonly RefObject<HTMLElement | null>[],
  callback: (event: PointerEvent) => void,
  enabled = true,
) {
  const invoke = useLatestCallback(callback);
  const latest = useRef(refs);
  useEffect(() => {
    latest.current = refs;
  });
  useEffect(() => {
    if (!enabled) return;
    const listener = (event: PointerEvent) => {
      const nodes = Array.isArray(latest.current)
        ? latest.current
        : [latest.current];
      if (
        nodes.some(
          (ref) =>
            ref.current &&
            (event.composedPath().includes(ref.current) ||
              ref.current.contains(event.target as Node)),
        )
      )
        return;
      invoke(event);
    };
    document.addEventListener("pointerdown", listener, true);
    return () => document.removeEventListener("pointerdown", listener, true);
  }, [enabled, invoke]);
}
/** Ref callback reconnects when the observed element changes. */
export function useIntersectionObserver(
  options: IntersectionObserverInit = {},
) {
  const [node, ref] = useState<Element | null>(null);
  const [entry, setEntry] = useState<IntersectionObserverEntry>();
  const threshold = JSON.stringify(options.threshold ?? 0);
  const { root = null, rootMargin = "0px" } = options;
  useEffect(() => {
    setEntry(undefined);
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([next]) => setEntry(next), {
      root,
      rootMargin,
      threshold: JSON.parse(threshold) as number | number[],
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, root, rootMargin, threshold]);
  return { ref, entry };
}
/** Ref callback plus latest border/content size entry; undefined without API support. */
export function useResizeObserver<T extends Element = HTMLElement>() {
  const [node, ref] = useState<T | null>(null);
  const [entry, setEntry] = useState<ResizeObserverEntry>();
  useEffect(() => {
    setEntry(undefined);
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([next]) => setEntry(next));
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);
  return { ref, entry };
}
/** Clipboard errors are returned for consumer-owned manual-copy fallback. */
export function useClipboard(resetAfter = 2000) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState<unknown>();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const mounted = useRef(false);
  const request = useRef(0);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      request.current++;
      clearTimeout(timer.current);
    };
  }, []);
  const copy = useCallback(
    async (text: string) => {
      const id = ++request.current;
      clearTimeout(timer.current);
      try {
        if (!navigator.clipboard) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(text);
        if (mounted.current && id === request.current) {
          setStatus("success");
          setError(undefined);
          timer.current = setTimeout(() => setStatus("idle"), resetAfter);
        }
        return true;
      } catch (error) {
        if (mounted.current && id === request.current) {
          setStatus("error");
          setError(error);
        }
        return false;
      }
    },
    [resetAfter],
  );
  return { copy, status, error };
}
export interface StorageOptions<T> {
  serialize?: (value: T) => string;
  deserialize?: (raw: string) => T;
  onError?: (error: unknown) => void;
}
/** JSON by default. Initial value is used for SSR; storage is read after mount/key changes. */
function useStorage<T>(
  area: "localStorage" | "sessionStorage",
  key: string,
  initial: T,
  options: StorageOptions<T> = {},
) {
  const initialRef = useRef(initial);
  const [value, setValue] = useState<T>(() => initial);
  const [hydrated, setHydrated] = useState(false);
  const [error, setError] = useState<unknown>();
  const current = useRef(value);
  const opts = useRef(options);
  useEffect(() => {
    opts.current = options;
  });
  const report = useCallback((err: unknown) => {
    setError(err);
    opts.current.onError?.(err);
  }, []);
  useEffect(() => {
    const read = () => {
      try {
        const raw = window[area].getItem(key);
        const next =
          raw === null
            ? initialRef.current
            : ((opts.current.deserialize ?? JSON.parse)(raw) as T);
        current.current = next;
        setValue(() => next);
        setError(undefined);
      } catch (err) {
        current.current = initialRef.current;
        setValue(() => initialRef.current);
        report(err);
      }
      setHydrated(true);
    };
    read();
    const listener = (event: Event) => {
      if (event instanceof StorageEvent) {
        if (event.key !== null && event.key !== key) return;
        try {
          if (event.storageArea && event.storageArea !== window[area]) return;
        } catch (err) {
          report(err);
          return;
        }
      } else {
        const detail = (event as CustomEvent).detail;
        if (detail.area !== area || detail.key !== key) return;
      }
      read();
    };
    window.addEventListener("storage", listener);
    window.addEventListener("vl-storage", listener);
    return () => {
      window.removeEventListener("storage", listener);
      window.removeEventListener("vl-storage", listener);
    };
  }, [area, key, report]);
  const set = useCallback(
    (update: SetStateAction<T>) => {
      const next =
        typeof update === "function"
          ? (update as (old: T) => T)(current.current)
          : update;
      current.current = next;
      setValue(() => next);
      try {
        window[area].setItem(
          key,
          (opts.current.serialize ?? JSON.stringify)(next),
        );
        setError(undefined);
        window.dispatchEvent(
          new CustomEvent("vl-storage", { detail: { area, key } }),
        );
      } catch (err) {
        report(err);
      }
    },
    [area, key, report],
  );
  const remove = useCallback(() => {
    current.current = initialRef.current;
    setValue(() => initialRef.current);
    try {
      window[area].removeItem(key);
      setError(undefined);
      window.dispatchEvent(
        new CustomEvent("vl-storage", { detail: { area, key } }),
      );
    } catch (err) {
      report(err);
    }
  }, [area, key, report]);
  return [value, set, { remove, hydrated, error }] as const;
}
export function useLocalStorage<T>(
  key: string,
  initial: T,
  options?: StorageOptions<T>,
) {
  return useStorage("localStorage", key, initial, options);
}
export function useSessionStorage<T>(
  key: string,
  initial: T,
  options?: StorageOptions<T>,
) {
  return useStorage("sessionStorage", key, initial, options);
}
