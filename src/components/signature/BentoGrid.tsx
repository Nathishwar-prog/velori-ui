"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const BentoGrid = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div">
>(function BentoGrid({ className, ...props }, ref) {
  return (
    <div {...props} ref={ref} className={cx("vl-bento-grid", className)} />
  );
});
