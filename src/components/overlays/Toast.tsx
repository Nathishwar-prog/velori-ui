"use client";
import { Toast as To } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Toast = forwardRef<
  HTMLLIElement,
  ComponentPropsWithoutRef<typeof To.Root>
>(function Toast({ className, ...props }, ref) {
  return <To.Root {...props} ref={ref} className={cx("vl-toast", className)} />;
});
