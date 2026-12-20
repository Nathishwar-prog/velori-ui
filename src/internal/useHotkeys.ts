"use client";
import { useEffect } from "react";
import { useLatestCallback } from "./useLatestCallback.js";

/** Combos such as mod+k, shift+enter. Editable elements are ignored by default. */
export function useHotkeys(
  keys: string | readonly string[],
  callback: (event: KeyboardEvent) => void,
  options: {
    enabled?: boolean;
    allowInInput?: boolean;
    preventDefault?: boolean;
  } = {},
) {
  const invoke = useLatestCallback(callback);
  const combos = (typeof keys === "string" ? [keys] : keys).join("|");
  const {
    enabled = true,
    allowInInput = false,
    preventDefault = true,
  } = options;
  useEffect(() => {
    if (!enabled) return;
    const handler = (event: KeyboardEvent) => {
      const element = event.target as HTMLElement;
      if (
        event.isComposing ||
        (!allowInInput &&
          element.closest?.(
            'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
          ))
      )
        return;
      const matched = combos.split("|").some((combo) => {
        const parts = combo.toLowerCase().split("+");
        const key = parts.pop();
        const mod = parts.includes("mod");
        return (
          event.key.toLowerCase() === key &&
          (mod
            ? event.metaKey || event.ctrlKey
            : event.metaKey === parts.includes("meta") &&
              event.ctrlKey === parts.includes("ctrl")) &&
          event.shiftKey === parts.includes("shift") &&
          event.altKey === parts.includes("alt")
        );
      });
      if (matched) {
        if (preventDefault) event.preventDefault();
        invoke(event);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [combos, enabled, allowInInput, preventDefault, invoke]);
}
