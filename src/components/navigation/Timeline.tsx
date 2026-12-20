"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Timeline = forwardRef<
  HTMLOListElement,
  ComponentPropsWithoutRef<"ol">
>(function Timeline({ className, ...props }, ref) {
  return <ol {...props} ref={ref} className={cx("vl-timeline", className)} />;
});
