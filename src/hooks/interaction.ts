"use client";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { useLatestCallback } from "./state.js";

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
/** Restore focus on deactivation/unmount; not a focus trap. */
export function useFocusReturn(
  active: boolean,
  target?: RefObject<HTMLElement | null>,
) {
  const latest = useRef(target);
  useEffect(() => {
    latest.current = target;
  });
  useEffect(() => {
    if (!active) return;
    const previous = document.activeElement as HTMLElement | null;
    return () => {
      const node = latest.current?.current ?? previous;
      if (node?.isConnected) node.focus();
    };
  }, [active]);
}
let locks = 0;
let originalOverflow = "";
let originalPadding = "";
/** Reference-counted document body lock with scrollbar compensation. */
export function useScrollLock(locked = true) {
  useEffect(() => {
    if (!locked) return;
    const body = document.body;
    if (locks++ === 0) {
      originalOverflow = body.style.overflow;
      originalPadding = body.style.paddingInlineEnd;
      const gap = Math.max(
        0,
        window.innerWidth - document.documentElement.clientWidth,
      );
      const padding = parseFloat(getComputedStyle(body).paddingInlineEnd) || 0;
      body.style.overflow = "hidden";
      if (gap) body.style.paddingInlineEnd = `${padding + gap}px`;
    }
    return () => {
      if (--locks === 0) {
        body.style.overflow = originalOverflow;
        body.style.paddingInlineEnd = originalPadding;
      }
    };
  }, [locked]);
}
