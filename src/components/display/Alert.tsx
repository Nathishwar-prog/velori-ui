"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Alert = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & {
    tone?: "info" | "success" | "warning" | "danger";
  }
>(function Alert({ tone = "info", className, ...props }, ref) {
  return (
    <div
      role="status"
      {...props}
      ref={ref}
      className={cx("vl-alert", `vl-tone-${tone}`, className)}
    />
  );
});
