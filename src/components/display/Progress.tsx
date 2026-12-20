"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Progress = forwardRef<
  HTMLProgressElement,
  ComponentPropsWithoutRef<"progress">
>(function Progress({ className, ...props }, ref) {
  return (
    <progress
      max={100}
      {...props}
      ref={ref}
      className={cx("vl-progress", className)}
    />
  );
});
