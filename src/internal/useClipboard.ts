"use client";
import { useCallback, useEffect, useRef, useState } from "react";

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
