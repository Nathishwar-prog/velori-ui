"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Skeleton = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div">
>(function Skeleton({ className, ...props }, ref) {
  return (
    <div
      {...props}
      ref={ref}
      aria-hidden="true"
      className={cx("vl-skeleton", className)}
    />
  );
});
