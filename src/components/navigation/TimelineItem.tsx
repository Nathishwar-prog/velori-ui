"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const TimelineItem = forwardRef<
  HTMLLIElement,
  ComponentPropsWithoutRef<"li">
>(function TimelineItem({ className, ...props }, ref) {
  return (
    <li {...props} ref={ref} className={cx("vl-timeline-item", className)} />
  );
});
