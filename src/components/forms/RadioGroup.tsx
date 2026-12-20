"use client";
import { RadioGroup as R } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const RadioGroup = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof R.Root>
>(function RadioGroup({ className, ...props }, ref) {
  return (
    <R.Root {...props} ref={ref} className={cx("vl-radio-group", className)} />
  );
});
