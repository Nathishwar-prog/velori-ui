"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Separator = forwardRef<
  HTMLHRElement,
  ComponentPropsWithoutRef<"hr">
>(function Separator({ className, ...props }, ref) {
  return <hr {...props} ref={ref} className={cx("vl-separator", className)} />;
});
