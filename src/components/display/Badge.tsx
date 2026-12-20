"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Badge = forwardRef<
  HTMLSpanElement,
  ComponentPropsWithoutRef<"span"> & {
    tone?: "neutral" | "success" | "warning" | "danger" | "info";
  }
>(function Badge({ className, tone = "neutral", ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={cx("vl-badge", `vl-tone-${tone}`, className)}
    />
  );
});
