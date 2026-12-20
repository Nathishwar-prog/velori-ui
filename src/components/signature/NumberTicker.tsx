"use client";
import type { ComponentPropsWithoutRef } from "react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../internal/useReducedMotion.js";
import { cx } from "../../utils/classes.js";

export interface NumberTickerProps extends Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> {
  value: number;
  locale?: string;
  format?: Intl.NumberFormatOptions;
  duration?: number;
}

export function NumberTicker({
  value,
  locale = "en-US",
  format,
  duration = 600,
  className,
  ...props
}: NumberTickerProps) {
  const [display, setDisplay] = useState(value);
  const previous = useRef(value);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (
      reduced ||
      duration <= 0 ||
      !Number.isFinite(value) ||
      !Number.isFinite(previous.current)
    ) {
      previous.current = value;
      setDisplay(value);
      return;
    }
    const from = previous.current;
    const start = performance.now();
    let frame = 0;
    const tick = (time: number) => {
      const progress = Math.min(1, (time - start) / duration);
      const next = from + (value - from) * (1 - Math.pow(1 - progress, 3));
      previous.current = next;
      setDisplay(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, reduced]);
  const formatter = new Intl.NumberFormat(locale, format);
  return (
    <span {...props} className={cx("vl-number-ticker", className)}>
      <span className="vl-sr-only">{formatter.format(value)}</span>
      <span aria-hidden="true">{formatter.format(display)}</span>
    </span>
  );
}
